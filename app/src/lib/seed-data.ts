import { prisma } from './prisma'
import { Lead } from './types'
import * as fs from 'fs'
import * as path from 'path'

export async function loadSeedData(vertical: string): Promise<Lead[]> {
  const verticalMap: Record<string, string> = {
    'saas': 'saas-vertical.csv',
    'agency': 'agency-vertical.csv',
    'software': 'saas-vertical.csv', // fallback
    'marketing': 'agency-vertical.csv', // fallback
  }

  const fileName = verticalMap[vertical.toLowerCase()] || 'saas-vertical.csv'
  const filePath = path.join(process.cwd(), 'src', 'data', fileName)

  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const lines = fileContent.split('\n').filter(line => line.trim())
    const headers = lines[0].split(',')
    
    const leads: Lead[] = []

    for (let i = 1; i < lines.length; i++) {
      const values = parseCSVLine(lines[i])
      
      const lead: Lead = {
        id: `seed-${vertical}-${i}`,
        name: values[0],
        role: values[1],
        company: values[2],
        domain: values[3],
        email: values[9],
        linkedinUrl: values[10],
        websiteSummary: values[8],
        techStack: values[6] ? JSON.parse(values[6]) : [],
        hiringSignals: values[7] ? JSON.parse(values[7]) : [],
        personaTags: [values[1]] // role as tag
      }

      leads.push(lead)
    }

    return leads
  } catch (error) {
    console.error('Error loading seed data:', error)
    return []
  }
}

function parseCSVLine(line: string): string[] {
  const values: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]

    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      values.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }

  values.push(current.trim())
  return values
}

export async function seedDatabase(vertical: string, count: number = 10) {
  const leads = await loadSeedData(vertical)
  const selectedLeads = leads.slice(0, count)

  for (const lead of selectedLeads) {
    // Create company
    const company = await prisma.company.upsert({
      where: { domain: lead.domain },
      update: {},
      create: {
        name: lead.company,
        domain: lead.domain,
        websiteSummary: lead.websiteSummary || '',
        techStack: JSON.stringify(lead.techStack),
        signals: JSON.stringify(lead.hiringSignals),
        verifiedAt: new Date()
      }
    })

    // Create lead
    await prisma.lead.upsert({
      where: { id: lead.id },
      update: {},
      create: {
        id: lead.id,
        companyId: company.id,
        name: lead.name,
        role: lead.role,
        email: lead.email,
        linkedinUrl: lead.linkedinUrl,
        personaTags: JSON.stringify(lead.personaTags)
      }
    })
  }

  return selectedLeads
}
