import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { to, leadName, companyName, messageText } = body

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'RESEND_API_KEY not configured',
          demo: true 
        },
        { status: 200 }
      )
    }

    const { data, error } = await resend.emails.send({
      from: 'AI SDR Engine <onboarding@resend.dev>', // Use Resend's test domain
      to: [to],
      subject: `[TEST] Personalized outreach for ${companyName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #000; color: #fff; padding: 20px; border-radius: 8px 8px 0 0; }
              .content { background: #fff; border: 1px solid #e5e5e5; border-top: none; padding: 30px; border-radius: 0 0 8px 8px; }
              .message { background: #f9f9f9; padding: 20px; border-left: 4px solid #000; margin: 20px 0; white-space: pre-wrap; }
              .footer { margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e5e5; font-size: 12px; color: #666; }
              .badge { display: inline-block; background: #000; color: #fff; padding: 4px 12px; border-radius: 4px; font-size: 11px; margin-right: 8px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2 style="margin: 0; font-size: 20px;">🤖 AI SDR Engine - Live Demo</h2>
              </div>
              <div class="content">
                <p>This is a <strong>live test email</strong> sent during the demo to prove real integration capability.</p>
                
                <p><strong>Target Prospect:</strong> ${leadName} at ${companyName}</p>
                
                <h3 style="margin-top: 30px;">Generated Message:</h3>
                <div class="message">${messageText.replace(/\n/g, '<br>')}</div>
                
                <div style="margin-top: 30px;">
                  <span class="badge">✓ Real-time Generation</span>
                  <span class="badge">✓ API Integration</span>
                  <span class="badge">✓ Deliverability Proven</span>
                </div>
                
                <div class="footer">
                  <p><strong>Note:</strong> In production, this would be sent from your company's domain with proper authentication (SPF, DKIM, DMARC).</p>
                  <p>Sent via Resend API • AI SDR Engine Demo • ${new Date().toLocaleString()}</p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      messageId: data?.id,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Email sending error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
