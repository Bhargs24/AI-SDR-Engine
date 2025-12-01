## AI SDR Engine — Live Demo System (Client-Winning Plan)

This is a complete, no-fluff plan to build a demo that consistently closes high-paying clients. It is designed to feel like a real product (not a workflow), prove intelligence and speed in under 3 minutes, and de-risk the live call with smart “Demo vs Live” controls.


---

## 1) Outcomes That Win Buyers

- Control: Enter ICP → get leads and messaging immediately (cached by default; 1–2 live proofs on demand).
- Intelligence: 3 high-quality, role-specific message variants with a verified website fact in each.
- Speed: End-to-end pack generation in under 3 minutes (cached mode), under 90s for regen.
- Predictability: Visible metrics (assumed/sourced) and scheduling preview, plus exportable assets.
- ROI: Clear cost comparison showing automation value vs manual SDR team.

---

## 2) Demo Architecture (Fast + Polished)

- Frontend (recommended): Next.js App Router + Tailwind for a product-grade look; Retool acceptable if time-boxed, but polish matters for high-ticket buyers.
- Orchestration: n8n handling external API calls and long-running tasks via webhooks; emits granular step updates.
- Data store: Airtable for speed or SQLite/Postgres via Prisma (recommended if you want nicer tables and joins).
- LLM: OpenAI for message generation with strict guardrails.
- Email/Calendar: SendGrid (sandbox) + Calendly or Google Calendar (live write for a single test calendar).
- Optional enrichment: Clay/Apollo/Tavily; otherwise preload curated CSVs per vertical.

Eventing: Frontend listens to Server-Sent Events (SSE) from backend for a fluid “Live Workflow Feed” (no clunky polling).

---

## 3) Data Model (minimal but expressive)

- companies: id, name, domain, size, revenue_range, tech_stack_json, signals_json, website_summary, verified_at
- leads: id, company_id, name, role, linkedin_url, email, email_status, persona_tags
- messages: id, lead_id, channel (email|linkedin), variant (1|2|3), text, quality_score, checks_json, tone_profile
- events: id, lead_id, type (email|li|followup|reply|meeting), scheduled_at, status, source (demo|live)
- runs: id, params_json (industry, persona, region, count, tone), mode (cached|live), step_statuses_json, started_at, finished_at

---

## 4) Pages (1-screen feel, 5 tabs)

1) Launchpad
- Inputs: Industry, Persona, Region, Output count, Tone-of-voice (paste box), Mode toggle (Cached/Live)
- CTA: Generate Leads + Outreach Pack

2) Live Workflow Feed
- Real-time statuses: scraping → enrichment → messaging → scheduling → reply simulation
- Each step shows duration, item counts, and any degraded states (with fallback messaging)

3) Leads Table
- Columns: Name, Role, Company, Website summary (1–2 facts), Tech stack (badged), Hiring signals (badged), Personalization block, Email 1, LinkedIn message, Follow-up message
- Quality badges: "Contains website fact ✓", "Role-specific ✓", "Length OK ✓"
- Social proof banner (top): "Trusted by [Your First Client] • Generated X meetings for [Vertical]" (placeholder for now)

4) Calendar View
- Mini timeline showing queued emails/LI follow-ups; one live calendar event creation (test account) to prove write access

5) Export
- Exports: CSV, JSON, branded PDF, Copy-all
- Campaign Pack: ICP summary, messaging framework, 5-step email sequence, LI sequence, CTA variants, offer angles

6) ROI Calculator (optional but powerful)
- Inputs: Current SDR count, avg salary, leads per week
- Outputs: Cost savings, time savings, volume multiplier
- Example: "2 SDRs ($120K/yr) → AI SDR Engine ($X/mo) = $100K+ saved, 10× lead volume"

---

## 5) Run-of-Show (3 minutes)

- 0:00 Inputs + toggle: Cached mode ON; paste founder tone sample (optional)
- 0:10 Feed updates: Leads fetched (cached), enrichment verified badges show up
- 0:40 Messages: 3 variants per lead; quality badges all green
- 1:10 Scheduling: “10 emails ready”, “7 LI queued”, “3 follow-ups scheduled” (simulated queues)
- 1:30 One live proof: Toggle one lead to Live fetch → shows real call result + timestamp
- 1:50 Calendar: Create one real event in test calendar; open the link to confirm
- 2:10 Metrics: Derived assumptions (e.g., 25% open, 10% reply) clearly labeled as scenario/example
- 2:20 Export: Click Generate Campaign Pack → PDF/CSV/JSON + copy-to-clipboard
- 2:45 Close: “If this were your ICP, we’d launch this afternoon.”

