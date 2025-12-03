import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get all leads and their messages
    const leads = await prisma.lead.findMany({
      include: {
        messages: {
          select: {
            qualityScore: true
          }
        }
      }
    })

    if (leads.length === 0) {
      return NextResponse.json({
        metrics: {
          totalLeads: 0,
          totalMessages: 0,
          avgQualityScore: 0,
          timeSaved: 0,
          costSaved: 0,
          projectedResponses: 0
        }
      })
    }

    const totalLeads = leads.length
    const totalMessages = leads.reduce((sum, lead) => sum + lead.messages.length, 0)
    
    // Calculate average quality score
    const qualityScores = leads.flatMap(lead => 
      lead.messages.map(m => m.qualityScore).filter(s => s !== null) as number[]
    )
    const avgQualityScore = qualityScores.length > 0
      ? qualityScores.reduce((sum, score) => sum + score, 0) / qualityScores.length
      : 0

    // Time saved calculations
    // Manual process: 15 min research + 20 min writing per lead = 35 min = 0.58 hours
    const manualTimePerLead = 0.58
    const timeSaved = totalLeads * manualTimePerLead

    // Cost calculations
    // Manual: time cost ($50/hr) + tooling (Apollo $99 + Clay $149 + email tool $99 = ~$200/mo for 50 leads)
    const manualLaborCost = timeSaved * 50
    const manualToolingCost = (totalLeads / 50) * 200
    const totalManualCost = manualLaborCost + manualToolingCost

    // AI automation cost: OpenAI ~$0.02 per message + platform fee $50
    const aiCost = (totalMessages * 0.02) + 50
    const costSaved = totalManualCost - aiCost

    // Projected responses based on quality score
    // Baseline: 1-3% for generic, 8-12% for manual personalized
    // Our AI: correlates with quality score (70% quality = 7% response, 90% = 11%)
    const responseRate = (avgQualityScore / 100) * 0.12 // scale quality to response rate
    const projectedResponses = Math.round(totalLeads * responseRate)

    return NextResponse.json({
      metrics: {
        totalLeads,
        totalMessages,
        avgQualityScore,
        timeSaved,
        costSaved: Math.round(costSaved),
        projectedResponses
      }
    })

  } catch (error) {
    console.error('ROI API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
