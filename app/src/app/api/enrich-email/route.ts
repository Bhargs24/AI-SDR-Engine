import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    if (!process.env.HUNTER_API_KEY) {
      // Demo mode - return simulated data
      return NextResponse.json({
        success: true,
        verified: true,
        source: 'demo',
        confidence: 92,
        data: {
          email,
          status: 'valid',
          smtp_check: true,
          disposable: false,
          webmail: false,
          timestamp: new Date().toISOString()
        }
      })
    }

    // Live Hunter.io API call
    const response = await fetch(
      `https://api.hunter.io/v2/email-verifier?email=${encodeURIComponent(email)}&api_key=${process.env.HUNTER_API_KEY}`
    )

    if (!response.ok) {
      throw new Error('Hunter.io API error')
    }

    const result = await response.json()

    return NextResponse.json({
      success: true,
      verified: result.data.result === 'deliverable',
      source: 'hunter_io',
      confidence: result.data.score,
      data: {
        email: result.data.email,
        status: result.data.result,
        smtp_check: result.data.smtp_check,
        disposable: result.data.disposable,
        webmail: result.data.webmail,
        timestamp: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('Email enrichment error:', error)
    return NextResponse.json(
      { success: false, error: 'Enrichment failed' },
      { status: 500 }
    )
  }
}