---

## 6) Lead Enrichment (deterministic, confidence-labeled)

- Sources: Pre-curated CSV per vertical with name, role, company, domain; optional live augment via Clay/Apollo/Tavily.
- Website intel: Cached homepage text with summary bullets; use Wappalyzer-like fingerprinting for tech stack (or CSV field).
- Hiring signals: Careers page keyword heuristics (e.g., “SDR”, “RevOps”, “AI”, “Hiring”); label confidence (Low/Med/High).
- Verification: Badges on domain verified, website fetched (timestamp), tech stack confidence; show data provenance on hover.

---

## 7) AI Personalization Engine (3 variants + guardrails)

- Inputs: Lead profile, company summary, role-specific pains, tone profile from founder sample.
- Constraints (hard checks):
  - Must reference company name and 1 website fact
  - Max 110 words (email), 280 chars (LI connect), 80 words (follow-up)
  - No unverifiable claims, no spammy phrases (list)
  - Clear single CTA to a 15-min call or reply
- Scoring: quality_score based on rules; show pass/fail badge and reason if failed.
- Controls: sliders for brevity/specificity/directness; disallowed words list; regenerate per variant.

---

## 8) Scheduling & Replies (safe but impressive)

- Email/LI scheduling: Simulated queues with counts and planned timestamps; avoid live sending in demo.
- Calendar: One real event creation in a sandbox Calendly/Google Calendar to prove real integration.
- Reply simulation: 2–3 positive samples clearly labeled “Sample (from prior campaigns)” with timestamps and intents.

---

## 9) Metrics That Sell (clearly labeled)

- Scenario metrics: Open %, reply %, meetings booked — shown as “assumed/example” with footnote.
- Micro-metrics: avg words per message, % with website fact, % role-specific, generation time per variant.
- Health: Deliverability readiness panel (SPF/DKIM/DMARC, domain age, warm-up state) — educational in demo, actionable in prod.

---

## 10) Exports (feel like a product)

- CSV: leads and messages per variant.
- JSON: full Campaign Pack including prompts and guardrail results.
- PDF: branded, deterministic layout via headless Chromium/Playwright.
- Copy: one-click copy for sequences and LI notes.

---

## 11) Demo Safety & Trust (high-paying buyer lens)

- Live/Cached toggle: Default Cached for speed; allow Live on 1–2 leads.
- Verified badges: Domain, website fact source, tech stack confidence, generated-at timestamps.
- Compliance banner: “Demo Mode — no messages are actually sent.”
- LinkedIn policy: Export-to-tasks only (no live automation); clearly stated.

---

## 12) Prep Before the Call (win-by-default)

- Pre-seed 10–20 leads from the prospect’s ICP; tune tone-of-voice with their sample email.
- Validate quality gates: 95%+ of messages pass checks; fix outliers or swap leads.
- Set one test calendar; confirm event write works.
- Print a one-pager PDF Campaign Pack to screen-share if internet lags.

---

## 13) Build Plan & Milestones

**MVP (Launch-Ready Demo): 3–4 days**
1) Skeleton UI (Next.js), tabs, and SSE feed (Day 1–2)
2) Data model + seed datasets for 1 vertical (Day 2–3)
3) Enrichment + basic personalization (Day 3)
4) Simulated scheduling + exports (Day 4)

**Polish (Enterprise-Grade): +2 days**
5) Verified badges, provenance, quality guardrails (Day 5)
6) Metrics panel, health dashboard, branded PDF (Day 6)

**Per-Vertical Customization: +1 day each**
7) Additional vertical seed data + tone calibration

**Pre-Launch: Day 7**
8) Rehearsal script, fail-safe states, backup plans

---

## 14) Acceptance Criteria (demo-ready)

