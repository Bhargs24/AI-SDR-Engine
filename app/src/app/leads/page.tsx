'use client'

import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'

interface Lead {
  id: string
  name: string
  role: string
  email: string | null
  linkedinUrl: string | null
  seniority: string | null
  company: {
    name: string
    domain: string
    size: string | null
  }
  messages: Array<{
    id: string
    channel: string
    variant: number
    text: string
    qualityScore: number | null
  }>
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeads()
  }, [])

  const fetchLeads = async () => {
    try {
      const response = await fetch('/api/leads')
      if (response.ok) {
        const data = await response.json()
        setLeads(data.leads)
      }
    } catch (error) {
      console.error('Failed to fetch leads:', error)
    } finally {
      setLoading(false)
    }
  }

  const getQualityBadge = (score: number | null) => {
    if (!score) return null
    
    if (score >= 80) {
      return <span className="text-xs px-2 py-0.5 bg-neutral-900 text-white rounded">High</span>
    } else if (score >= 60) {
      return <span className="text-xs px-2 py-0.5 bg-neutral-200 text-neutral-700 rounded">Med</span>
    } else {
      return <span className="text-xs px-2 py-0.5 bg-neutral-100 text-neutral-500 rounded">Low</span>
    }
  }

  const exportToCSV = () => {
    const csvRows = []
    
    // Headers
    csvRows.push([
      'Lead Name',
      'Role',
      'Email',
      'LinkedIn',
      'Company',
      'Company Size',
      'Channel',
      'Variant',
      'Quality Score',
      'Message'
    ].join(','))
    
    // Data
    leads.forEach(lead => {
      lead.messages.forEach(message => {
        csvRows.push([
          `"${lead.name}"`,
          `"${lead.role}"`,
          lead.email || '',
          lead.linkedinUrl || '',
          `"${lead.company.name}"`,
          lead.company.size || '',
          message.channel,
          message.variant,
          message.qualityScore || '',
          `"${message.text.replace(/"/g, '""')}"`
        ].join(','))
      })
    })
    
    const csvContent = csvRows.join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads-export-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 mb-2">
              Leads
            </h1>
            <p className="text-sm text-neutral-600">
              {leads.length} prospects with personalized outreach
            </p>
          </div>
          <button className="bg-neutral-900 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
            onClick={exportToCSV}
            disabled={leads.length === 0}
          >
            Export CSV
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12 text-sm text-neutral-500">
            Loading leads...
          </div>
        ) : leads.length === 0 ? (
          <div className="text-center py-12 border border-neutral-200 rounded-lg">
            <p className="text-sm text-neutral-500 mb-4">No leads generated yet</p>
            <a
              href="/"
              className="inline-block bg-neutral-900 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              Generate Campaign
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6">
            {/* Leads Table */}
            <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-neutral-50 border-b border-neutral-200">
                  <tr>
                    <th className="text-left text-xs font-medium text-neutral-600 px-4 py-3">Lead</th>
                    <th className="text-left text-xs font-medium text-neutral-600 px-4 py-3">Company</th>
                    <th className="text-left text-xs font-medium text-neutral-600 px-4 py-3">Messages</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {leads.map((lead) => (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className={`cursor-pointer hover:bg-neutral-50 transition-colors ${
                        selectedLead?.id === lead.id ? 'bg-neutral-50' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="text-sm font-medium text-neutral-900">{lead.name}</div>
                        <div className="text-xs text-neutral-500">{lead.role}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-neutral-900">{lead.company.name}</div>
                        <div className="text-xs text-neutral-500">{lead.company.size || 'Unknown'}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-neutral-900">{lead.messages.length}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Message Preview */}
            <div className="bg-white border border-neutral-200 rounded-lg p-6">
              {selectedLead ? (
                <div>
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-neutral-900 mb-1">
                      {selectedLead.name}
                    </h2>
                    <p className="text-sm text-neutral-600">{selectedLead.role} at {selectedLead.company.name}</p>
                  </div>

                  <div className="space-y-6">
                    {selectedLead.messages.map((message) => (
                      <div key={message.id} className="border-t border-neutral-200 pt-4 first:border-t-0 first:pt-0">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-medium text-neutral-700 uppercase">
                            {message.channel}
                          </span>
                          <span className="text-xs text-neutral-400">•</span>
                          <span className="text-xs text-neutral-500">Variant {message.variant}</span>
                          {getQualityBadge(message.qualityScore)}
                        </div>
                        <div className="text-sm text-neutral-700 leading-relaxed whitespace-pre-wrap">
                          {message.text}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-sm text-neutral-500">
                  Select a lead to view messages
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
