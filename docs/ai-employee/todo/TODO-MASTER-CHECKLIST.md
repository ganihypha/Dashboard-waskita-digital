# ✅ TODO MASTER CHECKLIST — AI EMPLOYEE BUILD (9 SPRINTS)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Versi:** 1.0 · 24 April 2026
**Dokumen induk:** DOC 16 Implementation Roadmap

> *Checklist lengkap sprint-by-sprint. Founder tick saat done. AI Developer eksekusi baris-per-baris.*

---

## 🎯 SPRINT A0 — APPROVAL & FOUNDATION (Mei 2026)

### 📋 Decision & Documentation Tasks

- [ ] **A0.1** Founder baca ADR-016 full (`docs/ai-employee/adr/ADR-016-ai-employee-repo-canonization.md`)
- [ ] **A0.2** Founder decision: tick box di §7 ADR-016 (OPSI A / B / DEFER)
- [ ] **A0.3** Founder sign-off commit: `git commit -m "adr-016-signoff" --trailer "Decision: OPSI-A"`
- [ ] **A0.4** Jika OPSI A: Update DOC 11 §13 add Canon Law #19
- [ ] **A0.5** Jika OPSI A: Update DOC 03 §3.2 matrix 8 → 15 repo
- [ ] **A0.6** Jika OPSI A: Update DOC 03 §8.1 deployment topology (tambah 7 workers)
- [ ] **A0.7** Jika OPSI A: Update DOC 06 §2 tambah section 2.4 "Worker Repos"
- [ ] **A0.8** Jika OPSI A: Update DOC 09 §2.2 list 8 → 15 repos
- [ ] **A0.9** Jika OPSI A: Update `maps/repo-product-map.json` (tambah 7 worker entries)
- [ ] **A0.10** Jika OPSI A: Update `maps/ai-workforce-map.json` tambah field `implementation_repo`
- [ ] **A0.11** Founder decision: rename `AI-Support-Docs-Opetator` ke `AI-Support-Docs-Operator`?
- [ ] **A0.12** Jika rename approved: execute via GitHub UI + update all docs
- [ ] **A0.13** Update DOC 00 Master Index version (v2.0 → v2.1) dengan referensi DOC 15, DOC 16, ADR-016
- [ ] **A0.14** Journal entry "Sprint A0 closeout" di `docs/02-JOURNAL.md`
- [ ] **A0.15** Weekly review: confirm Sprint A1 kickoff approved

**Gate Criteria A0:** Semua 15 tasks ✅ + founder signed commit present.

---

## 🏗️ SPRINT A1 — SHARED PACKAGE + SCAFFOLD 7 REPOS (Jun 2026)

### 📦 Package `@sovereign/worker-contracts`

- [ ] **A1.1** Create `packages/worker-contracts/` di `sovereign-workforce-os-docs` repo
- [ ] **A1.2** `package.json`: name `@sovereign/worker-contracts`, version `0.1.0`
- [ ] **A1.3** TypeScript setup (`tsconfig.json` strict mode)
- [ ] **A1.4** Write `src/request.ts` — WorkerRequest interface
- [ ] **A1.5** Write `src/response.ts` — WorkerResponse interface
- [ ] **A1.6** Write `src/ledger.ts` — GovernanceEventPayload interface
- [ ] **A1.7** Write `src/auth.ts` — WorkerJWT interface
- [ ] **A1.8** Write `src/errors.ts` — WorkerError enum + codes
- [ ] **A1.9** Write `src/canon.ts` — canon check helpers (assertTenantIsolation, etc.)
- [ ] **A1.10** Write `src/hash.ts` — SHA256 helper
- [ ] **A1.11** Write `src/retry.ts` — retry with backoff
- [ ] **A1.12** Write tests `tests/contracts.test.ts` (vitest, coverage ≥ 80%)
- [ ] **A1.13** Build: `npm run build` → `dist/` compiled
- [ ] **A1.14** Publish to internal npm (GitHub Packages) — `npm publish`
- [ ] **A1.15** Verify: `npm install @sovereign/worker-contracts` works from test project

