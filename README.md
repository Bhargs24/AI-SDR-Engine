# AI SDR Engine - Demo

A production-ready AI-powered multichannel outbound sales automation platform built with Next.js 14, OpenAI GPT-4, and Prisma.

## Features

- **Intelligent Lead Generation**: Define ICP and automatically fetch/enrich prospects
- **AI Personalization**: GPT-4 powered message generation with quality guardrails
- **Multi-channel Orchestration**: Email + LinkedIn outreach with smart scheduling
- **Real-time Workflow Feed**: Live progress tracking for campaign generation
- **ROI Calculator**: Quantified time/cost savings and projected response rates
- **Quality Scoring**: Every message scored on relevance, personalization, and effectiveness

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite (dev), PostgreSQL-ready
- **AI**: OpenAI GPT-4 Mini with custom quality checks
- **Design**: Minimal monochrome aesthetic (Stripe/Linear inspired)

## Setup

1. **Install dependencies**
   ```bash
   cd app
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Add your OpenAI API key to .env
   ```

3. **Setup database**
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to `http://localhost:3000`

## Environment Variables

Create `app/.env` with:

```env
# OpenAI (Required)
OPENAI_API_KEY=sk-...

# Database (Optional - defaults to SQLite)
DATABASE_URL="file:./dev.db"
```

## Demo Modes

### Cached Mode (Recommended for Demos)
- Uses pre-seeded CSV data (10 SaaS + 10 Agency leads)
- Generation completes in ~3 minutes
- Perfect for client presentations

### Live Mode (Proof of Concept)
- Simulates real-time API calls
- Limited to 1-2 leads for demo
- Shows actual integration capabilities

## Architecture

```
app/
├── src/
│   ├── app/              # Next.js pages & API routes
│   │   ├── api/
│   │   │   ├── generate-campaign/  # Campaign orchestration
│   │   │   ├── feed/               # Workflow progress
│   │   │   ├── leads/              # Lead data
│   │   │   └── roi/                # ROI metrics
│   │   ├── page.tsx               # Launchpad (ICP form)
│   │   ├── feed/                  # Real-time feed
│   │   ├── leads/                 # Lead table + preview
│   │   └── roi/                   # ROI calculator
│   ├── components/       # Shared components
│   ├── lib/             # Core business logic
│   │   ├── prisma.ts           # Database client
│   │   ├── personalization.ts  # OpenAI integration
│   │   ├── seed-data.ts        # CSV loader
│   │   └── types.ts            # TypeScript interfaces
│   └── data/            # Pre-seeded CSV datasets
├── prisma/
│   └── schema.prisma    # Database schema
└── package.json
```

## Database Schema

- **Company**: Domain, size, tech stack, signals, website summary
- **Lead**: Name, role, seniority, email, LinkedIn
- **Message**: Channel, variant, text, quality score, checks
- **Event**: Workflow tracking, scheduling, status
- **Run**: Campaign execution metadata

## Quality Guardrails

Every generated message is validated:
- ✅ Contains company name
- ✅ References website fact
- ✅ Within length limit (110 words email, 90 LinkedIn)
- ✅ Has clear CTA
- ✅ No spammy phrases
- ✅ Quality score ≥70 to pass

## Client Demo Flow

1. **Start on Launchpad** - Fill ICP form (Industry, Persona, Region, Count)
2. **Show Real-time Feed** - Watch workflow steps complete (leads → enrichment → messaging → scheduling)
3. **View Leads Table** - Click through leads to show personalized messages
4. **Present ROI** - Quantify time saved, cost reduction, projected response rates
5. **Export CSV** - Download full dataset for review

## Production Deployment

For production use:

1. Switch to PostgreSQL
   ```env
   DATABASE_URL="postgresql://..."
   ```

2. Add n8n/Make.com webhook for orchestration
3. Connect Apollo.io for lead data
4. Integrate Clay.co for enrichment
5. Connect email provider (SendGrid, Mailgun)
6. Setup LinkedIn automation (PhantomBuster, etc.)

## License

Private - Demo Project
