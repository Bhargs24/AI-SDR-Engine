import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      include: {
        company: {
          select: {
            name: true,
            domain: true,
            size: true
          }
        },
        messages: {
          select: {
            id: true,
            channel: true,
            variant: true,
            text: true,
            qualityScore: true
          },
          orderBy: [
            { channel: 'asc' },
            { variant: 'asc' }
          ]
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ leads })

  } catch (error) {
    console.error('Leads API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
