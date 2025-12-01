import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const runId = searchParams.get('runId')

    if (!runId) {
      return NextResponse.json(
        { error: 'runId is required' },
        { status: 400 }
      )
    }

    // Get the run record
    const run = await prisma.run.findUnique({
      where: { id: runId }
    })

    if (!run) {
      return NextResponse.json(
        { error: 'Run not found' },
        { status: 404 }
      )
    }

    // Get all events for this run
    const events = await prisma.event.findMany({
      where: { runId },
      orderBy: { createdAt: 'asc' }
    })

    // Parse metadata for each event
    const parsedEvents = events.map(event => ({
      ...event,
      metadata: event.metadata ? JSON.parse(event.metadata) : {}
    }))

    // Parse step statuses
    const stepStatus = run.stepStatuses ? JSON.parse(run.stepStatuses) : {
      leadFetch: 'pending',
      enrichment: 'pending',
      messaging: 'pending',
      scheduling: 'pending'
    }

    // Check if run is complete
    const isComplete = !!run.completedAt

    return NextResponse.json({
      runId,
      events: parsedEvents,
      stepStatus,
      isComplete,
      startedAt: run.startedAt,
      completedAt: run.completedAt,
      duration: run.duration
    })

  } catch (error) {
    console.error('Feed API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
