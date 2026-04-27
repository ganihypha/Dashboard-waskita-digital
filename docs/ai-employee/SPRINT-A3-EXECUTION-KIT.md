# 🚀 SPRINT A3 EXECUTION KIT — W2 AI-SDR-OPERATOR MVP

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Tujuan:** Kit siap pakai untuk Sprint A3 — W2 AI-SDR-Operator MVP implementation.
**Pre-condition:** Sprint A2 COMPLETE (W1 Growth MVP live, pattern established).
**Versi:** 1.0 · 26 April 2026 · Session 7
**Duration:** 1 week (pattern dari A2 sudah established, faster)
**Basis:** DOC 15 §5.2 · DOC 16 §5 · DOC 17 §W2 · BOUNDARIES W2 SDR v2.0

> *W2 SDR = sales pipeline engine. Prospek research → outreach draft → follow-up nurture. Semua DRAFT-first, human approve before send.*

---

## ⚡ CHECKLIST PRE-FLIGHT (5 MENIT)

- [ ] Sprint A2 completed (W1 Growth live, `/health` returns 200)
- [ ] W1 Growth pattern reviewed (reuse auth, canon, ledger modules)
- [ ] BOUNDARIES-ai-sdr-operator.md read (299 lines, v2.0)
- [ ] `@sovereign/worker-contracts` v0.1.0 available
- [ ] Serper API key available (for LinkedIn search proxy)

---

## 📋 SPRINT A3 SCOPE (1 MINGGU)

| Task | Waktu | Priority |
|---|---|---|
| A3.1 Clone W1 structure → adapt for W2 | 2h | P0 |
| A3.2 Customize tools: `linkedin_search`, `crm_read_write`, `email_draft` | 6h | P0 |
| A3.3 Customize prompts: SDR-specific (ICP, outreach tone) | 4h | P0 |
| A3.4 Customize budget: $3/day, $90/month, per-request max $0.12 | 1h | P1 |
| A3.5 Implement approval gates (first_outreach = require_human) | 2h | P0 |
| A3.6 Write tests (copy W1 structure, adapt) | 4h | P1 |
| A3.7 Deploy to Cloudflare Workers | 1h | P0 |
| A3.8 Integrate with Lane-eco dispatch | 3h | P1 |
| A3.9 E2E test: prospect research → outreach draft → approval | 3h | P0 |
| A3.10 Documentation + CHANGELOG | 1h | P2 |
| A3.11 Journal entry | 0.5h | P2 |
| **Total** | **~27.5h** | |

---

## TASK A3.1 — CLONE W1 STRUCTURE

```bash
# Clone dari W1 sebagai starting point
cd ~/AI-SDR-Operator
cp -r ~/AI-Growth-Operator/src/auth/ src/auth/
cp -r ~/AI-Growth-Operator/src/canon/ src/canon/
cp -r ~/AI-Growth-Operator/src/ledger/ src/ledger/
cp ~/AI-Growth-Operator/src/handlers/execute.ts src/handlers/
cp ~/AI-Growth-Operator/src/handlers/status.ts src/handlers/
# Customize: src/tools/, src/llm/prompts/, wrangler.jsonc
```

