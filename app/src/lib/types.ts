export interface ICPParams {
  industry: string
  persona: string
  region: string
  count: number
  tone?: string
  mode: 'cached' | 'live'
}

export interface Lead {
  id: string
  name: string
  role: string
  company: string
  domain: string
  email?: string
  linkedinUrl?: string
  websiteSummary?: string
  techStack?: string[]
  hiringSignals?: string[]
  personaTags?: string[]
}

export interface Message {
  id: string
  leadId: string
  channel: 'email' | 'linkedin'
  variant: 1 | 2 | 3
  text: string
  qualityScore: number
  checks: {
    hasCompanyName: boolean
    hasWebsiteFact: boolean
    withinLengthLimit: boolean
    hasCTA: boolean
  }
}

export interface WorkflowStep {
  name: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  duration?: number
  itemCount?: number
  message?: string
}

export interface CampaignRun {
  id: string
  params: ICPParams
  leads: Lead[]
  messages: Message[]
  steps: WorkflowStep[]
  startedAt: Date
  finishedAt?: Date
}
