# 🗺️ DOC 16 — AI EMPLOYEE IMPLEMENTATION ROADMAP · SPRINT A0–A8

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama:** Haidar Faras Maulia
**Versi Dokumen:** 1.0 · 24 April 2026
**Dokumen induk:** ADR-016 · DOC 15 AI Employee Masterplan · DOC 02 Roadmap v2.0 · DOC 12 §15
**Precondition:** ADR-016 OPSI A signed.
**Audiens:** Founder (executive oversight) · AI Developer (executor) · future Product Engineer hire.

> *Roadmap eksekusi sprint-by-sprint untuk scaffolding, implementing, dan shipping 7 AI Employee worker repos di Fase 2–3 (Juli 2026–Januari 2027).*

---

## 📑 DAFTAR ISI

1. Timeline Overview (8 Sprint + 1 Pre-Sprint)
2. Sprint A0 — Approval & Foundation Freeze
3. Sprint A1 — Shared Package + Scaffold 7 Repos
4. Sprint A2 — W1 AI-Growth-Operator MVP (Reference)
5. Sprint A3 — W2 AI-SDR-Operator MVP
6. Sprint A4 — W7 Founder-Copilot-Chamber MVP
7. Sprint A5 — W3 + W4 (Support + Finance)
8. Sprint A6 — W5 + W6 (Research + QA)
9. Sprint A7 — E2E Integration Test
10. Sprint A8 — Production Hardening
11. Post-A8 — Maintenance Cadence
12. Effort Estimate Table
13. Risk Register per Sprint
14. Gate Criteria (Exit Conditions)
15. Dependency on Other Repos
16. Budget Impact (Cloudflare + API costs)

---

## 1. TIMELINE OVERVIEW

### 1.1. Sprint Sequence (9 Sprints Total)

```
┌──────────────────────────────────────────────────────────────────┐
│  F2 FIRST REVENUE (Jul-Sep 2026) + F3 SCALE (Oct-Jan 2027)       │
└──────────────────────────────────────────────────────────────────┘

May 2026      Jun 2026      Jul 2026      Aug 2026      Sep 2026
 │             │             │             │             │
 │             │             ▼             ▼             ▼
 │             │          Sprint A0     Sprint A1     Sprint A2
 │             │         (1 week)       (1 week)       (2 weeks)
 │             │         Approval       Scaffold        W1 MVP
 │             │                        + Contract
 │             │
 │             │                                        
Oct 2026      Nov 2026      Dec 2026      Jan 2027
 │             │             │             │
 ▼             ▼             ▼             ▼
Sprint A3    Sprint A4    Sprint A5     Sprint A6
(1 week)     (2 weeks)    (1 week)      (1 week)
W2 MVP       W7 Copilot   W3+W4         W5+W6
             MVP          parallel      parallel

Jan 2027      Feb 2027
 │             │
 ▼             ▼
Sprint A7    Sprint A8
(1 week)     (1 week)
E2E Tests    Production
             Hardening
```

### 1.2. Total Duration

| Metric | Baseline | Stretch (if team) | Conservative |
|---|---|---|---|
| Total duration | **10 weeks** | 6 weeks (2 engineers) | 14 weeks (blockers) |
| Calendar span | Jul 2026–Feb 2027 | Jul–Sep 2026 | Jul 2026–Apr 2027 |
| Founder hours/week | 15–20h | 10h (dev delegation) | 25h (solo tough) |
| Total founder effort | ~150-200h | ~80-100h | ~300h |

### 1.3. Alignment with DOC 02 Roadmap

| DOC 02 Fase | Bulan | AI Employee Sprint | Rationale |
|---|---|---|---|
| F1 Pre-Revenue | Mei-Jun 2026 | **A0 Approval only** | Founder focus pada Ring 7 retainer cash + landing live; infra belum prioritas |
| F2 First Revenue | Jul-Sep 2026 | **A1 + A2 + A3 (3 sprints)** | Ship W1 + W2 untuk support Ring 3 first close (target Sep 2026 via DOC 11 §8.5) |
| F3 Scale WL | Okt-Jan 2027 | **A4 + A5 + A6 + A7 (4 sprints)** | Ship W7 Copilot untuk Ring 4 first close (target Okt 2026), W3–W6 untuk completeness |
| F4 Enterprise | Feb-Jun 2027 | **A8 + ongoing maintenance** | Production hardening untuk DDQ, compliance track |

---

## 2. SPRINT A0 — APPROVAL & FOUNDATION FREEZE (1 week, Mei 2026)

### 2.1. Goals

1. Founder sign-off ADR-016 OPSI A.
2. Freeze 7 worker spec (identities, ring attachment, budgets).
3. Prepare documentation base for AI Developer.