### 🏗️ Template Generator

- [ ] **A1.16** Create `templates/worker-template/` (minimal Hono worker skeleton)
- [ ] **A1.17** Create `scripts/create-worker.sh` (scaffold script)
- [ ] **A1.18** Test scaffold script: generate sample worker dir

### 📂 Scaffold 7 Worker Repos

- [ ] **A1.19** Clone `AI-Growth-Operator` (empty repo)
- [ ] **A1.20** Run scaffold script: `./create-worker.sh ai-growth-op-v1 AI-Growth-Operator`
- [ ] **A1.21** Commit initial: `git add . && git commit -m "feat(init): scaffold W1"`
- [ ] **A1.22** Push to GitHub main branch
- [ ] **A1.23** Repeat A1.19–A1.22 for W2 `AI-SDR-Operator`
- [ ] **A1.24** Repeat for W3 `AI-Support-Docs-Operator` (with rename handled)
- [ ] **A1.25** Repeat for W4 `AI-Finance-Ops-Assistant`
- [ ] **A1.26** Repeat for W5 `AI-Research-Market-Intel`
- [ ] **A1.27** Repeat for W6 `AI-QA-Research-Analyst`
- [ ] **A1.28** Repeat for W7 `Founder-Copilot-Chamber` (different template — Pages, has UI)

### 📝 BOUNDARIES per Worker

- [ ] **A1.29** Commit `BOUNDARIES.md` di W1 root (from `docs/ai-employee/boundaries/`)
- [ ] **A1.30** Same for W2
- [ ] **A1.31** Same for W3
- [ ] **A1.32** Same for W4
- [ ] **A1.33** Same for W5
- [ ] **A1.34** Same for W6
- [ ] **A1.35** Same for W7

### ⚙️ CI/CD Setup

- [ ] **A1.36** Create `.github/workflows/deploy.yml` di each worker repo
- [ ] **A1.37** Setup Cloudflare API token via `setup_cloudflare_api_key` sandbox tool
- [ ] **A1.38** Test deploy 1 worker (W1): `wrangler deploy` from local
- [ ] **A1.39** Verify `curl https://ai-growth-op.<zone>.workers.dev/health` returns 200
- [ ] **A1.40** Journal entry "Sprint A1 closeout"

**Gate Criteria A1:** All 7 repos non-empty + 1 worker (W1) deployed to Cloudflare + health check passes.

---

## 🚀 SPRINT A2 — W1 AI-GROWTH-OPERATOR MVP (Jul 2026, 2 weeks)

### 🔧 Implementation

- [ ] **A2.1** Install deps: `hono`, `@sovereign/worker-contracts`, `@cloudflare/workers-types`
- [ ] **A2.2** Install LLM SDK: `openai` (or Anthropic `@anthropic-ai/sdk`)
- [ ] **A2.3** Write `src/auth/jwt.ts` — JWT validation per spec §6.2
- [ ] **A2.4** Write `src/canon/rules.ts` — Canon #8, #12, #16, #17, #19 enforcement
- [ ] **A2.5** Write `src/llm/router.ts` — model-agnostic router
- [ ] **A2.6** Write `src/llm/openai.ts` — OpenAI adapter
- [ ] **A2.7** Write `src/llm/anthropic.ts` — Anthropic adapter (secondary)
- [ ] **A2.8** Write `src/tools/registry.ts` — tool allowlist enforcement
- [ ] **A2.9** Write `src/tools/web_search.ts` — Serper API integration
- [ ] **A2.10** Write `src/tools/seo_check.ts` — local algorithm (readability, keyword density)
- [ ] **A2.11** Write `src/tools/image_prompt_gen.ts` — generate prompts (no actual gen)
- [ ] **A2.12** Write `src/ledger/emit.ts` — governance event emission (F2: direct HTTP)
- [ ] **A2.13** Write `src/handlers/execute.ts` — main POST /v1/execute handler
- [ ] **A2.14** Write `src/handlers/status.ts` — GET /v1/status/:request_id (KV cache lookup)
- [ ] **A2.15** Write `src/index.ts` — Hono app, routes, middleware
- [ ] **A2.16** Configure `wrangler.jsonc` bindings (GOVERNANCE_QUEUE, env vars)
- [ ] **A2.17** Configure secrets: `wrangler secret put OPENAI_API_KEY`
- [ ] **A2.18** Configure secrets: `wrangler secret put SERPER_API_KEY`
- [ ] **A2.19** Configure secrets: `wrangler secret put WORKER_LEDGER_JWT`
- [ ] **A2.20** Configure vars: public keys for JWT issuer verification

