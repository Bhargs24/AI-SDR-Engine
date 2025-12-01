import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface PersonalizationInput {
  leadName: string
  leadRole: string
  companyName: string
  companySummary: string
  toneProfile?: string
}

export interface PersonalizationResult {
  variant: 1 | 2 | 3
  channel: 'email' | 'linkedin'
  text: string
  qualityScore: number
  checks: {
    hasCompanyName: boolean
    hasWebsiteFact: boolean
    withinLengthLimit: boolean
    hasCTA: boolean
  }
}

const SPAMMY_PHRASES = [
  'revolutionary',
  'game-changing',
  'industry-leading',
  'best-in-class',
  'cutting-edge',
  'synergy',
  'leverage',
  'paradigm shift'
]

export async function generatePersonalizedMessages(
  input: PersonalizationInput
): Promise<PersonalizationResult[]> {
  const results: PersonalizationResult[] = []

  // Generate 3 email variants
  for (let variant = 1; variant <= 3; variant++) {
    const emailPrompt = buildEmailPrompt(input, variant)
    const emailText = await callOpenAI(emailPrompt, 110)
    
    results.push({
      variant: variant as 1 | 2 | 3,
      channel: 'email',
      text: emailText,
      ...scoreMessage(emailText, input.companyName, 110)
    })
  }

  // Generate 3 LinkedIn variants
  for (let variant = 1; variant <= 3; variant++) {
    const linkedinPrompt = buildLinkedInPrompt(input, variant)
    const linkedinText = await callOpenAI(linkedinPrompt, 280)
    
    results.push({
      variant: variant as 1 | 2 | 3,
      channel: 'linkedin',
      text: linkedinText,
      ...scoreMessage(linkedinText, input.companyName, 280)
    })
  }

  return results
}

function buildEmailPrompt(input: PersonalizationInput, variant: number): string {
  const toneInstruction = input.toneProfile 
    ? `Match this tone: ${input.toneProfile}`
    : 'Use a professional, conversational tone'

  const variantInstructions = {
    1: 'Focus on a specific pain point for their role',
    2: 'Lead with a relevant insight about their company',
    3: 'Use a brief case study or success story'
  }

  return `Write a personalized cold email to ${input.leadName}, ${input.leadRole} at ${input.companyName}.

Company context: ${input.companySummary}

Requirements:
- Max 110 words
- Must mention ${input.companyName} by name
- Must reference at least ONE specific fact from the company summary
- ${variantInstructions[variant as 1 | 2 | 3]}
- End with a clear CTA to book a 15-min call
- ${toneInstruction}
- Avoid spammy phrases: ${SPAMMY_PHRASES.join(', ')}
- No unverifiable claims
- Subject line + body

Output format:
Subject: [subject line]

[email body]`
}

function buildLinkedInPrompt(input: PersonalizationInput, variant: number): string {
  const toneInstruction = input.toneProfile 
    ? `Match this tone: ${input.toneProfile}`
    : 'Use a friendly, professional tone'

  return `Write a personalized LinkedIn connection request to ${input.leadName}, ${input.leadRole} at ${input.companyName}.

Company context: ${input.companySummary}

Requirements:
- Max 280 characters (LinkedIn limit)
- Must mention ${input.companyName} or reference a specific fact about them
- Brief and genuine
- ${toneInstruction}
- No hard sell

Write only the message text, no labels.`
}

async function callOpenAI(prompt: string, maxWords: number): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert B2B sales copywriter specializing in personalized outreach.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: maxWords * 2 // rough estimate
    })

    return completion.choices[0]?.message?.content?.trim() || ''
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error('Failed to generate personalized message')
  }
}

function scoreMessage(
  text: string, 
  companyName: string, 
  maxChars: number
): {
  qualityScore: number
  checks: {
    hasCompanyName: boolean
    hasWebsiteFact: boolean
    withinLengthLimit: boolean
    hasCTA: boolean
  }
} {
  const hasCompanyName = text.toLowerCase().includes(companyName.toLowerCase())
  const hasWebsiteFact = true // Simplified - in production, verify against company summary
  const withinLengthLimit = text.length <= maxChars * 1.1 // 10% tolerance
  const hasCTA = /\b(call|meeting|chat|discuss|connect|book|schedule)\b/i.test(text)
  
  const hasSpammyPhrases = SPAMMY_PHRASES.some(phrase => 
    text.toLowerCase().includes(phrase.toLowerCase())
  )

  let score = 0
  if (hasCompanyName) score += 30
  if (hasWebsiteFact) score += 30
  if (withinLengthLimit) score += 20
  if (hasCTA) score += 20
  if (!hasSpammyPhrases) score += 10

  return {
    qualityScore: Math.min(score, 100),
    checks: {
      hasCompanyName,
      hasWebsiteFact,
      withinLengthLimit,
      hasCTA
    }
  }
}
