# START HERE

## System Overview

**AI SDR Engine** - Enterprise lead generation and personalization system that processes 30 personalized outreach messages in under 3 minutes with 85-95% quality scores.

**Built for:** B2B companies with 3-10 SDRs spending $200+ per qualified meeting  
**ROI:** $143,000 annual savings at 500 leads/month scale  
**Pricing:** $8,000 setup + $1,000/month  

---

## Quick Setup (10 minutes)

### 1. Install Dependencies

```bash
cd app
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

**Required API Keys:**

```bash
# REQUIRED for generation (~$10 total cost for all demos)
OPENAI_API_KEY=sk-xxxxx
# Get at: https://platform.openai.com/api-keys

# OPTIONAL but powerful for live demos
RESEND_API_KEY=re-xxxxx
# Get at: https://resend.com (free tier: 100 emails/day)

HUNTER_API_KEY=xxxxx
# Get at: https://hunter.io (free tier: 25 verifications/month)
```

### 3. Initialize Database & Start

```bash
npx prisma migrate dev
npm run db:reset              # Seeds with demo data
npm run dev
```

**Demo running at:** http://localhost:3000

---

## Pre-Demo Checklist

**Before EVERY demo or video recording:**

```bash
cd app
npm run db:reset    # Fresh data
npm run dev         # Start server
```

**Test these features work:**
- [ ] Generate campaign (form → feed → leads page)
- [ ] Click lead, view 6 message variants
- [ ] Click quality badge - detailed breakdown appears
- [ ] Click "Regenerate" - new message generates
- [ ] Click "Send Test Email" - email sends to your inbox
- [ ] View ROI page - annual projections display

---

## What to Do Next

### Option A: Record Portfolio Video
→ See **[SALES_SCRIPTS.md](SALES_SCRIPTS.md)** - Section: "Portfolio Video Script"

This 3-minute video generates inbound demo requests. Record once, use forever.

### Option B: Run Live Demo Calls  
→ See **[SALES_SCRIPTS.md](SALES_SCRIPTS.md)** - Section: "Live Demo Call Flow"

Follow the 18-minute structure for qualified prospects.

### Option C: Send Cold Outreach
→ See **[SALES_SCRIPTS.md](SALES_SCRIPTS.md)** - Section: "Cold Outreach"

Professional email and LinkedIn scripts to book demos.

---

## Key Numbers (Memorize These)

### Your System
- **Speed:** 3 minutes for 30 personalized messages (5 leads × 6 variants)
- **Quality:** 85-95% algorithmic quality scores
- **Cost per lead:** $3.50 (vs $35 manual SDR cost)
- **Time saved:** 2.9 hours per 5-lead batch

### Their Current State (Typical)
- **SDR fully-loaded cost:** $80,000-90,000/year
- **Cost per qualified meeting:** $250-400
- **Time per lead (research + draft):** 15-30 minutes
- **Annual SDR turnover:** 35-40%

### Your Value Proposition
- **Cost per meeting:** $40-60 (vs their $250-400)
- **Annual savings at 500 leads/month:** $143,000
- **FTE replacement at scale:** 2.1 full-time employees
- **ROI:** 7x in Year 1 ($20k investment → $143k savings)

---

## System Architecture (Technical Reference)

**Stack:**
- Frontend: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Backend: Next.js API routes
- Database: SQLite (demo) / PostgreSQL (production)
- AI: OpenAI GPT-4o-mini (personalization engine)
- Email: Resend API
- Enrichment: Hunter.io API

**Key Features:**
- Algorithmic quality scoring (company name, website facts, CTA, length)
- Regenerate on-demand (proves dynamic generation)
- Live email sending (proves real integration)
- Email verification with confidence scores
- Annual ROI projections with FTE calculations

---

## Troubleshooting

**Generation fails:**
```bash
# Check .env has valid OPENAI_API_KEY
# Verify: https://platform.openai.com/usage
```

**No leads showing:**
```bash
cd app
npm run db:reset    # Reseeds database
```

**UI broken/blank:**
```bash
# Clear browser cache
# Restart dev server
npm run dev
```

**Lint errors:**
```bash
npm run lint
```

---

## Next Action

1. **Run setup** (above - 10 minutes)
2. **Test all features** (checklist above)
3. **Open [SALES_SCRIPTS.md](SALES_SCRIPTS.md)**
4. **Record portfolio video** (30 minutes)
5. **Start outreach** (20 emails/day)

**Your first $10,000 client is 2-3 weeks away.**