### 🧪 Tests

- [ ] **A2.21** Write `tests/auth.test.ts` — JWT validation cases
- [ ] **A2.22** Write `tests/canon.test.ts` — 8, 12, 16, 17, 19 enforcement
- [ ] **A2.23** Write `tests/execute.test.ts` — happy path + error cases
- [ ] **A2.24** Write `tests/llm.test.ts` — router + cost calc (mocked LLM)
- [ ] **A2.25** Write `tests/tools.test.ts` — allowlist + forbidden
- [ ] **A2.26** Write `tests/ledger.test.ts` — emit pattern
- [ ] **A2.27** Write integration test `tests/integration/growth-flow.test.ts` (E2E mocked)
- [ ] **A2.28** Coverage check: ≥ 70%
- [ ] **A2.29** All tests green: `npm test`

### 🚢 Deploy

- [ ] **A2.30** Build: `npm run build`
- [ ] **A2.31** Deploy: `wrangler deploy`
- [ ] **A2.32** Verify health: `curl https://ai-growth-op.<zone>.workers.dev/health`
- [ ] **A2.33** Verify Canon #19: `curl https://ai-growth-op.<zone>.workers.dev/` returns canon reminder (not functional endpoint)

### 🔗 Integration with Lane-eco

- [ ] **A2.34** Ensure Lane-eco has `ai_roles` table with W1 row seeded
- [ ] **A2.35** Ensure Lane-eco has `work_tickets` table
- [ ] **A2.36** Ensure Lane-eco has dispatcher function that calls W1
- [ ] **A2.37** Test: create ticket in Lane-eco → dispatch → W1 executes → ledger written
- [ ] **A2.38** Verify ledger event count: ≥ 2 (start + done/awaiting)
- [ ] **A2.39** Verify SOP governance_events table has entries

### 📝 Documentation

- [ ] **A2.40** Update W1 `README.md` with usage examples
- [ ] **A2.41** Update W1 `CHANGELOG.md` with v0.1.0 release notes
- [ ] **A2.42** Update `docs/TECH-DEBT.md` if any deferred items
- [ ] **A2.43** Journal entry "Sprint A2 closeout — W1 live"

**Gate Criteria A2:** E2E test passes + W1 deployed stable > 48h + canon checklist 10/10 ✅.

---

## 🚀 SPRINT A3 — W2 AI-SDR-OPERATOR MVP (Aug 2026, 1 week)

*(Template from A2, faster because pattern established)*

- [ ] **A3.1** Install deps + copy W1 structure
- [ ] **A3.2** Customize tools: `linkedin_search`, `crm_read_write`, `email_draft`
- [ ] **A3.3** Customize prompts: SDR-specific (ICP matching, outreach tone)
- [ ] **A3.4** Customize budget: $3/day, $90/month
- [ ] **A3.5** Customize approval gate: first_outreach_per_icp=require_human
- [ ] **A3.6** Write tests (same structure as W1)
- [ ] **A3.7** Deploy
- [ ] **A3.8** Integrate with Lane-eco
- [ ] **A3.9** Test E2E: prospect research → outreach draft → approval → send
- [ ] **A3.10** Documentation + changelog
- [ ] **A3.11** Journal entry

