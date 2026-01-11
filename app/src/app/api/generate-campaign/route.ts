import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { loadSeedData } from '@/lib/seed-data'
import { generatePersonalizedMessages } from '@/lib/personalization'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { industry, persona, region, count, tone, mode } = body

    // Validate required fields
    if (!industry || !persona) {
      return NextResponse.json(
        { error: 'Industry and persona are required' },
        { status: 400 }
      )
    }

    // Create a new run record to track this campaign
    const run = await prisma.run.create({
      data: {
        params: JSON.stringify({
          industry,
          persona,
          region,
          count,
          tone,
          mode
        }),
        mode,
        stepStatuses: JSON.stringify({
          leadFetch: 'pending',
          enrichment: 'pending',
          messaging: 'pending',
          scheduling: 'pending'
        })
      }
    })

    // Start async processing (in a real app, this would be a queue/background job)
    processCampaign(run.id, { industry, persona, region, count, tone, mode })
      .catch(error => {
        console.error('Campaign processing error:', error)
      })

    return NextResponse.json({
      success: true,
      runId: run.id,
      message: 'Campaign generation started'
    })

  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function processCampaign(
  runId: string,
  params: { industry: string; persona: string; region?: string; count: number; tone?: string; mode: 'cached' | 'live' }
) {
  const startTime = Date.now()

  try {
    // Step 1: Lead Fetch
    await createEvent(runId, 'step_start', 'lead_fetch', 'Fetching leads...')
    await updateStepStatus(runId, 'leadFetch', 'in_progress')

    let leads: Array<Record<string, string | string[]>> = []
    
    if (params.mode === 'cached') {
      // Load from pre-seeded CSV data
      leads = await loadSeedData(params.industry)
      
      // Filter by persona if needed (basic matching)
      if (params.persona) {
        leads = leads.filter(lead => 
          lead.role.toLowerCase().includes(params.persona.toLowerCase()) ||
          params.persona.toLowerCase().includes(lead.role.toLowerCase())
        )
      }
      
      // Limit to requested count
      leads = leads.slice(0, params.count)
      
      await createEvent(runId, 'step_complete', 'lead_fetch', `Found ${leads.length} leads from cache`, {
        count: leads.length,
        source: 'cached'
      })
    } else {
      // Live mode - in a real implementation, this would call Apollo/Clay APIs
      // For demo, we'll use cached data but simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      leads = await loadSeedData(params.industry)
      leads = leads.slice(0, Math.min(params.count, 2)) // Limit to 2 for live demo
      
      await createEvent(runId, 'step_complete', 'lead_fetch', `Fetched ${leads.length} leads from live APIs`, {
        count: leads.length,
        source: 'live_api'
      })
    }

    await updateStepStatus(runId, 'leadFetch', 'completed')

    // Step 2: Enrichment (already have enriched data in our seed files)
    await createEvent(runId, 'step_start', 'enrichment', 'Enriching lead data...')
    await updateStepStatus(runId, 'enrichment', 'in_progress')
    
    // Simulate enrichment time
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    await createEvent(runId, 'step_complete', 'enrichment', `Enriched ${leads.length} leads with company data`, {
      enrichedFields: ['company_size', 'tech_stack', 'hiring_signals', 'website_summary']
    })
    await updateStepStatus(runId, 'enrichment', 'completed')

    // Step 3: Message Personalization
    await createEvent(runId, 'step_start', 'messaging', 'Generating personalized messages...')
    await updateStepStatus(runId, 'messaging', 'in_progress')

    for (const lead of leads) {
      // Create company record
      const company = await prisma.company.create({
        data: {
          domain: lead.company_domain,
          name: lead.company_name,
          size: lead.company_size,
          revenue: lead.revenue_range,
          techStack: lead.tech_stack ? JSON.stringify(lead.tech_stack.split(',').map((s: string) => s.trim())) : null,
          signals: JSON.stringify({
            hiring: lead.hiring_signals === 'Yes',
            fundingRecent: false,
            techStackMatch: true
          }),
          websiteSummary: lead.website_summary
        }
      })

      // Create lead record
      const leadRecord = await prisma.lead.create({
        data: {
          companyId: company.id,
          name: lead.name,
          role: lead.role,
          email: lead.email,
          linkedinUrl: lead.linkedin_url,
          seniority: determineSeniority(lead.role)
        }
      })

      // Prepare context for personalization
      const personalizationInput = {
        leadName: leadRecord.name,
        leadRole: leadRecord.role,
        companyName: company.name,
        companySummary: company.websiteSummary || `${company.name} is a company in the ${params.industry} industry.`,
        toneProfile: params.tone
      }

      // Generate personalized messages
      const messages = await generatePersonalizedMessages(personalizationInput)

      // Store messages in database
      for (const msg of messages) {
        await prisma.message.create({
          data: {
            leadId: leadRecord.id,
            runId: runId,
            channel: msg.channel,
            variant: msg.variant,
            text: msg.text,
            qualityScore: msg.qualityScore,
            qualityChecks: JSON.stringify(msg.checks || {})
          }
        })
      }

      await createEvent(runId, 'message_generated', 'messaging', `Generated ${messages.length} variants for ${lead.name}`, {
        leadId: leadRecord.id,
        variantCount: messages.length
      })
    }

    await createEvent(runId, 'step_complete', 'messaging', `Generated personalized messages for ${leads.length} leads`)
    await updateStepStatus(runId, 'messaging', 'completed')

    // Step 4: Scheduling
    await createEvent(runId, 'step_start', 'scheduling', 'Scheduling messages...')
    await updateStepStatus(runId, 'scheduling', 'in_progress')

    // Create scheduled events for each message
    const allMessages = await prisma.message.findMany({
      where: { runId },
      include: { lead: true }
    })

    let scheduleTime = new Date()
    for (const message of allMessages) {
      // Stagger sends (email after 1 day, LinkedIn after 3 days for variant 1)
      if (message.variant === 1) {
        scheduleTime = new Date(Date.now() + (message.channel === 'email' ? 1 : 3) * 24 * 60 * 60 * 1000)
      } else if (message.variant === 2) {
        scheduleTime = new Date(Date.now() + (message.channel === 'email' ? 4 : 7) * 24 * 60 * 60 * 1000)
      } else {
        scheduleTime = new Date(Date.now() + (message.channel === 'email' ? 8 : 10) * 24 * 60 * 60 * 1000)
      }

      await prisma.event.create({
        data: {
          type: message.channel === 'email' ? 'email_send' : 'linkedin_message',
          scheduledFor: scheduleTime,
          status: 'scheduled',
          messageId: message.id,
          leadId: message.leadId,
          runId: runId,
          metadata: JSON.stringify({
            variant: message.variant,
            qualityScore: message.qualityScore
          })
        }
      })
    }

    await createEvent(runId, 'step_complete', 'scheduling', `Scheduled ${allMessages.length} messages`)
    await updateStepStatus(runId, 'scheduling', 'completed')

    // Mark run as completed
    const duration = Date.now() - startTime
    await prisma.run.update({
      where: { id: runId },
      data: {
        completedAt: new Date(),
        duration: Math.floor(duration / 1000) // seconds
      }
    })

    await createEvent(runId, 'run_complete', 'complete', `Campaign generated successfully in ${Math.floor(duration / 1000)}s`, {
      totalLeads: leads.length,
      totalMessages: allMessages.length,
      durationSeconds: Math.floor(duration / 1000)
    })

  } catch (error) {
    console.error('Campaign processing error:', error)
    await createEvent(runId, 'error', 'error', `Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    await prisma.run.update({
      where: { id: runId },
      data: {
        stepStatuses: JSON.stringify({
          error: true,
          errorMessage: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    })
  }
}

// Helper functions
async function createEvent(
  runId: string,
  type: string,
  source: string,
  message: string,
  metadata?: Record<string, unknown>
) {
  await prisma.event.create({
    data: {
      runId,
      type,
      status: type.includes('complete') ? 'completed' : type === 'error' ? 'failed' : 'in_progress',
      metadata: JSON.stringify({
        source,
        message,
        timestamp: new Date().toISOString(),
        ...metadata
      })
    }
  })
}

async function updateStepStatus(
  runId: string,
  step: string,
  status: string
) {
  const run = await prisma.run.findUnique({ where: { id: runId } })
  if (run && run.stepStatuses) {
    const stepStatuses = JSON.parse(run.stepStatuses)
    stepStatuses[step] = status
    await prisma.run.update({
      where: { id: runId },
      data: { stepStatuses: JSON.stringify(stepStatuses) }
    })
  }
}

function determineSeniority(role: string): string {
  const roleLower = role.toLowerCase()
  if (roleLower.includes('vp') || roleLower.includes('vice president') || roleLower.includes('head of')) {
    return 'vp'
  } else if (roleLower.includes('director') || roleLower.includes('dir')) {
    return 'director'
  } else if (roleLower.includes('manager') || roleLower.includes('lead')) {
    return 'manager'
  } else if (roleLower.includes('chief') || roleLower.includes('ceo') || roleLower.includes('cto') || roleLower.includes('cfo')) {
    return 'c_level'
  }
  return 'individual_contributor'
}
