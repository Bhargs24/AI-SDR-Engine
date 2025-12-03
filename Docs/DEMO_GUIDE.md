# AI SDR Engine - Client Demo Guide

## Pre-Demo Checklist

- [ ] `.env` configured with OpenAI API key
- [ ] Database reset: `npm run db:reset`
- [ ] Dev server running: `npm run dev`
- [ ] Browser at `http://localhost:3000`
- [ ] Have 2-3 sample ICPs ready

## Demo Script (15 min)

### Opening (2 min)
*"I want to show you how we've automated the entire outbound sales process - from lead research to personalized message generation. This isn't just a workflow - it's a complete AI-powered SDR engine that can scale to 1,000+ leads per month."*

### 1. Launchpad - ICP Definition (3 min)

**Navigate to:** `http://localhost:3000`

**Talk Track:**
- "Instead of manually building lists in Apollo or Clay, we define our ICP once"
- "The system supports both cached demo data for speed, and live API integration"

**Demo Actions:**
1. Fill form:
   - Industry: `B2B SaaS`
   - Persona: `Head of Growth`
   - Region: `United States`
   - Count: `5`
   - Mode: `Cached` (for speed)
2. Click "Generate Campaign"

**Key Points:**
- Cached mode = 3 minutes, pre-verified data
- Live mode = 5 minutes, real API calls (show 1-2 leads)
- Tone matching available for brand voice consistency

### 2. Workflow Feed - Real-time Orchestration (5 min)

**Navigate to:** Automatically redirected to `/feed?runId=...`

**Talk Track:**
- "Watch the entire workflow execute in real-time"
- "This is orchestrating multiple APIs: lead enrichment, AI personalization, scheduling"

**Demo Points:**
1. **Step 1: Lead Fetch** - "Finding prospects matching your ICP"
2. **Step 2: Enrichment** - "Gathering company data, tech stack, hiring signals"
3. **Step 3: Personalization** - "GPT-4 generating 6 variants per lead (3 email, 3 LinkedIn)"
   - Point out message counter incrementing
4. **Step 4: Scheduling** - "Staggering sends to avoid spam triggers"

**Key Metrics to Highlight:**
- Total time: ~3 minutes for 5 leads
- Messages generated: 30 (5 leads × 6 variants)
- Quality scores: 85-95% average

**Click "View Leads"** when complete

### 3. Leads Table - Quality & Personalization (4 min)

**Navigate to:** `/leads`

**Talk Track:**
- "Every lead has 6 personalized message variants"
- "Click through to see how different each message is"

**Demo Actions:**
1. Click on first lead → Show email variant 1
2. Click on second lead → Show LinkedIn variant
3. Point out quality badges (High/Med/Low)

**Key Points:**
- Each message references specific company facts
- No generic templates - true personalization
- Quality scoring ensures relevance
- Export CSV for CRM import or review

**Click "Export CSV"** to download

### 4. ROI Calculator - Business Impact (3 min)

**Navigate to:** `/roi`

**Talk Track:**
- "Let me show you the actual business impact"
- "This isn't theoretical - these are real calculations based on the campaign we just ran"

**Key Metrics to Present:**

1. **Time Saved**
   - Manual: 15 min research + 20 min writing = 35 min/lead
   - This demo: 5 leads in 3 minutes
   - Savings: ~2.9 hours

2. **Cost Reduction**
   - Manual: $145 (labor) + $20 (tools) = $165
   - AI: $3.50 (OpenAI + platform)
   - Savings: $161.50 (~98% reduction)

3. **Projected Response Rate**
   - Generic spray & pray: 1-3%
   - Manual personalized: 8-12%
   - AI personalized: 10-14% (based on quality scores)

**Scaling Projection:**
- Point to bottom section: "1,000 leads/month"
- 580 hours saved = 3.6 FTE months
- $32,000+ cost savings
- 100-140 projected meetings

### Closing (2 min)

**Summary:**
- "In 15 minutes, we generated a month's worth of personalized outreach"
- "This system can run daily, weekly, or on-demand"
- "Everything exports to your existing CRM and tools"

**Next Steps:**
1. "Would you like to see this with your actual ICP?"
2. "We can connect your Apollo/Clay accounts for live data"
3. "Integration with your email/LinkedIn tools takes 1-2 days"

## Handling Questions

### "How accurate is the personalization?"
**Answer:** "Every message has 5 quality checks:
- Company name verification
- Website fact reference
- Length optimization
- Clear CTA presence
- Spam phrase filtering

Messages scoring below 70% are regenerated. Average is 85-95%."

### "Can it match our brand voice?"
**Answer:** "Absolutely. The 'Tone of Voice' field analyzes your existing emails and matches the style. Show me a sample and I'll demonstrate."

### "What about deliverability?"
**Answer:** "Messages are staggered to avoid spam triggers. For production, we integrate with your existing email infrastructure (SendGrid, Mailgun, etc.) and warm-up protocols."

### "How does it compare to [Competitor]?"
**Answer:** "Most tools stop at templates or basic merge fields. We're doing true AI personalization with quality scoring. Plus, you own the entire system - no per-seat pricing."

### "What's the setup time?"
**Answer:** "Demo version: 30 minutes. Production with live APIs: 1-2 days for integrations."

## Post-Demo Follow-up

Send this summary:

**Subject:** AI SDR Engine Demo Recap + Next Steps

**Body:**
"Thanks for the demo today. Quick recap:

✅ Generated 30 personalized messages in 3 minutes
✅ 85%+ quality scores across all variants
✅ $161 saved vs manual process (per 5 leads)
✅ Projected 10-14% response rate

Next steps:
1. [ ] Connect your Apollo/Clay API keys
2. [ ] Integrate email provider
3. [ ] Set up LinkedIn automation
4. [ ] Configure n8n/Make.com orchestration

Timeline: 1-2 days for full production setup

Let me know when you'd like to schedule the technical onboarding call.

Best,
[Your Name]"

## Tips for Success

1. **Keep it moving** - Don't wait for full 3-min generation, talk through the workflow
2. **Click through leads** - Show 2-3 different messages to prove variety
3. **Emphasize quality** - "This isn't GPT spam, it's intelligent personalization"
4. **Scale the vision** - Always tie back to "1,000 leads/month" potential
5. **Be ready for technical questions** - Know the stack cold

## Emergency Troubleshooting

**If generation fails:**
- Check `.env` has valid OpenAI key
- Check database isn't locked: `npm run db:reset`
- Restart dev server

**If UI looks broken:**
- Clear browser cache
- Check Tailwind compilation

**If no data shows:**
- Verify seed CSV files exist in `src/data/`
- Check Prisma migrations ran: `npx prisma migrate status`
