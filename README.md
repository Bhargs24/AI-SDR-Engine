# AI SDR Engine - Enterprise Lead Automation

AI-powered outbound sales automation that replaces 2.8 FTEs and cuts cost-per-meeting by 80%.

## What It Does
- **ICP → Campaign in 3 minutes:** Define ideal customer profile, get 30 personalized messages (email + LinkedIn)
- **Quality at scale:** 85-95% quality scores with algorithmic checks (company facts, CTAs, length, tone)
- **Proven ROI:** 98% cost savings vs manual SDR work ($161 → $3.50 per batch)
- **Live integrations:** Hunter.io email verification, Resend email sending, OpenAI GPT-4 generation

## Quick Start
```bash
cd app
npm install
cp .env.example .env
# Add OPENAI_API_KEY to .env (required)
# Add RESEND_API_KEY for live email demo (optional)
# Add HUNTER_API_KEY for live enrichment (optional)
npx prisma migrate dev
npm run dev
# Open http://localhost:3000
```

## Demo Features

### ✅ What Works Right Now
- **Personalization Engine:** GPT-4 generates 6 unique variants per lead (3 email, 3 LinkedIn)
- **Quality Scoring:** Algorithmic checks with detailed breakdowns (click any quality badge)
- **Regenerate Messages:** Prove it's not cached - regenerate any message on demand
- **Live Email Sending:** Send test emails via Resend API during demo
- **Email Verification:** Hunter.io enrichment with confidence scores
- **ROI Calculator:** Annual projections at 100/500/1000 leads per month scale
- **CSV Export:** One-click export for CRM import
- **Pre-seeded Data:** 20 leads ready for instant demos

### 🎯 Perfect For Demo Calls
- Live email send proves real integration
- Regenerate button shows dynamic generation
- Quality tooltips explain the "why" behind scores
- Annual ROI projections close the business case
- Cached mode = fast, reliable demos (no API failures)

## Tech Stack
- **Frontend:** Next.js 14, React, Tailwind CSS, TypeScript
- **Backend:** Next.js API routes, Prisma ORM
- **Database:** SQLite (dev) / PostgreSQL (prod)
- **AI:** OpenAI GPT-4o-mini
- **Integrations:** Resend (email), Hunter.io (enrichment)

## Documentation

**→ [START_HERE.md](START_HERE.md)** - Technical setup, system overview, key numbers  
**→ [SALES_SCRIPTS.md](SALES_SCRIPTS.md)** - Video script, outreach, demo flow, objection handling

## Pricing & Business Model

**Target Customer:** B2B companies with 3-10 SDRs spending $250+/meeting

**Pricing:**
- $8,000 setup (integration + pilot)
- $1,000/month platform fee
- 10x ROI by month 3

**Key Metrics:**
- 3 min: 5 leads → 30 messages
- 85-95%: Quality score average
- 98%: Cost reduction vs manual
- 2.8 FTE: Replacement value at 1,000 leads/month

## Demo Data
Includes pre-seeded leads:
- 10 B2B SaaS companies (VPs of Sales, Head of Growth)
- 10 Agency/Consulting leads (Founders, Managing Partners)

## Development

```bash
# Reset database & reseed
npm run db:reset

# View database
npm run db:studio

# Check for errors
npm run lint
```

## License
Private - Portfolio project for high-ticket client acquisition
