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
    qualityChecks?: {
      hasCompanyName: boolean
      hasWebsiteFact: boolean
      withinLengthLimit: boolean
      hasCTA: boolean
    }
  }>
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [loading, setLoading] = useState(true)
  const [regenerating, setRegenerating] = useState<string | null>(null)
  const [sendingEmail, setSendingEmail] = useState(false)
  const [emailStatus, setEmailStatus] = useState<{message: string, success: boolean} | null>(null)
  const [enrichmentData, setEnrichmentData] = useState<{
    success: boolean
    verified: boolean
    source: string
    confidence: number
    data: Record<string, unknown>
  } | null>(null)
  const [showQualityDetails, setShowQualityDetails] = useState<string | null>(null)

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

  const regenerateMessage = async (leadId: string, messageId: string, channel: string) => {
    setRegenerating(messageId)
    try {
      const response = await fetch('/api/regenerate-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId, channel })
      })

      if (response.ok) {
        await fetchLeads()
        // Update selected lead
        const updatedLead = leads.find(l => l.id === leadId)
        if (updatedLead) setSelectedLead(updatedLead)
      }
    } catch (error) {
      console.error('Regenerate failed:', error)
    } finally {
      setRegenerating(null)
    }
  }

  const sendTestEmail = async (lead: Lead, message: Lead['messages'][0]) => {
    if (!lead.email) {
      setEmailStatus({ message: 'No email address for this lead', success: false })
      return
    }

    setSendingEmail(true)
    setEmailStatus(null)

    try {
      // First, enrich email
      const enrichResponse = await fetch('/api/enrich-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: lead.email })
      })

      if (enrichResponse.ok) {
        const enrichData = await enrichResponse.json()
        setEnrichmentData(enrichData)
      }

      // Then send test email
      const response = await fetch('/api/send-test-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: lead.email,
          leadName: lead.name,
          companyName: lead.company.name,
          messageText: message.text
        })
      })

      if (response.ok) {
        const data = await response.json()
        if (data.demo) {
          setEmailStatus({ 
            message: '✓ Demo mode - Configure RESEND_API_KEY for live send', 
            success: true 
          })
        } else {
          setEmailStatus({ 
            message: `✓ Email sent successfully to ${lead.email}`, 
            success: true 
          })
        }
      } else {
        setEmailStatus({ message: 'Failed to send email', success: false })
      }
    } catch {
      setEmailStatus({ message: 'Error sending email', success: false })
    } finally {
      setSendingEmail(false)
    }
  }

  const getQualityBadge = (
    score: number | null, 
    messageId?: string, 
    checks?: { hasCompanyName: boolean; hasWebsiteFact: boolean; withinLengthLimit: boolean; hasCTA: boolean }
  ) => {
    if (!score) return null
    
    const badgeClasses = score >= 80 
      ? "text-xs px-2 py-0.5 bg-neutral-900 text-white rounded cursor-pointer hover:bg-neutral-700"
      : score >= 60 
      ? "text-xs px-2 py-0.5 bg-neutral-200 text-neutral-700 rounded cursor-pointer hover:bg-neutral-300"
      : "text-xs px-2 py-0.5 bg-neutral-100 text-neutral-500 rounded cursor-pointer hover:bg-neutral-200"
    
    return (
      <div className="relative inline-block">
        <span 
          className={badgeClasses}
          onClick={() => messageId && setShowQualityDetails(showQualityDetails === messageId ? null : messageId)}
        >
          {score}% Quality
        </span>
        
        {showQualityDetails === messageId && checks && (
          <div className="absolute z-10 mt-2 w-64 bg-white border border-neutral-200 rounded-lg shadow-lg p-4 right-0">
            <div className="text-xs font-medium text-neutral-900 mb-3">Quality Breakdown</div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-600">Company Name</span>
                <span className={`text-xs ${checks.hasCompanyName ? 'text-green-600' : 'text-red-600'}`}>
                  {checks.hasCompanyName ? '✓ Pass' : '✗ Fail'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-600">Website Fact</span>
                <span className={`text-xs ${checks.hasWebsiteFact ? 'text-green-600' : 'text-red-600'}`}>
                  {checks.hasWebsiteFact ? '✓ Pass' : '✗ Fail'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-600">Length Check</span>
                <span className={`text-xs ${checks.withinLengthLimit ? 'text-green-600' : 'text-red-600'}`}>
                  {checks.withinLengthLimit ? '✓ Pass' : '✗ Fail'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-600">Clear CTA</span>
                <span className={`text-xs ${checks.hasCTA ? 'text-green-600' : 'text-red-600'}`}>
                  {checks.hasCTA ? '✓ Pass' : '✗ Fail'}
                </span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <div className="text-xs text-neutral-500">
                Final Score: <strong>{score}%</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    )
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
            <button
              onClick={() => window.location.href = '/'}
              className="inline-block bg-neutral-900 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-neutral-800 transition-colors"
            >
              Generate Campaign
            </button>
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
                    {selectedLead.email && (
                      <div className="mt-2 text-xs text-neutral-500">{selectedLead.email}</div>
                    )}
                  </div>

                  {/* Enrichment Status */}
                  {enrichmentData && (
                    <div className="mb-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-xs font-medium text-green-900">
                          Email Verified ({enrichmentData.source === 'hunter_io' ? 'Hunter.io' : 'Cached'})
                        </span>
                      </div>
                      <div className="text-xs text-green-700">
                        Confidence: {enrichmentData.confidence}% • Status: {String(enrichmentData.data.status || 'verified')}
                      </div>
                    </div>
                  )}

                  {/* Email Status */}
                  {emailStatus && (
                    <div className={`mb-6 p-3 border rounded-lg ${emailStatus.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                      <div className="text-xs font-medium">
                        {emailStatus.message}
                      </div>
                    </div>
                  )}

                  <div className="space-y-6">
                    {selectedLead.messages.map((message) => (
                      <div key={message.id} className="border-t border-neutral-200 pt-4 first:border-t-0 first:pt-0">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-medium text-neutral-700 uppercase">
                            {message.channel}
                          </span>
                          <span className="text-xs text-neutral-400">•</span>
                          <span className="text-xs text-neutral-500">Variant {message.variant}</span>
                          {getQualityBadge(message.qualityScore, message.id, message.qualityChecks)}
                        </div>
                        <div className="text-sm text-neutral-700 leading-relaxed whitespace-pre-wrap mb-3">
                          {message.text}
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => regenerateMessage(selectedLead.id, message.id, message.channel)}
                            disabled={regenerating === message.id}
                            className="text-xs px-3 py-1.5 bg-neutral-100 text-neutral-700 rounded hover:bg-neutral-200 transition-colors disabled:opacity-50"
                          >
                            {regenerating === message.id ? 'Regenerating...' : '↻ Regenerate'}
                          </button>
                          {message.channel === 'email' && selectedLead.email && message.variant === 1 && (
                            <button
                              onClick={() => sendTestEmail(selectedLead, message)}
                              disabled={sendingEmail}
                              className="text-xs px-3 py-1.5 bg-neutral-900 text-white rounded hover:bg-neutral-800 transition-colors disabled:opacity-50"
                            >
                              {sendingEmail ? 'Sending...' : '✉ Send Test Email'}
                            </button>
                          )}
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