- Cached mode: 10 leads fully enriched and messaged in < 3 minutes.
- Live proof: Single-lead live fetch completes in < 20 seconds.
- Quality: 90%+ messages pass guardrails; all include company name and one website fact.
- Calendar: Real event creation works every time on test account.
- Exports: CSV/JSON/PDF generated in < 10 seconds; branded and consistent.
- No red error screens; degraded states are clearly explained with fallbacks.
- Failure recovery: If live API fails → auto-fallback to cached with clear timestamp; if internet drops → pre-downloaded PDF backup available.

---

## 15) Talk Track (tight and credible)

**Opening (0:00–0:30)**
1) "Your ICP in, campaign out — under 3 minutes. Let me show you."
2) Enter their industry/persona; toggle Cached mode; optionally paste their email for tone matching.

**Demo Flow (0:30–2:30)**
3) Show real-time feed: leads → enrichment → personalization with verified badges.
4) Highlight quality: "Every message references their company and a website fact — no generic templates."
5) Toggle one lead to Live mode: "Here's a real API call happening now" → show timestamp.
6) Create real calendar event: "This is writing to a live calendar — click the link."
7) Show Campaign Pack export: CSV, JSON, PDF — "This is launch-ready today."

**Objection Handling (2:30–2:50)**
- "What about deliverability?" → Show health panel (SPF/DKIM/DMARC readiness).
- "How do I know messages are good?" → Point to quality badges and pass/fail scoring.
- "Can this scale?" → Show multi-vertical seed data and ROI calculator.
- "What if APIs go down?" → Explain cached fallback with verified timestamps.

**Close (2:50–3:00)**
8) "We can launch this for your ICP this week. Here's what happens next:"
   - Pilot: 1 vertical, 50 leads, 2 weeks
   - Success metrics: X meetings booked, Y% reply rate
   - Expansion: Add verticals, increase volume, integrate your CRM"
---

## 16) Scope Notes

- Retool is acceptable for speed, but for enterprise buyers prefer the polished Next.js UI.
- LinkedIn live automation is out-of-scope (TOS/ban risk); export tasks instead.
- Email sending is sandboxed in demo; deliverability readiness is demonstrated, not executed.

---

This plan is optimized to maximize perceived maturity, reduce live-demo risk, and make it effortless for a buyer to say "yes."

---

## 17) Technical Deep-Dive (for technical buyers)

**When to use:** CTO, Head of Ops, or technical founder asks "how does this actually work?"

**API Rate Limits & Fallback Logic**
- Primary: Clay/Apollo/Tavily with rate limit tracking per tenant.
- Fallback: Cached verified data with timestamp; degraded mode clearly labeled.
- Retry: Exponential backoff with 3 attempts; queue for manual review if persistent failure.

**Data Refresh Cadence**
- Company data: 7-day cache; force refresh on Live mode.
- Website intel: 14-day cache; re-scrape if domain change detected.
- Tech stack: 30-day cache (slow-changing); confidence decay over time.

**Message Quality Scoring**
- Hard checks: company name (required), website fact (required), length limits, CTA presence.
- Soft scoring: specificity (role keywords), uniqueness (no template phrases), readability (Flesch score).
- Threshold: 70/100 to pass; below 50 auto-regenerates.

**Integration Options**
- CRM: HubSpot, Salesforce, Pipedrive (contact + activity sync).
- Email: SendGrid, Instantly, Smartlead (sequence handoff).
- Calendar: Google Calendar, Calendly, Cal.com (meeting creation).
- Tasks: Export to CSV/JSON for Sales Navigator, Outreach, Salesloft.

**Architecture Notes**
- Frontend: Next.js 14+ App Router, React Server Components for performance.
- Backend: n8n orchestrator + serverless functions for AI calls.
- Database: Prisma ORM with Postgres (recommended) or Airtable (MVP speed).
- Eventing: Server-Sent Events (SSE) for real-time feed; WebSockets if bi-directional needed.

**Security & Compliance**
- API keys: Environment variables only; vault integration for production.
- PII handling: Minimal data retention; GDPR-aware (B2B context).
- Rate limiting: Per-tenant quotas; cost caps on LLM usage.

**Performance Targets**
- Cached mode: 10 leads in <3 minutes (18s per lead avg).
- Live mode: Single lead <20 seconds (parallel enrichment + generation).
- Export generation: PDF <10s, CSV/JSON <2s.
- Concurrent runs: 50+ simultaneous campaigns (with queue management).