### 2.2. Deliverables

| # | Deliverable | Owner | Complexity | Criteria |
|---|---|---|---|---|
| A0.1 | Founder review ADR-016 + sign-off commit | Founder | Decision-making | Commit msg: `adr-016-ai-employee-repo-canonization-signoff` with trailer `Decision: OPSI-A` |
| A0.2 | Update DOC 11 §13 to add Canon Law #19 | Founder + AI Dev | Documentation | `docs/canon/11-MASTER-DEEP-CRYSTAL.md` v2.3 |
| A0.3 | Update DOC 03 §3.2 matrix: 8 → 15 repo | AI Dev + Founder approval | Documentation | `docs/03-ARCHITECTURE.md` v1.1 |
| A0.4 | Update DOC 06 §2 inventory: add §2.4 Worker Repos | AI Dev + Founder approval | Documentation | `docs/06-REPO-HIERARCHY.md` v1.1 |
| A0.5 | Update DOC 09 §2.2 (8 → 15 repos list) | AI Dev + Founder approval | Documentation | `docs/09-MASTER-ARCHITECT-PROMPT.md` v2.1 |
| A0.6 | Update `maps/repo-product-map.json` | AI Dev | Data | Validator pass |
| A0.7 | Update `maps/ai-workforce-map.json` add `implementation_repo` field per role | AI Dev | Data | Validator pass |
| A0.8 | Typo fix decision: rename `AI-Support-Docs-Opetator` | Founder | Decision | Decision documented, GitHub rename executed if approved |
| A0.9 | Weekly journal entry: "Sprint A0 closeout" | Founder | Documentation | `docs/02-JOURNAL.md` entry |

### 2.3. Anti-Patterns to Avoid