**Reuse from W1:**
- `auth/jwt.ts` — identical JWT validation
- `canon/rules.ts` — identical Canon checks (#8, #12, #16, #17, #19)
- `ledger/emit.ts` — identical governance emit
- `handlers/execute.ts` — adapt task_type switch
- `handlers/status.ts` — identical

**Customize for W2:**
- `tools/` — linkedin_search, crm_read_write, email_draft, icp_matcher
- `llm/prompts/` — SDR-specific prompt templates
- `wrangler.jsonc` — worker name, bindings, budget

---

## TASK A3.2 — CUSTOMIZE TOOLS

### `src/tools/linkedin_search.ts`
```typescript
// Proxy via Serper API (no direct LinkedIn scraping)
// Input: { query: string, filters: { industry, company_size, location } }
// Output: { prospects: Array<{ name, title, company, linkedin_url }> }
// Rate limit: 50/day per tenant
// Cost: ~$0.02/search via Serper
```

### `src/tools/crm_read_write.ts`
```typescript
// Read: pull ICP data from Lane-eco CRM tables
// Write: update prospect status ONLY (no create contact)
// Allowed writes: status='contacted', status='responded', status='qualified'
// Forbidden: delete, create new contact (human only)
```

### `src/tools/email_draft.ts`
```typescript
// Generate email outreach draft
// Output: { subject, body, tone, personalization_score }
// NEVER sends email — always returns draft
// Human must approve + send via webapp
```

### `src/tools/icp_matcher.ts`
```typescript
// Score prospect against Ideal Customer Profile
// Input: prospect data + ICP criteria
// Output: { match_score: 0-100, reasons: string[], recommended_approach: string }
```

---

## TASK A3.3 — SDR-SPECIFIC PROMPTS

### Task Types
| Task Type | Prompt Template | Output |
|---|---|---|
| `prospect_research` | Research prospect + company + industry | Structured brief with ICP score |
| `outreach_draft` | Generate personalized email + LinkedIn message | 2 variants + subject lines |
| `follow_up_nurture` | Context-aware follow-up sequence | 3-email sequence draft |
| `pipeline_summary` | Aggregate pipeline status | Weekly summary report |
| `icp_refinement` | Analyze won/lost prospects | ICP update suggestions |

---

## TASK A3.5 — APPROVAL GATES

| Action | Gate | Rationale |
|---|---|---|
| Prospect research | `auto_ok` | Read-only |
| ICP scoring | `auto_ok` | Analysis only |
| **First outreach per prospect** | **`require_human`** | Quality control |
| Follow-up (after first approved) | `auto_ok` with review window | Pattern established |
| Pipeline summary | `auto_ok` | Read-only report |
| Any outreach to T3+ prospect | **`require_human` always** | High-value |

---

## TASK A3.7 — DEPLOYMENT

```bash
# wrangler.jsonc for W2
{
  "name": "ai-sdr-operator",
  "main": "src/index.ts",
  "compatibility_date": "2026-01-01",
  "compatibility_flags": ["nodejs_compat"],
  "vars": {
    "WORKER_ROLE_ID": "ai-sdr-op-v1",
    "BUDGET_DAILY_USD": "3.00",
    "BUDGET_MONTHLY_USD": "90.00"
  }
}

# Deploy
wrangler deploy
curl https://ai-sdr-operator.workers.dev/health
```

---

## TASK A3.9 — E2E TEST FLOW

```
1. Lane-eco creates work_ticket: {task_type: 'prospect_research', payload: {industry: 'SaaS', location: 'Jakarta'}}
2. Lane-eco dispatches to W2 via HTTP (signed JWT)
3. W2 validates JWT → Canon checks → tool execution
4. W2 returns: {status: 'done', output: {prospects: [...], icp_scores: [...]}}
5. Lane-eco updates ticket status
6. Lane-eco creates follow-up ticket: {task_type: 'outreach_draft', payload: {prospect_id: 1}}
7. W2 returns: {status: 'awaiting_approval', output: {email_draft: {...}}}
8. Founder approves in webapp → Lane-eco sends email
9. Verify: governance_events has ≥ 4 entries (start, done, start, awaiting)
```

---

## ✅ GATE CRITERIA A3

- [ ] W2 deployed: `curl /health` → 200
- [ ] E2E test: prospect → research → outreach draft → approval → send flow works
- [ ] Canon checks: 10/10 ✅
- [ ] Budget tracking: 3 sample executions within $3/day
- [ ] Governance events: properly emitted (start + done/awaiting)
- [ ] Tests: ≥ 70% coverage

---

**Dokumen ini:** `docs/ai-employee/SPRINT-A3-EXECUTION-KIT.md` v1.0

> *"W2 SDR = pipeline engine. Research automates. Outreach drafts. Human decides. Revenue follows."*