**Gate Criteria A3:** W2 live + E2E SDR flow works.

---

## 🚀 SPRINT A4 — W7 FOUNDER-COPILOT-CHAMBER MVP (Aug-Sep 2026, 2 weeks)

### ⚠️ CRITICAL — This is the HARDEST worker. UI + cross-layer read + propose-only strict.

### 🏗️ Infrastructure Setup

- [ ] **A4.1** Create Cloudflare Pages project `founder-copilot-chamber`
- [ ] **A4.2** Create D1 database `copilot-production`
- [ ] **A4.3** D1 migration: tables `founder_briefs`, `copilot_suggestions`, `founder_preferences`
- [ ] **A4.4** R2 bucket for evidence (shared with SOP)

### 🎨 UI Development

- [ ] **A4.5** Setup Hono JSX + Tailwind
- [ ] **A4.6** Write `src/pages/dashboard.tsx` — main mobile-first UI
- [ ] **A4.7** Write `src/pages/proposal-detail.tsx` — single proposal view
- [ ] **A4.8** Write `src/pages/brief-history.tsx` — past briefs archive
- [ ] **A4.9** Integrate HTMX for inline actions (no page reload)
- [ ] **A4.10** Dark mode CSS (eye-strain reduction)
- [ ] **A4.11** Playwright test: iPhone SE 375px viewport + iPad + desktop

### 🧠 Cross-Layer Read API

- [ ] **A4.12** Write `src/clients/lane-eco-client.ts` — read Layer A roles + B tickets
- [ ] **A4.13** Write `src/clients/sop-client.ts` — read Layer D ledger
- [ ] **A4.14** Write `src/clients/tower-client.ts` — read Layer C state
- [ ] **A4.15** Write `src/clients/external/xendit-client.ts` — read balance + invoices
- [ ] **A4.16** JWT self-signing with scope `copilot:read_all_layers`

### 🧠 Logic Implementation

- [ ] **A4.17** Write `src/briefs/morning.ts` — aggregate data, LLM summarize, email
- [ ] **A4.18** Write `src/briefs/evening.ts` — daily close-out summary
- [ ] **A4.19** Write `src/proposals/generator.ts` — context → LLM → structured proposal
- [ ] **A4.20** Write `src/alerts/anomaly.ts` — detect anomaly, push notification
- [ ] **A4.21** Cron trigger: daily 07:00 WIB morning brief, 19:00 WIB evening

### 🛡️ Canon Enforcement

- [ ] **A4.22** Write strict test: attempt write to `ai_roles` → must throw 403
- [ ] **A4.23** Write strict test: attempt write to `work_tickets` → must throw 403
- [ ] **A4.24** Write strict test: attempt write to `governance_events` → only via own emit
- [ ] **A4.25** Verify all endpoints require founder JWT (not accessible to others)
- [ ] **A4.26** Audit: every proposal emits `copilot_proposal` ledger event

### 🔗 webapp Hub Integration

- [ ] **A4.27** webapp adds Copilot Brief widget in `/console` page
- [ ] **A4.28** webapp fetches `/api/v1/brief/morning` via internal proxy
- [ ] **A4.29** webapp approve flow triggers action (not Copilot — Copilot only proposes)

### 🚢 Deploy & Test

- [ ] **A4.30** Deploy Pages: `wrangler pages deploy dist`
- [ ] **A4.31** 7-day soak test: uptime > 99%, budget within $150/mo
- [ ] **A4.32** Founder test: daily brief received for 7 days
- [ ] **A4.33** Founder test: 3 proposals generated + reviewed (at least 1 accepted)
- [ ] **A4.34** Documentation + journal

**Gate Criteria A4:** Copilot UI accessible + 0 write violations + daily brief running + founder feedback positive.

---

## 🚀 SPRINT A5 — W3 + W4 PARALLEL (Oct 2026, 1 week)

### W3 Support (Tier-Based)

