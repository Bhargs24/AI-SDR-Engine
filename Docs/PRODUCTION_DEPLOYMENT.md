# Demo → Production Deployment Guide

## Current State (Demo)
- SQLite database with sample data
- Simulated API calls (cached mode)
- Local development server
- Manual campaign triggering

## Production Requirements

### 1. Infrastructure
```bash
# Database
- PostgreSQL (Supabase/Railway/Neon)
- Update DATABASE_URL in .env

# Hosting  
- Vercel/Railway for Next.js app
- Set environment variables in dashboard
```

### 2. API Integrations
```bash
# Required APIs (get from client)
APOLLO_API_KEY=xxx          # Lead data
CLAY_API_KEY=xxx            # Enrichment
OPENAI_API_KEY=xxx          # Already have

# Email sending
SENDGRID_API_KEY=xxx        # or Resend/Postmark
FROM_EMAIL=noreply@client.com

# LinkedIn (optional)
PHANTOMBUSTER_API_KEY=xxx   # or Expandi
```

### 3. Workflow Orchestration
**Replace `processCampaign()` with:**
- n8n.io webhook (recommended) OR
- Inngest/Trigger.dev for background jobs

**Webhook flow:**
1. User submits form → API creates Run
2. Trigger webhook with runId
3. n8n executes: Apollo → Clay → OpenAI → SendGrid
4. Update Run status via API callbacks

### 4. Real Sending Setup
```typescript
// Replace simulation in route.ts
import { sendEmail } from '@/lib/email'
import { sendLinkedInMessage } from '@/lib/linkedin'

// Schedule actual sends
await sendEmail({
  to: lead.email,
  subject: emailSubject,
  body: message.text,
  scheduledFor: scheduleTime
})
```

### 5. Client Customizations
- [ ] Add client logo to `DashboardLayout.tsx`
- [ ] Update ICP form fields for their industry
- [ ] Customize message templates in `personalization.ts`
- [ ] Add their CRM integration (HubSpot/Salesforce API)
- [ ] White-label domain (sdr.clientdomain.com)

### 6. Compliance & Security
```bash
# Add to production
- GDPR consent tracking
- Unsubscribe links in emails
- Rate limiting on API routes
- Domain authentication (SPF/DKIM)
- Email warm-up schedule (Mailwarm/Instantly)
```

### 7. Monitoring
```typescript
// Add to .env
SENTRY_DSN=xxx              # Error tracking
AXIOM_TOKEN=xxx             # Logging
POSTHOG_API_KEY=xxx         # Analytics (optional)
```

## Deployment Checklist

**Pre-launch:**
- [ ] Client provides API keys
- [ ] Database migrated to PostgreSQL
- [ ] Test with 5 real leads (not demo data)
- [ ] Verify email deliverability
- [ ] Set up monitoring/alerts

**Go-live:**
- [ ] Deploy to production
- [ ] Point domain
- [ ] Run first campaign with client watching
- [ ] Train their team on dashboard

**Post-launch:**
- [ ] Weekly performance review
- [ ] Monthly optimization (subject lines, CTAs)
- [ ] Scale up send volume gradually

## Estimated Timeline
- Setup: 2-3 days
- Testing: 1 day  
- Go-live: 1 day
- **Total: 1 week**

## Pricing Structure
**One-time:** $8k-$12k (setup + integrations)  
**Monthly:** $1k-$1.5k (monitoring + API costs + optimization)  
**Client ROI:** 4-8 weeks (saves 3.6 FTE months at 1000 leads/mo)