- ❌ Tidak boleh start coding di 7 repo sebelum A0 signed.
- ❌ Tidak boleh deploy worker ke Cloudflare Workers tanpa DOC 15 approved.
- ❌ Tidak boleh update DOC 03/06/09 tanpa founder commit sign-off (Canon #10 explicit).

### 2.4. Time Budget

| Task | Founder | AI Dev | Cumulative |
|---|---|---|---|
| Read ADR-016 + deliberate | 3h | — | 3h |
| Decision (OPSI A/B/C) + sign commit | 30min | — | 3.5h |
| Canon Law #19 text review & approve | 1h | 2h (draft) | 4.5h + 2h |
| Docs sync (DOC 03/06/09/11) | 1h review | 4h execution | 5.5h + 6h |
| JSON maps update | 30min review | 1h execution | 6h + 7h |
| Typo decision + GitHub rename | 30min | 30min | 6.5h + 7.5h |
| Journal entry | 1h | — | 7.5h + 7.5h |
| **TOTAL SPRINT A0** | **7.5h** | **7.5h** | ~1 minggu kalender |

---

## 3. SPRINT A1 — SHARED PACKAGE + SCAFFOLD 7 REPOS (1 week, Jun 2026)

### 3.1. Goals

1. Publish `@sovereign/worker-contracts` v0.1.0 (internal npm).
2. Scaffold 7 worker repos (non-empty, with template).
3. CI/CD GitHub Actions template aktif per repo.

### 3.2. Deliverables

| # | Deliverable | Criteria |
|---|---|---|
| A1.1 | Contract package built & published | `npm install @sovereign/worker-contracts` works (from internal GitHub Packages registry) |
| A1.2 | Template generator script | `pnpm create @sovereign/worker <role-id>` scaffolds a new worker directory |
| A1.3 | 7 repos non-empty: initial commit w/ template | Each repo has: `src/`, `tests/`, `BOUNDARIES.md`, `CHANGELOG.md`, `README.md`, `package.json`, `wrangler.jsonc`, `ecosystem.config.cjs`, `.gitignore` |
| A1.4 | GitHub Actions `deploy.yml` per repo | On push to `main`, deploy to Cloudflare Workers |
| A1.5 | Cloudflare API token granted (via setup_cloudflare_api_key) | Test: `wrangler whoami` green |
| A1.6 | GitHub App installed for all 7 repos | Test: push from sandbox works |
| A1.7 | BOUNDARIES-<worker>.md × 7 committed | Per repo in root |
| A1.8 | Journal entry "Sprint A1 closeout" | `docs/02-JOURNAL.md` |

### 3.3. Package: `@sovereign/worker-contracts`

```
packages/worker-contracts/
├── package.json
├── README.md
├── tsconfig.json
├── src/
│   ├── index.ts             // re-exports
│   ├── request.ts           // WorkerRequest interface (DOC 15 §4.3)
│   ├── response.ts          // WorkerResponse
│   ├── ledger.ts            // GovernanceEventPayload
│   ├── auth.ts              // WorkerJWT
│   ├── errors.ts            // WorkerError enum
│   └── canon.ts             // canon check helpers (Canon #8, #12, #16, #17, #19)
└── tests/
    └── contracts.test.ts
```

### 3.4. Template Repo Scaffold Script

```bash
#!/bin/bash
# create-worker.sh <role-id>
set -e
ROLE_ID=$1
REPO_NAME=$2

mkdir -p $REPO_NAME
cd $REPO_NAME

# init
git init
npm init -y

# install deps
npm install hono @sovereign/worker-contracts
npm install -D typescript @types/node @cloudflare/workers-types wrangler vitest

# scaffold files
cp -r ../templates/worker-template/* .

# replace placeholders
sed -i "s/__ROLE_ID__/$ROLE_ID/g" src/**/*.ts
sed -i "s/__REPO_NAME__/$REPO_NAME/g" package.json wrangler.jsonc

# commit
git add .
git commit -m "feat(init): scaffold worker repo $REPO_NAME"

echo "✅ Worker $REPO_NAME scaffolded at $PWD"
```

### 3.5. Time Budget

| Task | Hours |
|---|---|
| Design contract package TypeScript | 4h |
| Write tests for contracts | 2h |
| Publish to internal npm | 1h |
| Template generator script | 3h |
| Scaffold 7 repos (parallel) | 2h × 7 = 14h (can batch to 4h) |
| CI/CD `deploy.yml` per repo | 2h × 7 = 14h (template to 2h total) |
| BOUNDARIES draft × 7 | 1h × 7 = 7h |
| Test deploy 1 worker to verify infra | 2h |
| Journal entry | 1h |
| **TOTAL SPRINT A1** | ~35h AI Dev + 5h Founder review |

---

## 4. SPRINT A2 — W1 AI-GROWTH-OPERATOR MVP (2 weeks, Jul 2026)

### 4.1. Goals

1. W1 fully functional: receive ticket → LLM call → tool use → approval gate → ledger emit → return.
2. Integration test dengan Lane-eco local (simulated ticket dispatch).
3. Reference implementation untuk 6 worker lainnya.

### 4.2. Deliverables

| # | Deliverable | Criteria |
|---|---|---|
| A2.1 | `src/handlers/execute.ts` | Handle POST /v1/execute, return WorkerResponse |
| A2.2 | `src/llm/openai.ts` + `src/llm/router.ts` | Model-agnostic LLM call |
| A2.3 | `src/tools/web_search.ts` | Serper API integration |
| A2.4 | `src/tools/seo_check.ts` | Local SEO score algorithm or external API |
| A2.5 | `src/tools/image_prompt_gen.ts` | Generate image prompts (no actual image gen) |
| A2.6 | `src/tools/registry.ts` | Tool allowlist enforcement (Canon #16) |
| A2.7 | `src/auth/jwt.ts` | Validate caller JWT, reject unsigned |
| A2.8 | `src/ledger/emit.ts` | Emit governance event to SOP |
| A2.9 | `src/canon/rules.ts` | Check Canon #8, #12, #17, #19 |
| A2.10 | Tests: unit + integration (Vitest) | ≥70% coverage |
| A2.11 | Deploy to `ai-growth-op.workers.dev` | `curl https://ai-growth-op.workers.dev/health` returns 200 |
| A2.12 | Integration test Lane-eco local → W1 | E2E: Lane-eco creates ticket, calls W1, W1 returns draft, ledger event visible in SOP |
| A2.13 | README + API contract docs | Root README.md, OpenAPI sketch |
| A2.14 | Canon compliance checklist ✅ | Every Canon check pass |

### 4.3. Example Flow Test

```typescript
// tests/integration/growth-flow.test.ts
test('E2E Lane-eco creates Growth ticket → W1 → ledger', async () => {
  // 1. Seed tenant + role in Lane-eco local D1
  await seedTenant('test-T3-jakarta');
  await seedAiRole('ai-growth-op-v1-test-T3-jakarta', { /* config */ });
  
  // 2. Create ticket via Lane-eco API
  const ticket = await post('/lane-eco/api/v1/tickets', {
    owner_agent: 'ai-growth-op-v1-test-T3-jakarta',
    source: 'founder_manual',
    title: 'Draft blog post about governance AI',
    description: 'Write 800-word blog, professional tone, anti-hype',
    priority: 'normal',
    sla_hours: 24,
    approval_required: 1,
  });
  expect(ticket.status).toBe('open');

  // 3. Lane-eco dispatcher picks up ticket, signs JWT, calls W1
  const jwt = await signWorkerJWT({
    iss: 'lane-eco',
    aud: 'ai-growth-op',
    tenant_id: 'test-T3-jakarta',
    ticket_id: ticket.id,
    role_id: 'ai-growth-op-v1-test-T3-jakarta',
  });

  const response = await fetch(`${WORKER_URL}/v1/execute`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      request_id: crypto.randomUUID(),
      tenant_id: 'test-T3-jakarta',
      ticket_id: ticket.id,
      role_id: 'ai-growth-op-v1-test-T3-jakarta',
      action: 'execute',
      payload: {
        task_type: 'blog_draft',
        brief: 'Write 800-word blog about governance AI',
        brand_voice: 'professional',
      },
      caller_jwt: jwt,
      budget_context: { daily_remaining_usd: 3, monthly_remaining_usd: 87 },
    }),
  });

  const result: WorkerResponse = await response.json();

  // 4. Verify response
  expect(result.status).toBe('awaiting_approval');
  expect(result.result?.output).toContain('governance'); // keyword check
  expect(result.result?.tokens_in).toBeGreaterThan(100);
  expect(result.result?.cost_usd).toBeLessThan(0.1);
  expect(result.ledger_event_ids.length).toBeGreaterThanOrEqual(2);

  // 5. Verify ledger events in SOP
  const events = await fetch(`/sop/api/v1/ledger/by-ticket/${ticket.id}`);
  expect(events.length).toBeGreaterThanOrEqual(2);
  expect(events[0].event_type).toBe('agent_action');
  expect(events[0].actor).toMatch(/^ai:ai-growth-op-v1/);

  // 6. Verify canon compliance
  const chainValid = await verifyLedgerChain('test-T3-jakarta');
  expect(chainValid).toBe(true);
});
```

### 4.4. Time Budget

| Task | Hours |
|---|---|
| Scaffold + contract import | 2h |
| LLM router (OpenAI + Anthropic adapter) | 6h |
| Tool implementations (web_search, seo_check, image_prompt) | 8h |
| JWT auth middleware | 3h |
| Ledger emission + Queue (F2: direct HTTP) | 4h |
| Canon rules check | 4h |
| Execute handler (main business logic) | 8h |
| Unit tests | 6h |
| Integration test (Lane-eco ↔ W1) | 8h |
| Deploy + verify | 2h |
| Documentation | 3h |
| Journal entry | 1h |
| **TOTAL SPRINT A2** | **~55h** |

---

## 5. SPRINT A3 — W2 AI-SDR-OPERATOR MVP (1 week, Aug 2026)

### 5.1. Goals

Copy W1 pattern, customize for SDR role (prospect research, outreach draft, follow-up cadence).

### 5.2. Deliverables

Same structure as W1 (§4.2), dengan specific tools:
- `src/tools/linkedin_search.ts` (if API available, else web scrape stub)
- `src/tools/crm_read.ts` + `crm_write.ts` (webhooks to external CRM or stub)
- `src/tools/email_draft.ts` (no send, just draft)

### 5.3. Key Differences from W1

| Aspect | W1 Growth | W2 SDR |
|---|---|---|
| Primary output | Content (markdown) | Message (email/linkedin text) |
| Tool complexity | Medium (search, SEO) | High (research + CRM state) |
| Budget | $3/day | $3/day (same) |
| Approval frequency | Every publish | Every first-outreach per ICP tier (more frequent) |

### 5.4. Time Budget: ~35h (template from W1, faster)

---

## 6. SPRINT A4 — W7 FOUNDER-COPILOT-CHAMBER MVP (2 weeks, Aug-Sep 2026)

### 6.1. Goals

1. Deploy Copilot as Cloudflare Pages (has UI).
2. Implement read-only access to Layer A/B/C/D.
3. Implement propose-only action (Canon #1 + #16 + #19 strict).
4. Daily briefing cron job.
5. Ring 4 integration: Copilot nempel webapp Hub.

### 6.2. Critical Constraints

**Copilot is the HARDEST worker because:**
- Has UI (Hono JSX + Tailwind) — not just API.
- Requires cross-layer READ access (A, B, C, D) — most cross-repo calls.
- Must enforce **NEVER EXECUTE** — only propose. Any write violation = Canon #19 delete deployment.
- Ring 4 flagship — buyer-facing quality requirement.

### 6.3. Deliverables

| # | Deliverable | Criteria |
|---|---|---|
| A4.1 | Cloudflare Pages project created | `founder-copilot-chamber.pages.dev` |
| A4.2 | D1 database `copilot-production` | Tables: `founder_briefs`, `copilot_suggestions` |
| A4.3 | Read-only cross-layer API clients | Wrapper for Layer A/B/D reads via JWT |
| A4.4 | UI: `/dashboard` route | Mobile-first Tailwind + Hono JSX |
| A4.5 | UI: Approval queue display | Renders `work_tickets` with status='awaiting_approval' |
| A4.6 | UI: Ledger recent events (last 50) | SSE stream from Layer D |
| A4.7 | API: POST /v1/propose | Generate proposal, insert to `copilot_suggestions`, return summary |
| A4.8 | API: GET /v1/brief/morning | Cron 07:00 WIB, generate + email |
| A4.9 | API: GET /v1/brief/evening | Cron 19:00 WIB, generate + email |
| A4.10 | Canon enforcement: no writes to Layer A/B/D | Code review + test: attempt write → 403 |
| A4.11 | Integration with webapp: embed Copilot Brief widget | Webapp `/console` page fetches `/api/v1/brief/morning` |
| A4.12 | Mobile-first UX test | Playwright iPhone SE viewport pass |
| A4.13 | Deploy + 7-day soak test | Uptime > 99%, budget within limits |

### 6.4. UI Example (Mobile-First)

```tsx
// founder-copilot-chamber/src/pages/dashboard.tsx
export const Dashboard: FC<{ data: CopilotData }> = ({ data }) => (
  <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Founder Copilot Chamber</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-slate-50 text-slate-900">
      <header class="bg-slate-900 text-white px-4 py-3 sticky top-0">
        <h1 class="text-lg font-bold">Copilot Chamber</h1>
        <p class="text-xs opacity-75">Founder: {data.founder_name}</p>
      </header>

      <main class="px-4 py-4 max-w-2xl mx-auto space-y-4">
        {/* Morning Brief */}
        <section class="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
          <h2 class="font-bold text-sm text-indigo-900 uppercase mb-2">
            ☀️ Morning Brief · {data.brief.date}
          </h2>
          <p class="text-sm whitespace-pre-wrap">{data.brief.content}</p>
        </section>

        {/* Pending Proposals (propose-only, wait approval) */}
        {data.proposals.length > 0 && (
          <section class="bg-amber-50 rounded-lg p-4 border-2 border-amber-400">
            <h2 class="font-bold text-sm text-amber-900 uppercase mb-2">
              ⚠️ Copilot Proposals ({data.proposals.length})
            </h2>
            {data.proposals.map(p => (
              <div class="bg-white p-3 rounded mb-2 border border-amber-200">
                <div class="font-semibold">{p.title}</div>
                <p class="text-xs text-slate-600">{p.summary}</p>
                <details class="text-xs mt-2">
                  <summary class="cursor-pointer text-blue-600">View reasoning</summary>
                  <pre class="bg-slate-50 p-2 mt-1">{p.evidence}</pre>
                </details>
                <div class="flex gap-2 mt-3">
                  {/* IMPORTANT: Copilot NEVER executes. Links to webapp for actual approval */}
                  <a href={`/webapp/console/proposal/${p.id}`} class="flex-1 bg-slate-900 text-white py-2 rounded text-sm text-center">
                    Review & Act in Console
                  </a>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Recent Ledger (read-only from Layer D) */}
        <section class="bg-white rounded-lg shadow p-4">
          <h2 class="font-bold text-sm text-slate-500 uppercase mb-2">
            Recent Activity (Layer D read-only)
          </h2>
          {/* SSE stream from SOP */}
          <div id="ledger-stream" hx-ext="sse" sse-connect="/sop/api/v1/ledger/stream">
            {data.recent_events.map(e => (
              <div class="flex gap-2 py-1 border-b border-slate-100 text-xs">
                <span class="text-slate-400 font-mono">{e.created_at_short}</span>
                <span class="flex-1 truncate">{e.event_type} · {e.actor}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </body>
  </html>
);
```

### 6.5. Time Budget: ~80h (most complex worker)

---

## 7. SPRINT A5 — W3 + W4 (Support + Finance) PARALLEL (1 week, Oct 2026)

### 7.1. Goals

Ship W3 AI-Support-Docs-Operator + W4 AI-Finance-Ops-Assistant in parallel, using templates from W1/W2.

### 7.2. Special Considerations

**W3 Support — Tier-Based Auto-Reply:**
- Tier T1/T2: auto-reply OK if confidence >95%.
- Tier T3+: WAJIB human approve.
- Implementation: `tenant.tier` check in JWT payload.

**W4 Finance — Canon Law #1 Extra Strict:**
- ANY action > Rp 500k: require_human approval.
- Tax/compliance: 100% human.
- Every action = ledger event w/ amount payload.

### 7.3. Time Budget: ~50h (2 workers, can parallelize if 2 engineers; 50h solo)

---

## 8. SPRINT A6 — W5 + W6 (Research + QA) PARALLEL (1 week, Nov 2026)

### 8.1. Goals

Ship W5 AI-Research-Market-Intel + W6 AI-QA-Research-Analyst.

### 8.2. Special Considerations

**W5 Research — Ring 4 CORE (Produk I):**
- Daily digest cron (07:00 WIB).
- Deep brief on-demand (max 5 pages PDF).
- Integrated di webapp Hub via embed widget.
- Critical: ethical scraping (no paywall bypass, no PII).

**W6 QA — GitHub + Sentry Integration:**
- Read-only: github_api_read, sentry_api_read.
- Release notes cron (on tag push).
- P1 incident detection alert.
- Never merge PR or deploy.

### 8.3. Time Budget: ~45h

---

## 9. SPRINT A7 — E2E INTEGRATION TEST (1 week, Jan 2027)

### 9.1. Goals

1. Full 5-Layer × 7-Worker flow test.
2. Canon compliance audit (18+1 laws).
3. Performance baseline.

### 9.2. Test Scenarios

| # | Scenario | Validation |
|---|---|---|
| A7.1 | Ring 3 full flow | Lane-eco creates ticket → W1 dispatches → result awaiting → founder approves webapp → ledger chain verified |
| A7.2 | Ring 4 Copilot proposal | W7 generates morning brief → founder reviews → proposal accepted → triggers W5 Research on-demand |
| A7.3 | Ring 5 full suite | SOP orchestrates 7 workers in sequence → audit export generated → WORM verified |
| A7.4 | Budget enforcement | W1 exhausts daily budget → auto-pause → next ticket rejected with `paused_budget` |
| A7.5 | Canon #17 verification | Delete ledger attempt → WORM trigger fires → error logged |
| A7.6 | Canon #8 tenant isolation | Cross-tenant ticket dispatch attempt → 403 |
| A7.7 | Canon #19 enforcement | Try to invoice "AI-Growth-Operator" as SKU → validator rejects |
| A7.8 | Performance baseline | p95 E2E latency < 15s (simple task) |

### 9.3. Time Budget: ~40h

---

## 10. SPRINT A8 — PRODUCTION HARDENING (1 week, Feb 2027)

### 10.1. Goals

1. SLO enforcement per worker.
2. Observability dashboard live.
3. Incident playbook.
4. Chaos testing.

### 10.2. Deliverables

| # | Deliverable |
|---|---|
| A8.1 | Cloudflare Analytics dashboards per worker (request rate, p95, error rate) |
| A8.2 | Sentry integration for 7 workers |
| A8.3 | PostHog custom events (tool_forbidden_attempts, budget_violations) |
| A8.4 | Alert rules (DOC 12 §10.2): Slack webhook on P1 |
| A8.5 | Incident playbook: P0 ledger corruption, P1 worker crash, P2 SLA breach |
| A8.6 | Chaos test suite: worker timeout, ledger down, concurrent budget race |
| A8.7 | Disaster recovery test: restore D1 from R2 backup |
| A8.8 | Documentation: `docs/OPERATIONS-AI-EMPLOYEE.md` runbook |

### 10.3. Time Budget: ~40h

---

## 11. POST-A8 — MAINTENANCE CADENCE

### 11.1. Weekly

- Monday: review prev week tickets, budget burn, canon violations (should be 0).
- Friday: deploy minor patches (bugfix only, no breaking).

### 11.2. Monthly

- 1st: ledger chain integrity check (automated + founder sign-off).
- 7th: budget recalibration review (role KPI vs target).
- 15th: security audit (JWT rotation readiness, secret expiry check).
- 28th: monthly metrics report to founder (MRR attribution per worker).

### 11.3. Quarterly

- Canon Laws review (founder + advisor, no changes without ADR).
- Framework evaluation (Canon #18: swap opportunity?).
- Cost optimization (LLM provider A/B test).

### 11.4. Annually

- Full audit trail export test (for T5 DDQ readiness).
- Third-party security review (Fase 4+).
- Canon Laws v-next drafting.

---

## 12. EFFORT ESTIMATE TABLE

| Sprint | Duration | AI Dev Hours | Founder Hours | Cumulative |
|---|---|---|---|---|
| A0 Approval | 1 week | 7.5h | 7.5h | 15h |
| A1 Scaffold | 1 week | 35h | 5h | 55h |
| A2 W1 Growth | 2 weeks | 55h | 5h | 115h |
| A3 W2 SDR | 1 week | 35h | 3h | 153h |
| A4 W7 Copilot | 2 weeks | 80h | 10h | 243h |
| A5 W3+W4 | 1 week | 50h | 5h | 298h |
| A6 W5+W6 | 1 week | 45h | 5h | 348h |
| A7 E2E Test | 1 week | 40h | 5h | 393h |
| A8 Hardening | 1 week | 40h | 3h | 436h |
| **TOTAL** | **10 weeks** | **387h** | **48.5h** | **~435h** |

**Note:** AI Dev hours = Genspark AI Developer executor. Founder hours = review/approval/decision only (keeps founder ~5h/week on AI Employee infrastructure).

---

## 13. RISK REGISTER PER SPRINT

| Risk | Prob | Impact | Mitigation | Sprint |
|---|---|---|---|---|
| Founder defer ADR-016 decision > 1 month | Medium | High | Proceed with Sprint A0.9 only (docs drafting) | A0 |
| GitHub App install blocked | Low | High | Manual clone+push sampai app install resolved | A1 |
| Cloudflare free tier exceeded (100k req/day) | Low (F2) | Medium | Upgrade to Workers Paid $5/mo | A2+ |
| LLM cost spike from runaway loop | Medium | High | Hard timeout 60s per request + budget pre-check | A2 |
| JWT signing key leak | Low | Critical | Rotate + re-deploy all workers within 1 hour | Any |
| Canon Law #19 violation by accident (invoice wrong) | Medium | High | Invoice template with SKU whitelist validator | A5+ |
| W7 Copilot write mutation bug | Medium | Critical | Unit test: attempt write → must 403, E2E canon test | A4 |
| Worker race condition (concurrent ticket) | Medium | Medium | Idempotency via request_id + KV cache | A2+ |
| Integration test flaky in E2E | High | Low | Deterministic test fixtures, avoid real LLM in CI | A7 |
| Founder burnout during Sprint A4 (Copilot heavy) | Medium | Critical | Delegate Sprint A5–A6 to hired PE (Sep 2026+) | A4–A6 |

---

## 14. GATE CRITERIA (EXIT CONDITIONS)

### 14.1. Sprint-Level Gates

| Sprint | Exit Gate |
|---|---|
| A0 | ADR-016 signed + 5 docs updated + JSON maps synced |
| A1 | `npm test` passes for contract package + 7 repos scaffolded + `curl /health` returns 200 for at least 1 worker |
| A2 | Full E2E test §4.3 passes + ledger events visible + deploy stable > 48h |
| A3 | W2 same criteria as A2 |
| A4 | W7 UI accessible + 0 write violations + 1 successful founder proposal E2E |
| A5 | W3 + W4 deploy stable + unit tests pass |
| A6 | W5 + W6 deploy stable + daily digest + release notes auto-generated |
| A7 | All 8 E2E scenarios pass + canon audit 0 violations |
| A8 | SLO baseline documented + chaos test pass + incident playbook complete |

### 14.2. Canon Compliance Gate (Every Sprint)

Setiap sprint exit, WAJIB lulus checklist ini:

- [ ] Canon #6 Layer Isolation: worker tidak jalankan logic L1/L2/L4.
- [ ] Canon #8 Tenant Isolation: tenant_id scoped in all JWT + queries.
- [ ] Canon #9 Sell Per Layer: worker tidak ada line-item SKU.
- [ ] Canon #10 No Secret Exposure: diff bersih.
- [ ] Canon #12 Human Confirmation Gate: approval required actions returned `awaiting_approval`.
- [ ] Canon #16 AI-Role is Payload: worker called from Ring 3/4/5 only, never standalone marketing.
- [ ] Canon #17 Every Agent Action Logs: every `execute()` → ≥1 ledger event.
- [ ] Canon #18 Framework Commodity: worker design allows framework swap without breaking contract.
- [ ] Canon #19 Worker Implementation Only: no public marketing page for worker, no standalone pricing.

---

## 15. DEPENDENCY ON OTHER REPOS

### 15.1. Prerequisites (Must Exist Before Sprint)

| Sprint | Repo Dependency | Feature Required |
|---|---|---|
| A0 | `sovereign-workforce-os-docs` | DOC 11, 12, 15 live |
| A1 | GitHub Packages (private npm) | Registry available |
| A2 | `Lane-eco-budget-control-system` | Table `ai_roles` (Layer A) + `work_tickets` (Layer B) + API endpoints |
| A2 | `Sovereign-os-platform` | Table `governance_events` + `/api/v1/ledger/ingest` endpoint |
| A4 | `webapp` | `/console` page + `/api/v1/console/approve/:id` + embed widget slot |
| A5 | — | None additional |
| A6 | — | None additional |
| A7 | All above | Full stack |
| A8 | — | None additional |

### 15.2. Blocking Prerequisites — DOC 02 Roadmap F2 Requirements

Sprint A2 (W1 live) requires Lane-eco **Layer A + Layer B MVP** live (DOC 02 F2 M2.5 "Lane Eco Pilot 1 Ring 3").

**CRITICAL PATH:**
```
Lane-eco Layer A+B MVP  →  Sprint A1 scaffold  →  Sprint A2 W1  →  Sprint A3 W2
       (F2 M2.5)              (Jul 2026)          (Jul-Aug)        (Aug 2026)
```

Jika Lane-eco Layer A+B delayed → AI Employee sprint semuanya shifted.

---

## 16. BUDGET IMPACT (CLOUDFLARE + API COSTS)

### 16.1. Cloudflare Costs per Month

| Resource | Free Tier | F2 Usage | F3 Usage | Cost F3 |
|---|---|---|---|---|
| Workers | 100k req/day | ~7k req/day (7 workers × 1k) | ~70k req/day | $0 (within free) |
| Workers Paid (if needed) | $5/mo | — | — | $5 if upgrade |
| Pages | 500 builds/mo | ~10/mo | ~30/mo | $0 |
| D1 | 5 GB storage, 25M reads/day | <100MB | <500MB | $0 |
| R2 | 10 GB storage, 1M ops/mo | <1GB | <5GB | $0 (F3), +$15/mo F4+ |
| Queues | 1M messages/mo | — (F2) | ~300k/mo (F3) | $0 |
| Durable Objects | 1M requests/day free | — | ~10k/day (F3+) | $0 |
| Total Cloudflare | | | | **~$5/mo F3, ~$20/mo F4** |

### 16.2. LLM API Costs per Month (Per Active Tenant)

**Assumption:** 1 tenant Ring 3 with 3 AI-role active (Growth, SDR, Support).

| Worker | Budget (from DOC 11 §3) | Actual F2 Usage | Cost F2 |
|---|---|---|---|
| W1 Growth | $3/day × 30 = $90/mo | $60/mo (66% util) | $60 |
| W2 SDR | $3/day × 30 = $90/mo | $50/mo (55%) | $50 |
| W3 Support | $1.5/day × 30 = $45/mo | $30/mo (66%) | $30 |
| **Total per Ring 3 tenant** | | | **$140/mo = ~Rp 2,2 jt/mo** |

**Pricing:**
- Lane-eco charges Rp 4 jt/mo Lane + Rp 4,5 jt/mo AI add-on = Rp 8,5 jt/mo.
- Cost: Rp 2,2 jt/mo LLM + Rp 500rb/mo Cloudflare allocated = Rp 2,7 jt/mo.
- **Gross margin per tenant: Rp 5,8 jt/mo (68%)** → healthy.

### 16.3. Ring 4 Founder (adds W7 Copilot)

- W7 Copilot: $5/day × 30 = $150/mo (can hit $100 actual).
- Plus W5 Research: $3/day × 30 = $90/mo (can hit $60).
- Ring 4 monthly cost: ~$280/mo = ~Rp 4,5 jt/mo.
- Pricing: Rp 12 jt/mo Ring 4.
- Gross margin: Rp 7,5 jt/mo (62%).

### 16.4. Ring 5 Enterprise (all 7 workers)

- All 7 budgets: $90 × 3 (Growth, SDR, Research) + $45 (Support) + $60 × 3 (Finance, QA, Copilot 150) = $270 + $45 + $330 = ~$645/mo.
- Plus Cloudflare SLA tier + R2 extra = $100/mo.
- Total: ~$745/mo = ~Rp 12 jt/mo.
- Pricing: Rp 10 jt/mo platform + Rp 30 jt/mo suite = Rp 40 jt/mo.
- Gross margin: Rp 28 jt/mo (70%).

---

## 📎 APPENDIX A — CROSS-REFERENCE

- `docs/ai-employee/adr/ADR-016-ai-employee-repo-canonization.md` (prerequisite)
- `docs/ai-employee/DOC-15-AI-EMPLOYEE-REPO-MASTERPLAN.md` (arsitektur)
- `docs/ai-employee/boundaries/BOUNDARIES-<worker>.md` × 7 (per-repo contract)
- `docs/ai-employee/design/design-<worker>.md` × 7 (detailed spec)
- `docs/ai-employee/todo/TODO-<worker>.md` × 7 (checklist)
- DOC 02 Roadmap v2.0 (phase-level milestones)
- DOC 11 §8 (180-day execution roadmap)
- DOC 12 §15 (migration plan)

---

**Haidar Faras Maulia** · Arsitek Utama / Founder
**PT Waskita Cakrawarti Digital**

**Dokumen ini:** 🟡 DRAFT v1.0 · 24 April 2026 · **Aktif setelah ADR-016 + DOC 15 approved**
**Canon classification:** FOUNDER LEVEL · CONFIDENTIAL · INTERNAL ONLY
**Sprint A0 start:** Mei 2026 (decision sprint).
**Sprint A8 end target:** Feb 2027 (production hardened).

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— 9 sprint. 7 worker. 10 minggu. 0 canon violation.*