- [ ] **A5.1** Scaffold from A2 template
- [ ] **A5.2** Custom tools: intercom_read, docs_read_write, kb_search
- [ ] **A5.3** **Critical:** Tier-based auto-reply enforcement (T1/T2 confidence>95% auto, T3+ always human)
- [ ] **A5.4** PII sanitization for LLM call (hash customer email/phone for T3+)
- [ ] **A5.5** Tests + deploy + integrate + journal

### W4 Finance (Strictest)

- [ ] **A5.6** Scaffold from A2 template
- [ ] **A5.7** Custom tools: jurnal_api_read, xendit_read, email_draft (DRAFT only!)
- [ ] **A5.8** **Critical:** Amount threshold check (> Rp 500k → require_human)
- [ ] **A5.9** **Critical:** Tax/compliance always human
- [ ] **A5.10** Anomaly detection (amount mismatch, late payment > 7 days)
- [ ] **A5.11** Data classification: FINANCIAL tag on ledger events
- [ ] **A5.12** 7-year retention setup (Indonesia tax law)
- [ ] **A5.13** Tests + deploy + integrate + journal

**Gate Criteria A5:** W3 + W4 live, zero financial auto-execution, tier-based gate working.

---

## 🚀 SPRINT A6 — W5 + W6 PARALLEL (Nov 2026, 1 week)

### W5 Research (Ring 4 CORE)

- [ ] **A6.1** Scaffold
- [ ] **A6.2** Tools: web_search, rss_feed, google_alerts_proxy, linkedin_scrape (rate-limited), pdf_generate
- [ ] **A6.3** Daily digest cron (07:00 WIB)
- [ ] **A6.4** On-demand deep brief (< 30 min generation)
- [ ] **A6.5** Source citation mandatory in output
- [ ] **A6.6** Copyright compliance (paraphrase, not verbatim)
- [ ] **A6.7** **Embed in webapp Hub as Revenue Intelligence Chamber** widget
- [ ] **A6.8** Tests + deploy + integrate + journal

### W6 QA (GitHub + Sentry)

- [ ] **A6.9** Scaffold
- [ ] **A6.10** Tools: github_api_read, sentry_api_read, slack_webhook
- [ ] **A6.11** **Read-only enforcement** (no merge PR, no deploy)
- [ ] **A6.12** GitHub webhook listener (on tag push) → release notes draft
- [ ] **A6.13** Sentry poll every 15 min → anomaly detection
- [ ] **A6.14** P1 alert → immediate push to founder
- [ ] **A6.15** Postmortem template generation
- [ ] **A6.16** Tests + deploy + integrate + journal

**Gate Criteria A6:** W5 + W6 live, daily research digest delivered, release notes auto-drafted.

---

## 🧪 SPRINT A7 — E2E INTEGRATION TEST (Jan 2027, 1 week)

- [ ] **A7.1** Test scenario 1: Ring 3 full flow (Lane-eco → W1 Growth → ledger → approve)
- [ ] **A7.2** Test scenario 2: Ring 4 Copilot proposal → founder review → triggered W5 Research
- [ ] **A7.3** Test scenario 3: Ring 5 full 7-worker suite orchestration by SOP
- [ ] **A7.4** Test scenario 4: Budget enforcement (exhaust → auto-pause → next ticket rejected)
- [ ] **A7.5** Test scenario 5: Canon #17 verification (DELETE ledger → WORM fires)
- [ ] **A7.6** Test scenario 6: Canon #8 tenant isolation (cross-tenant request → 403)
- [ ] **A7.7** Test scenario 7: Canon #19 enforcement (worker name as SKU in invoice → validator reject)
- [ ] **A7.8** Test scenario 8: Performance baseline (p95 E2E < 15s simple task)
- [ ] **A7.9** Playwright mobile test all worker-related UI paths
- [ ] **A7.10** Load test: 100 concurrent tickets across 7 workers
- [ ] **A7.11** Chaos test: worker timeout, ledger down, concurrent budget race
- [ ] **A7.12** Canon audit: 19 laws 0 violations
- [ ] **A7.13** Document results in `docs/TEST-REPORT-SPRINT-A7.md`
- [ ] **A7.14** Journal entry

