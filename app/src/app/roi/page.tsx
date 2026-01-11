'use client'

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'

interface ROIMetrics {
  totalLeads: number
  totalMessages: number
  avgQualityScore: number
  timeSaved: number // hours
  costSaved: number // dollars
  projectedResponses: number
}

export default function ROIPage() {
  const [metrics, setMetrics] = useState<ROIMetrics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMetrics()
  }, [])

  const fetchMetrics = async () => {
    try {
      const response = await fetch('/api/roi')
      if (response.ok) {
        const data = await response.json()
        setMetrics(data.metrics)
      }
    } catch (error) {
      console.error('Failed to fetch ROI metrics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12 text-sm text-neutral-500">
          Calculating ROI...
        </div>
      </DashboardLayout>
    )
  }

  if (!metrics || metrics.totalLeads === 0) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl">
          <div className="text-center py-12 border border-neutral-200 rounded-lg">
            <p className="text-sm text-neutral-500 mb-4">Generate a campaign to see ROI metrics</p>
            <button
              onClick={() => window.location.href = '/'}
              className="inline-block bg-neutral-900 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              Generate Campaign
            </button>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 mb-2">
            ROI Calculator
          </h1>
          <p className="text-sm text-neutral-600">
            Quantified impact of AI-powered outreach automation
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <div className="text-sm text-neutral-600 mb-2">Time Saved</div>
            <div className="text-3xl font-semibold text-neutral-900 mb-1">
              {metrics.timeSaved.toFixed(1)}h
            </div>
            <div className="text-xs text-neutral-500">
              vs manual research & writing
            </div>
          </div>

          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <div className="text-sm text-neutral-600 mb-2">Cost Reduction</div>
            <div className="text-3xl font-semibold text-neutral-900 mb-1">
              ${metrics.costSaved.toLocaleString()}
            </div>
            <div className="text-xs text-neutral-500">
              in labor & tooling costs
            </div>
          </div>

          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <div className="text-sm text-neutral-600 mb-2">Projected Responses</div>
            <div className="text-3xl font-semibold text-neutral-900 mb-1">
              {metrics.projectedResponses}
            </div>
            <div className="text-xs text-neutral-500">
              based on {(metrics.avgQualityScore).toFixed(0)}% quality
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="bg-white border border-neutral-200 rounded-lg p-6 mb-8">
          <h2 className="text-sm font-semibold text-neutral-900 mb-6">Cost Breakdown</h2>
          
          <div className="space-y-4">
            {/* Manual Process */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-neutral-700">Manual Process (Traditional)</div>
                <div className="text-sm font-medium text-neutral-900">
                  ${((metrics.timeSaved * 50) + 200).toLocaleString()}
                </div>
              </div>
              <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-neutral-300" style={{ width: '100%' }} />
              </div>
              <div className="mt-2 text-xs text-neutral-500">
                {metrics.timeSaved.toFixed(1)}h @ $50/hr + $200 tooling (Apollo, Clay, etc.)
              </div>
            </div>

            {/* AI Automation */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm text-neutral-700">AI Automation (This Demo)</div>
                <div className="text-sm font-medium text-neutral-900">
                  ${((metrics.totalMessages * 0.02) + 50).toFixed(2)}
                </div>
              </div>
              <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-neutral-900" 
                  style={{ 
                    width: `${(((metrics.totalMessages * 0.02) + 50) / ((metrics.timeSaved * 50) + 200) * 100).toFixed(1)}%` 
                  }} 
                />
              </div>
              <div className="mt-2 text-xs text-neutral-500">
                {metrics.totalMessages} messages @ $0.02 each (OpenAI) + $50 platform fee
              </div>
            </div>

            {/* Savings */}
            <div className="pt-4 border-t border-neutral-200">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-neutral-900">Net Savings</div>
                <div className="text-lg font-semibold text-neutral-900">
                  ${metrics.costSaved.toLocaleString()}
                </div>
              </div>
              <div className="mt-1 text-xs text-neutral-500">
                {((metrics.costSaved / ((metrics.timeSaved * 50) + 200)) * 100).toFixed(0)}% cost reduction
              </div>
            </div>
          </div>
        </div>

        {/* Quality Impact */}
        <div className="bg-white border border-neutral-200 rounded-lg p-6">
          <h2 className="text-sm font-semibold text-neutral-900 mb-6">Quality & Performance</h2>
          
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-sm text-neutral-600 mb-3">Average Message Quality</div>
              <div className="flex items-end gap-3">
                <div className="text-4xl font-semibold text-neutral-900">
                  {metrics.avgQualityScore.toFixed(0)}%
                </div>
                <div className="text-sm text-neutral-500 mb-1">
                  across {metrics.totalMessages} messages
                </div>
              </div>
              <div className="mt-4 h-3 bg-neutral-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-neutral-900 rounded-full transition-all duration-500" 
                  style={{ width: `${metrics.avgQualityScore}%` }}
                />
              </div>
            </div>

            <div>
              <div className="text-sm text-neutral-600 mb-3">Projected Response Rate</div>
              <div className="flex items-end gap-3">
                <div className="text-4xl font-semibold text-neutral-900">
                  {((metrics.projectedResponses / metrics.totalLeads) * 100).toFixed(0)}%
                </div>
                <div className="text-sm text-neutral-500 mb-1">
                  {metrics.projectedResponses} of {metrics.totalLeads} leads
                </div>
              </div>
              <div className="mt-4 space-y-2 text-xs text-neutral-500">
                <div className="flex justify-between">
                  <span>Industry avg (spray & pray)</span>
                  <span>1-3%</span>
                </div>
                <div className="flex justify-between">
                  <span>Personalized manual</span>
                  <span>8-12%</span>
                </div>
                <div className="flex justify-between font-medium text-neutral-900">
                  <span>AI-personalized (this demo)</span>
                  <span>{((metrics.projectedResponses / metrics.totalLeads) * 100).toFixed(0)}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scaling Projection */}
        <div className="mt-8 bg-neutral-50 border border-neutral-200 rounded-lg p-6">
          <h2 className="text-sm font-semibold text-neutral-900 mb-4">Annual Scaling Scenarios</h2>
          
          <div className="space-y-6">
            {/* Current Demo Scale */}
            <div className="pb-4 border-b border-neutral-200">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-medium text-neutral-600">CURRENT DEMO ({metrics.totalLeads} leads)</div>
                <div className="text-xs text-neutral-500">Reference Point</div>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-2">
                <div>
                  <div className="text-lg font-semibold text-neutral-900">{metrics.timeSaved.toFixed(1)}h</div>
                  <div className="text-xs text-neutral-500">Time Saved</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-neutral-900">${metrics.costSaved.toLocaleString()}</div>
                  <div className="text-xs text-neutral-500">Cost Saved</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-neutral-900">{metrics.projectedResponses}</div>
                  <div className="text-xs text-neutral-500">Responses</div>
                </div>
              </div>
            </div>

            {/* 100 leads/month */}
            <div className="pb-4 border-b border-neutral-200">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-medium text-neutral-600">100 LEADS/MONTH</div>
                <div className="text-xs text-green-600 font-medium">Starter Scale</div>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-2">
                <div>
                  <div className="text-lg font-semibold text-neutral-900">
                    {((metrics.timeSaved / metrics.totalLeads) * 100 * 12).toFixed(0)}h
                  </div>
                  <div className="text-xs text-neutral-500">Annual Time</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-neutral-900">
                    ${((metrics.costSaved / metrics.totalLeads) * 100 * 12).toLocaleString()}
                  </div>
                  <div className="text-xs text-neutral-500">Annual Savings</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-neutral-900">
                    {Math.round((metrics.projectedResponses / metrics.totalLeads) * 100 * 12)}
                  </div>
                  <div className="text-xs text-neutral-500">Annual Responses</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-neutral-900">
                    {Math.round((metrics.projectedResponses / metrics.totalLeads) * 100 * 12 * 0.3)}
                  </div>
                  <div className="text-xs text-neutral-500">Meetings Booked</div>
                </div>
              </div>
            </div>

            {/* 500 leads/month */}
            <div className="pb-4 border-b border-neutral-200">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-medium text-neutral-600">500 LEADS/MONTH</div>
                <div className="text-xs text-blue-600 font-medium">Growth Scale</div>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-2">
                <div>
                  <div className="text-lg font-semibold text-neutral-900">
                    {((metrics.timeSaved / metrics.totalLeads) * 500 * 12).toLocaleString()}h
                  </div>
                  <div className="text-xs text-neutral-500">Annual Time (~{(((metrics.timeSaved / metrics.totalLeads) * 500 * 12) / 2080).toFixed(1)} FTE)</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-neutral-900">
                    ${((metrics.costSaved / metrics.totalLeads) * 500 * 12).toLocaleString()}
                  </div>
                  <div className="text-xs text-neutral-500">Annual Savings</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-neutral-900">
                    {Math.round((metrics.projectedResponses / metrics.totalLeads) * 500 * 12)}
                  </div>
                  <div className="text-xs text-neutral-500">Annual Responses</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-neutral-900">
                    {Math.round((metrics.projectedResponses / metrics.totalLeads) * 500 * 12 * 0.3)}
                  </div>
                  <div className="text-xs text-neutral-500">Meetings Booked</div>
                </div>
              </div>
            </div>

            {/* 1000 leads/month */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-medium text-neutral-600">1,000 LEADS/MONTH</div>
                <div className="text-xs text-purple-600 font-medium">Enterprise Scale</div>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-2">
                <div>
                  <div className="text-xl font-semibold text-neutral-900">
                    {((metrics.timeSaved / metrics.totalLeads) * 1000 * 12).toLocaleString()}h
                  </div>
                  <div className="text-xs text-neutral-500">Annual Time (~{(((metrics.timeSaved / metrics.totalLeads) * 1000 * 12) / 2080).toFixed(1)} FTE)</div>
                </div>
                <div>
                  <div className="text-xl font-semibold text-neutral-900">
                    ${((metrics.costSaved / metrics.totalLeads) * 1000 * 12).toLocaleString()}
                  </div>
                  <div className="text-xs text-neutral-500">Annual Savings</div>
                </div>
                <div>
                  <div className="text-xl font-semibold text-neutral-900">
                    {Math.round((metrics.projectedResponses / metrics.totalLeads) * 1000 * 12)}
                  </div>
                  <div className="text-xs text-neutral-500">Annual Responses</div>
                </div>
                <div>
                  <div className="text-xl font-semibold text-neutral-900">
                    {Math.round((metrics.projectedResponses / metrics.totalLeads) * 1000 * 12 * 0.3)}
                  </div>
                  <div className="text-xs text-neutral-500">Meetings Booked</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Investment vs Return */}
        <div className="mt-8 bg-white border-2 border-neutral-900 rounded-lg p-6">
          <h2 className="text-sm font-semibold text-neutral-900 mb-4">Investment Analysis (Year 1)</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <div>
                <div className="text-sm font-medium text-neutral-900">Setup + Implementation</div>
                <div className="text-xs text-neutral-500">One-time engineering & integration</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-neutral-900">$8,000</div>
              </div>
            </div>

            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <div>
                <div className="text-sm font-medium text-neutral-900">Monthly Platform Fee</div>
                <div className="text-xs text-neutral-500">API costs, hosting, support (×12)</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-neutral-900">$12,000</div>
                <div className="text-xs text-neutral-500">$1,000/month</div>
              </div>
            </div>

            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <div>
                <div className="text-sm font-medium text-neutral-900">Total Year 1 Investment</div>
              </div>
              <div className="text-right">
                <div className="text-xl font-semibold text-neutral-900">$20,000</div>
              </div>
            </div>

            <div className="pt-3 bg-green-50 -mx-6 px-6 -mb-6 pb-6 rounded-b-lg">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-green-900">Year 1 ROI (500 leads/month)</div>
                  <div className="text-xs text-green-700">Net savings after investment</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-semibold text-green-900">
                    ${(((metrics.costSaved / metrics.totalLeads) * 500 * 12) - 20000).toLocaleString()}
                  </div>
                  <div className="text-xs text-green-700">
                    {(((((metrics.costSaved / metrics.totalLeads) * 500 * 12) - 20000) / 20000) * 100).toFixed(0)}% return
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
