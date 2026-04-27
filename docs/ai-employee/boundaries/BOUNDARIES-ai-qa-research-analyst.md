# 🔒 BOUNDARIES — `AI-QA-Research-Analyst` (W6 · Layer C-W · Worker)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 3.0 · 26 April 2026 (Deep Enhanced from v2.0 — Session 5)
**Dokumen induk:** ADR-016 · DOC 15 §5.6 · DOC 11 §3.6 · DOC 17 §W6 · DOC 22 §5

> *W6 QA: release notes, test checklists, anomaly detection, postmortem drafts, Canon compliance auditor. Read-only access to code repos — ZERO merge/deploy authority. Internal tooling only.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `AI-QA-Research-Analyst` |
| URL GitHub | `github.com/ganihypha/AI-QA-Research-Analyst` |
| Worker Role ID | `ai-qa-op-v1` |
| Domain worker | `ai-qa-research-analyst.<zone>.workers.dev` |
| Layer | **L2.5-W** (Worker sub-layer under L3 Execution Graph) |
| Ring attachment | Payload Ring 3 (+Rp 2 jt/mo), Ring 5 (suite) |
| Status | 🔴 Empty (Sprint A6 scaffold) |
| Risk rating | **🟢 LOW** (read-only, internal tooling, no external state mutation) |
| Deploy mode | **Cloudflare Workers** (no UI) |
| D1 binding | — (stateless, reads via API) |
| KV binding | Worker-local KV for scan cache + JWT replay prevention |
| Queue binding | `GOVERNANCE_QUEUE` (producer) |
| Local dev port | `3006` |

---

## 2. WORKER MISSION

**Mission:** Release notes generation, test checklist creation, anomaly detection in error logs, bug summary aggregation, postmortem drafts, Canon compliance audit assistance, code quality scan support.

**Core Value:** W6 adalah "mata internal" untuk kualitas — membaca semua, menulis hanya draft/report/alert. Tidak pernah mengubah kode, tidak pernah deploy.

**Output format:**
- Release notes (markdown, audience-targeted: founder vs developer vs public)
- Test checklist (markdown, per-feature, with Canon coverage mapping)
- Anomaly report (daily structured, with severity classification)
- Bug summary (priority-sorted P0-P3, with estimated impact)
- Postmortem draft (template-based: timeline, root cause, action items)
- Canon compliance scan results (per-worker, per-Canon checklist)
- Code quality report (complexity metrics, dependency audit summary)

---

## 3. CALLER REPOS

| Caller | Context | JWT `iss` | Mode |
|---|---|---|---|
| `Lane-eco-budget-control-system` | Ring 3 QA for managed brands | `lane-eco` | Standard |
| `Sovereign-os-platform` | Ring 5 enterprise QA suite | `sop` | Standard |
| `Sovereign-ecosystem` (Tower) | Internal dispatch for postmortem/audit | `tower` | Standard |

