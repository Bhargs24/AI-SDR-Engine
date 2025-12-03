'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'

interface WorkflowEvent {
  id: string
  type: string
  status: string
  metadata: {
    source?: string
    message?: string
    timestamp?: string
    count?: number
    leadId?: string
    variantCount?: number
    totalLeads?: number
    totalMessages?: number
    durationSeconds?: number
  }
  createdAt: string
}

interface StepStatus {
  leadFetch: 'pending' | 'in_progress' | 'completed'
  enrichment: 'pending' | 'in_progress' | 'completed'
  messaging: 'pending' | 'in_progress' | 'completed'
  scheduling: 'pending' | 'in_progress' | 'completed'
}

export default function FeedPage() {
  const searchParams = useSearchParams()
  const runId = searchParams.get('runId')
  
  const [events, setEvents] = useState<WorkflowEvent[]>([])
  const [stepStatus, setStepStatus] = useState<StepStatus>({
    leadFetch: 'pending',
    enrichment: 'pending',
    messaging: 'pending',
    scheduling: 'pending'
  })
  const [isComplete, setIsComplete] = useState(false)
  const [totalDuration, setTotalDuration] = useState<number | null>(null)

  useEffect(() => {
    if (!runId) return

    // Poll for events every 500ms
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/feed?runId=${runId}`)
        if (response.ok) {
          const data = await response.json()
          setEvents(data.events)
          setStepStatus(data.stepStatus)
          setIsComplete(data.isComplete)
          
          if (data.isComplete) {
            const completeEvent = data.events.find((e: WorkflowEvent) => e.type === 'run_complete')
            if (completeEvent?.metadata?.durationSeconds) {
              setTotalDuration(completeEvent.metadata.durationSeconds)
            }
            clearInterval(interval)
          }
        }
      } catch (error) {
        console.error('Failed to fetch events:', error)
      }
    }, 500)

    return () => clearInterval(interval)
  }, [runId])

  const getStepIcon = (status: string) => {
    if (status === 'completed') {
      return (
        <div className="w-5 h-5 rounded-full bg-neutral-900 flex items-center justify-center">
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )
    } else if (status === 'in_progress') {
      return (
        <div className="w-5 h-5 rounded-full border-2 border-neutral-900 border-t-transparent animate-spin" />
      )
    } else {
      return <div className="w-5 h-5 rounded-full border-2 border-neutral-300" />
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 mb-2">
            Campaign Generation
          </h1>
          <p className="text-sm text-neutral-600">
            {isComplete ? 'Generation complete' : 'Processing workflow...'}
          </p>
        </div>

        {/* Step Progress */}
        <div className="mb-12 bg-white border border-neutral-200 rounded-lg p-6">
          <div className="space-y-4">
            {/* Lead Fetch */}
            <div className="flex items-center gap-3">
              {getStepIcon(stepStatus.leadFetch)}
              <div className="flex-1">
                <div className="text-sm font-medium text-neutral-900">Lead Fetch</div>
                <div className="text-xs text-neutral-500">Finding matching prospects</div>
              </div>
              {stepStatus.leadFetch === 'completed' && (
                <div className="text-xs text-neutral-500">
                  {events.find(e => e.metadata?.source === 'lead_fetch' && e.type === 'step_complete')?.metadata?.count || 0} leads
                </div>
              )}
            </div>

            {/* Enrichment */}
            <div className="flex items-center gap-3">
              {getStepIcon(stepStatus.enrichment)}
              <div className="flex-1">
                <div className="text-sm font-medium text-neutral-900">Enrichment</div>
                <div className="text-xs text-neutral-500">Gathering company data</div>
              </div>
            </div>

            {/* Messaging */}
            <div className="flex items-center gap-3">
              {getStepIcon(stepStatus.messaging)}
              <div className="flex-1">
                <div className="text-sm font-medium text-neutral-900">Personalization</div>
                <div className="text-xs text-neutral-500">Generating messages</div>
              </div>
              {stepStatus.messaging === 'in_progress' && (
                <div className="text-xs text-neutral-500">
                  {events.filter(e => e.type === 'message_generated').length} completed
                </div>
              )}
            </div>

            {/* Scheduling */}
            <div className="flex items-center gap-3">
              {getStepIcon(stepStatus.scheduling)}
              <div className="flex-1">
                <div className="text-sm font-medium text-neutral-900">Scheduling</div>
                <div className="text-xs text-neutral-500">Planning send times</div>
              </div>
            </div>
          </div>

          {/* Completion Summary */}
          {isComplete && (
            <div className="mt-6 pt-6 border-t border-neutral-200">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-5 h-5 text-neutral-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm font-medium text-neutral-900">Campaign Complete</span>
              </div>
              <div className="flex items-center justify-between text-sm mb-4">
                <div>
                  <span className="font-semibold text-neutral-900 text-lg">
                    {events.find(e => e.type === 'run_complete')?.metadata?.totalMessages || 0}
                  </span>
                  <span className="text-neutral-500 ml-1">personalized messages generated</span>
                </div>
                {totalDuration && (
                  <div className="text-neutral-500">
                    in {totalDuration}s
                  </div>
                )}
              </div>
              <div className="mt-4">
                <a
                  href="/leads"
                  className="inline-block bg-neutral-900 text-white text-sm font-medium py-2.5 px-5 rounded-lg hover:bg-neutral-800 transition-colors"
                >
                  View Leads →
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Event Log */}
        <div>
          <h2 className="text-sm font-medium text-neutral-900 mb-3">Activity Log</h2>
          <div className="space-y-2">
            {events.length === 0 ? (
              <div className="text-sm text-neutral-500 py-8 text-center border border-neutral-200 rounded-lg">
                Starting workflow...
              </div>
            ) : (
              events.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start gap-3 text-sm py-2 px-3 bg-neutral-50 rounded border border-neutral-200"
                >
                  <div className="text-neutral-400 font-mono text-xs mt-0.5">
                    {new Date(event.createdAt).toLocaleTimeString('en-US', { 
                      hour12: false,
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit'
                    })}
                  </div>
                  <div className="flex-1 text-neutral-700">
                    {event.metadata?.message || event.type}
                  </div>
                  {event.status === 'completed' && (
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-900 mt-1.5" />
                  )}
                  {event.status === 'in_progress' && (
                    <div className="w-1.5 h-1.5 rounded-full bg-neutral-400 mt-1.5 animate-pulse" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