**Gate Criteria A7:** All 8 scenarios pass + canon audit 0 violations + load test stable.

---

## 🛡️ SPRINT A8 — PRODUCTION HARDENING (Feb 2027, 1 week)

- [ ] **A8.1** Cloudflare Analytics dashboards per worker (request rate, p95, error rate)
- [ ] **A8.2** Sentry integration: SDK + DSN per worker
- [ ] **A8.3** PostHog custom events tracking
- [ ] **A8.4** Alert rules: Slack webhook on P1
- [ ] **A8.5** Incident playbook: `docs/OPERATIONS-AI-EMPLOYEE.md`
- [ ] **A8.6** P0 ledger corruption scenario
- [ ] **A8.7** P1 worker crash scenario
- [ ] **A8.8** P2 SLA breach scenario
- [ ] **A8.9** Disaster recovery test: restore D1 from R2 backup
- [ ] **A8.10** Security audit: JWT rotation readiness test
- [ ] **A8.11** Budget reconciliation script (daily cron verify)
- [ ] **A8.12** Ledger chain integrity check (daily cron)
- [ ] **A8.13** Monthly metrics report template
- [ ] **A8.14** Runbook documentation complete
- [ ] **A8.15** Journal entry "Sprint A8 closeout — Production Hardened"

**Gate Criteria A8:** SLO baseline documented + chaos test pass + playbook complete + 7-day post-deploy stable.

---

## 🎯 POST-A8 — WEEKLY / MONTHLY CADENCE

### Weekly (every Monday)

- [ ] Review prev week tickets, budget burn, canon violations (should be 0)
- [ ] Check 7 worker health: `/health` endpoint all green
- [ ] Review Sentry errors: triage P1/P2/P3

### Weekly (every Friday)

- [ ] Deploy minor patches if any (bugfix only, no breaking)
- [ ] Update `CHANGELOG.md` per worker

### Monthly (1st)

- [ ] Ledger chain integrity check (`verify_ledger_chain(tenant_id)` for each tenant)
- [ ] Founder sign-off on integrity report

### Monthly (7th)

- [ ] Budget recalibration review: role KPI vs target, adjust if needed (ADR if >10% change)

### Monthly (15th)

- [ ] Security audit: JWT rotation readiness, secret expiry check

### Monthly (28th)

- [ ] Metrics report to founder: MRR attribution per worker, cost vs revenue
- [ ] Decide on next month improvements

### Quarterly

- [ ] Canon Laws review (founder + advisor)
- [ ] Framework evaluation (Canon #18: swap opportunity?)
- [ ] Cost optimization (LLM provider A/B test)

### Annually

- [ ] Full audit trail export test (T5 DDQ readiness)
- [ ] Third-party security review (Fase 4+)
- [ ] Canon Laws v-next drafting

---

## 📊 PROGRESS TRACKING

**Progress Update Template (commit message):**
```
chore(progress): Sprint A<N> — <task code> done

- [x] A<N>.X task description
- [ ] A<N>.Y still pending

Canon compliance: 10/10 ✅
Budget burn: $X.XX (monthly)
Blockers: <list or "none">
```

**Progress Dashboard (manual, update weekly in `docs/ai-employee/PROGRESS.md`):**

```markdown
| Sprint | Status | % Done | Gate Criteria | Notes |
|---|---|---|---|---|
| A0 | ⏳ In Progress | 60% | ADR signed: ❌ | Awaiting founder decision |
| A1 | 🔲 Blocked | 0% | — | Blocked on A0 |
| ... | | | | |
```

---

**Dokumen ini:** ✅ LIVE v1.0 · 24 April 2026 · Update weekly
**Owner:** Founder tick-off. AI Developer eksekusi.

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Checklist adalah batu fondasi. Tidak ada task tanpa tick.*