**FORBIDDEN callers:**
- ❌ `webapp` (QA is internal-only, not Ring 4 product)
- ❌ Direct user / browser (Canon #19)
- ❌ Other workers (Canon #6 — no worker-to-worker direct call)

---

## 4. PRICING (Canon #19)

| Ring | Pricing | Note |
|---|---|---|
| Ring 3 | +**Rp 2 jt/mo** (add-on) | QA for managed brands |
| Ring 5 | **Included** | Enterprise suite |

**FORBIDDEN:** Standalone SKU. QA report tidak dijual terpisah.

---

## 5. TOOLS

### 5.1. Allowed (ALL READ-ONLY)

| Tool | Purpose | Cost/call | Limit/day |
|---|---|---|---|
| `github_api_read` | Read PRs, commits, diffs, issues | $0 | 100 |
| `sentry_api_read` | Read error events, stack traces | $0 | 200 |
| `cf_analytics_read` | Read request metrics, latency data | $0 | 50 |
| `llm_call` | Generate reports, analyze patterns | ~$0.02-0.08 | Budget-gated |
| `slack_discord_alert` | Post QA alerts to internal channels | $0 | 20 |
| `d1_read_execution_logs` | Read worker execution logs (read-only) | $0 | 100 |
| `r2_read_evidence` | Read evidence objects for audit | $0 | 50 |

### 5.2. Forbidden (ZERO WRITE)

| Tool | Reason | Severity |
|---|---|---|
| `merge_pr` | Code change = human only | 🔴 CRITICAL |
| `deploy_production` | Deploy = human only | 🔴 CRITICAL |
| `create_delete_branch` | Branch management = human | 🔴 CRITICAL |
| `modify_ci_config` | CI/CD change = human | 🔴 CRITICAL |
| `write_to_production_db` | Data mutation = human | 🔴 CRITICAL |
| `approve_pr` | PR approval = human | 🟡 HIGH |
| `close_issue` | Issue management = human | 🟡 HIGH |
| `modify_codeowners` | Access control = human | 🔴 CRITICAL |

---

## 6. BUDGET

| Period | Limit |
|---|---|
| Daily | **$2.00** |
| Monthly | **$60.00** |
| Token rate limit | 150k tokens/day per tenant |

**Budget is lowest** di antara semua worker — W6 mostly read-only + short LLM calls.

---

## 7. APPROVAL GATES

| Action | Gate | Rationale |
|---|---|---|
| Test checklist generation | `auto_ok` | Internal tool, read-only |
| Anomaly report (daily) | `auto_ok` | Informational only |
| Bug summary | `auto_ok` | Read-only aggregation |
| Canon compliance scan | `auto_ok` | Internal audit tool |
| **Release notes draft** | `require_human` | **Publish gate** — founder review before share |
| **Postmortem draft** | `require_human` | **Sensitive** — requires founder sign-off |
| **External-facing QA report** | `require_human` | Only founder can share QA data |

---

## 8. KPI

| KPI | Target | Measurement |
|---|---|---|
| Release notes accuracy | ≥ 90% | Founder acceptance rate |
| P1 detection time | ≤ 5 min | From error spike to alert delivery |
| Test coverage recommendation | ≥ 80% | Percentage of features with test checklists |
| Postmortem turnaround | < 4 hours | From incident close to draft ready |
| Canon compliance scan | 100% per sprint | All 19 Canons checked per worker per sprint |
| False alarm rate | < 15% | Anomalies flagged that aren't real issues |

---

## 9. UNIQUE FEATURE: CANON COMPLIANCE AUDITOR

W6 punya kemampuan unik: **automated Canon compliance scan** per worker per sprint.

### 9.1. Audit Scope

```
For each of 7 workers:
  For each of 19 Canon Laws:
    ├─ Check: implementation evidence exists?
    ├─ Check: test coverage for this Canon?
    ├─ Check: recent violation in governance_events?
    └─ Output: ✅ PASS | ⚠️ WARN | ❌ FAIL + reason
```

### 9.2. Audit Output Format

```markdown
## Canon Compliance Audit — W1 Growth — Sprint A2
| Canon | Status | Evidence | Notes |
|---|---|---|---|
| #1 Human Gate | ✅ | approval_required=true in execute handler | |
| #8 Tenant Isolation | ✅ | tenant_id check in middleware | Test: canon.test.ts L45 |
| #17 Ledger | ⚠️ | emitGovernanceEvent found, but no retry logic | Needs fix Sprint A3 |
| #19 Not SKU | ✅ | JWT caller validation middleware present | |
```

---

## 10. FILE STRUCTURE (Sprint A6 target)

```
AI-QA-Research-Analyst/
├── src/
│   ├── index.ts            # Hono app entry
│   ├── routes/
│   │   ├── execute.ts      # POST /v1/execute
│   │   ├── health.ts       # GET /health
│   │   └── status.ts       # GET /v1/status/:id
│   ├── agent/
│   │   ├── tools/
│   │   │   ├── github-read.ts
│   │   │   ├── sentry-read.ts
│   │   │   └── cf-analytics-read.ts
│   │   ├── tasks/
│   │   │   ├── release-notes.ts
│   │   │   ├── test-checklist.ts
│   │   │   ├── anomaly-report.ts
│   │   │   ├── bug-summary.ts
│   │   │   ├── postmortem-draft.ts
│   │   │   └── canon-audit.ts
│   │   └── prompts/
│   │       └── system.ts
│   ├── canon/
│   │   └── rules.ts
│   └── lib/
│       ├── jwt.ts
│       ├── budget.ts
│       └── ledger.ts
├── tests/
│   ├── auth.test.ts
│   ├── canon.test.ts
│   ├── execute.test.ts
│   └── tools.test.ts
├── BOUNDARIES.md → (symlink to canon docs)
├── CHANGELOG.md
├── README.md
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── wrangler.jsonc
└── .github/workflows/test.yml
```

---

## 11. INTEGRATION MAP

```
                    ┌──────────────────────────┐
                    │ Lane-eco / SOP / Tower    │
                    │ (Caller, signed JWT)      │
                    └──────────┬───────────────┘
                               │
                    ┌──────────▼───────────────┐
                    │ W6 QA Research Analyst    │
                    │ POST /v1/execute          │
                    │ (read-only operations)    │
                    └──────────┬───────────────┘
                               │ reads from:
              ┌────────────────┼────────────────┐
              │                │                │
    ┌─────────▼──┐   ┌────────▼─────┐  ┌──────▼──────┐
    │ GitHub API  │   │ Sentry API   │  │ CF Analytics│
    │ (read-only) │   │ (read-only)  │  │ (read-only) │
    └─────────────┘   └──────────────┘  └─────────────┘
              │
    ┌─────────▼──────────────────────────┐
    │ GOVERNANCE_QUEUE → Layer D (SOP)    │
    │ (emit audit events)                 │
    └─────────────────────────────────────┘
```

---

## 12. FORBIDDEN ACTIONS (COMPREHENSIVE)

1. ❌ Merge PRs / push to any branch
2. ❌ Deploy to production
3. ❌ Modify CI/CD configs
4. ❌ Create/delete production branches
5. ❌ Write to production databases
6. ❌ Cross-tenant code access (Canon #8)
7. ❌ Skip ledger (Canon #17)
8. ❌ Standalone SKU (Canon #19)
9. ❌ Approve/close PRs or issues
10. ❌ Modify CODEOWNERS or access controls
11. ❌ Access private repos outside tenant scope
12. ❌ Share QA data externally without founder approval

---

## 13. ESCALATION PATH

| Trigger | Action | Target |
|---|---|---|
| P0 error spike (>5 errors/min) | Immediate alert | Founder via push + Slack |
| Security vulnerability found | Alert + auto-generate postmortem template | Founder |
| Canon violation detected in scan | Audit event → governance ledger | SOP Layer D |
| Anomaly in worker behavior pattern | Daily report escalation section | Caller (Lane-eco/SOP) |

---

## 14. CANON COMPLIANCE

- [x] Canon #1 — Human gate on publish-facing outputs
- [x] Canon #2 — No role collapse (QA only, no growth/SDR/support functions)
- [x] Canon #6 — Layer isolation (read-only from other layers)
- [x] Canon #8 — Tenant isolation (tenant_id scoped reads)
- [x] Canon #9 — Not sold standalone (Ring 3 add-on / Ring 5 suite)
- [x] Canon #12 — Human gate on sensitive outputs (postmortem, release notes)
- [x] Canon #16 — Payload, not product
- [x] Canon #17 — Every action logs to ledger
- [x] Canon #18 — Framework commodity (Hono + direct LLM, swappable)
- [x] Canon #19 — JWT-only access, not standalone

---

**Status:** 🔴 PLANNED v3.0 · Sprint A6 scaffold
**Dokumen ini:** `docs/ai-employee/boundaries/BOUNDARIES-ai-qa-research-analyst.md` v3.0

---

> *"W6 analis, bukan engineer. Baca kode, tulis report, panggil manusia untuk merge. Tidak pernah sentuh production."*
