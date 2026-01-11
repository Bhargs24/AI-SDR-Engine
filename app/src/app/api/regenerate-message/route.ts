import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generatePersonalizedMessages } from '@/lib/personalization'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { leadId, channel } = body

    // Fetch the lead with company data
    const lead = await prisma.lead.findUnique({
      where: { id: leadId },
      include: { company: true }
    })

    if (!lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      )
    }

    // Prepare personalization input
    const personalizationInput = {
      leadName: lead.name,
      leadRole: lead.role,
      companyName: lead.company.name,
      companySummary: lead.company.websiteSummary || `${lead.company.name} is a company in their industry.`,
      toneProfile: undefined
    }

    // Generate new messages
    const messages = await generatePersonalizedMessages(personalizationInput)

    // Filter by channel if specified
    const filteredMessages = channel 
      ? messages.filter(m => m.channel === channel)
      : messages

    // Update existing messages in database
    for (const msg of filteredMessages) {
      const existingMessage = await prisma.message.findFirst({
        where: {
          leadId: leadId,
          channel: msg.channel,
          variant: msg.variant
        }
      })

      if (existingMessage) {
        await prisma.message.update({
          where: { id: existingMessage.id },
          data: {
            text: msg.text,
            qualityScore: msg.qualityScore,
            qualityChecks: JSON.stringify(msg.checks || {})
          }
        })
      }
    }

    // Fetch updated messages
    const updatedMessages = await prisma.message.findMany({
      where: {
        leadId: leadId,
        ...(channel ? { channel } : {})
      },
      orderBy: { variant: 'asc' }
    })

    return NextResponse.json({
      success: true,
      messages: updatedMessages.map(m => ({
        id: m.id,
        channel: m.channel,
        variant: m.variant,
        text: m.text,
        qualityScore: m.qualityScore,
        qualityChecks: m.qualityChecks ? JSON.parse(m.qualityChecks) : null
      }))
    })

  } catch (error) {
    console.error('Regenerate error:', error)
    return NextResponse.json(
      { error: 'Failed to regenerate messages' },
      { status: 500 }
    )
  }
}
