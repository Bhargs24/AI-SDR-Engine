# Demo Guide - Client Calls & Portfolio Video

## Setup (5 min before any demo)
```bash
cd app
npm run db:reset
npm run dev
# Open http://localhost:3000
```

**Test flow:** Form → Feed → Leads → Export → ROI

---

## CLIENT DEMO (15 min live call)

### Opening (2 min)
"This AI SDR Engine automates lead research to personalized outreach in 3 minutes. Manual SDRs spend 15-35 min per lead. Let me show you."

### 1. Launchpad (3 min)
**Fill form:**
- Industry: B2B SaaS
- Persona: Head of Growth
- Count: 5
- Mode: Cached

**Talk:** "Define your ICP once, system handles the rest."

### 2. Workflow Feed (5 min)
**Watch steps complete:**
1. Lead Fetch - "Finding ICP matches"
2. Enrichment - "Company data, tech stack, signals"
3. Personalization - "GPT-4 generating 30 messages"
4. Scheduling - "Staggered sends"

**Metrics:** 5 leads, 30 messages, 3 minutes, 85-95% quality

### 3. Leads Table (3 min)
**Click 2 leads, show:**
- Email variant (company-specific facts)
- LinkedIn message (role-specific)
- Quality badges

**Export CSV** to show CRM integration

### 4. ROI (2 min)
**Point to numbers:**
- Manual: 2.9 hrs = $161
- AI: 3 min = $3.50
- 98% savings
- Scale: 580 hrs saved/month at 1,000 leads

### Close
"Next steps: Connect your Apollo/Clay, integrate email provider, go live in 1 week. $8k setup, $1k/month."

---

## PORTFOLIO VIDEO (3 min recording)

### Loom Setup
- Screen + Camera (cam top-right, 25%)
- Browser only, 1200px wide
- Clean window (no bookmarks, notifications off)

### Script
**[0:00]** "Hi, I'm [Name]. This is my AI SDR Engine - 5 leads to 30 personalized messages in 3 minutes."

**[0:20]** [Fill form fast] "Manual SDRs: 15-35 min per lead. This: simultaneous."

**[0:45]** [Feed] "4 steps: fetch → enrich → personalize → schedule. Total: 3 minutes."

**[1:30]** [Leads] "6 unique messages per lead. 85-95% quality. No templates."

**[1:55]** [Export] "Export to CRM instantly."

**[2:05]** [ROI] "98% savings. Scales to 580 hours saved monthly."

**[2:45]** "$8k setup, first ROI in 4 weeks. [YourSite].com - book a call."

**[3:00]** END

### Post-Production
- Title: "AI SDR Engine - 5 leads → 30 messages in 3 min"
- Thumbnail: You + leads table
- CTA overlay at 2:45: Your website

---

## Key Numbers (Memorize)
- **Manual:** 35 min/lead, $161 for 5 leads
- **AI SDR:** 3 min, $3.50
- **Quality:** 85-95% avg score
- **Scale:** 580 hrs saved, 100-140 meetings (1,000 leads/mo)
- **Pricing:** $8k-$12k setup, $1k-$1.5k/month

## Common Questions
**"How accurate?"** - 5 quality checks, 70% minimum, 85-95% average  
**"Brand voice?"** - Tone field analyzes your samples  
**"Deliverability?"** - Staggered sends + your email infrastructure  
**"Setup time?"** - 1 week to production

## Troubleshooting
- Generation fails → Check `.env` OpenAI key
- No data → `npm run db:reset`
- UI broken → Clear cache, restart server
