# 🔒 BOUNDARIES — `Founder-Copilot-Chamber` (W7 · Layer C-W · Worker · FLAGSHIP)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 2.0 · 26 April 2026 (Session 7 — Deep Enhanced from v1.0)
**Dokumen induk:** ADR-016 · DOC 15 §5.7 · DOC 11 §3.7 · DOC 12 §7 · DOC 17 §W7 · DOC 22 §7

⭐ **FLAGSHIP WORKER — Ring 4 CORE Produk G (Founder Command Center).** Paling strict canon enforcement. UNIQUE: punya UI (Cloudflare Pages), cross-layer read, cron-driven.

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `Founder-Copilot-Chamber` |
| URL GitHub | `github.com/ganihypha/Founder-Copilot-Chamber` |
| Owner | `ganihypha` |
| Worker Role ID | `ai-copilot-v1` |
| Domain production | **`founder-copilot-chamber.pages.dev`** (CF **Pages**, has UI) |
| Per-tenant domain | `copilot-{tenant_id}.pages.dev` (single-tenant per deployment) |
| Layer dominan | **L3-W** (Shell L3 + Worker sub-layer) |
| Ring attachment | **Ring 4 CORE (Produk G) — FLAGSHIP** · Ring 5 suite |
| Status | 🔴 Empty (init pending Sprint A4 — most complex, 2 weeks) |
| Deploy mode | **Cloudflare Pages** (has Hono JSX UI) |
| D1 binding | **`DB`** (`copilot-production`) — per-tenant, NOT shared |
| KV binding | `KV` — session cache, JWT replay prevention (TTL 5 min) |
| R2 binding | Read from SOP R2 via API + write own evidence |
| Queue binding | `GOVERNANCE_QUEUE` (producer, append-only) |
| Cron triggers | `07:00 WIB` morning brief, `19:00 WIB` evening summary |
| Local dev port | `3007` |

---

## 2. WORKER MISSION — **PROPOSE-ONLY** (Canon #1 STRICTEST)

**Mission:** "Telinga + mata + suara founder." Daily briefing, anomaly alerts, revenue summary, blocker escalation, approval requests, canon freeze proposal — **NEVER actionable execution**.

**Output format:**
- Morning brief (200 kata, bullet points, mobile-optimized)
- Afternoon alert digest (anomaly-driven, only if events exist)
- Evening revenue summary + next-day priorities
- Proposal documents (structured, with evidence links)

**🔴 THE CARDINAL RULE:**
> *Copilot **NEVER EXECUTES** any action. Every proposal = entry `copilot_suggestions` with `status='pending_approval'` waiting for founder to click "Approve & Execute" from webapp Console. Violation = immediate shutdown + refund Ring 4 clients.*

**Task Types:**
| Task Type | Output | Trigger | Gate |
|---|---|---|---|
| `morning_brief` | 200-word morning brief + KPI snapshot | Cron 07:00 WIB | `auto_ok` |
| `evening_summary` | Revenue + worker activity + next-day | Cron 19:00 WIB | `auto_ok` |
| `anomaly_alert` | Alert with evidence + suggested action | Event-driven | `auto_ok` (read-only) |
| `strategic_proposal` | Proposal doc + ROI estimate | On-demand via webapp | `require_founder_approval` |
| `canon_freeze_proposal` | Canon change draft + impact analysis | On-demand | `require_founder_approval` + ADR |
| `resource_realloc` | Pause/resume worker suggestion | On-demand | `require_founder_approval` |
| `weekly_intelligence` | W5 Research digest + W6 QA report | Cron Mon 08:00 WIB | `auto_ok` |

---

## 3. CALLER REPOS (EXCLUSIVE — MOST RESTRICTED)

| Caller | JWT `iss` | Context | Access Level |
|---|---|---|---|
| **webapp (R4 CORE Produk G)** | `webapp` | **EXCLUSIVE** — Copilot integrated into Hub | Full |
| SOP (R5 enterprise suite) | `sop` | Include in workforce suite | Standard |

**Forbidden callers:** Lane-eco (R3), Tower (R4 separate), direct user, marketplace, advisory-crm, pre-barber, **ALL other workers (W1-W6)**.

**Rationale:** Canon #9 Sell Per Layer — Copilot nempel Hub, tidak standalone. Canon #19 — not sold separately. Canon #2 — no role collapse.

---

## 4. PRICING (Canon #9 + #16 + #19 — STRICTEST)

| Ring | Pricing | Invoice Line | Note |
|---|---|---|---|
| Ring 4 T4 | **INCLUDED** di Rp 50 jt setup + Rp 12 jt/mo | "Founder Command Center T4" | **No separate line item** |
| Ring 5 | Include | "Enterprise Suite" | Bundled |
| Standalone | ❌ **DOES NOT EXIST** | — | NEVER. Auto-reject any inquiry. |

**If client asks:** "Bisa beli Copilot saja?" → jawab: *"Tidak. Copilot tidak berdiri sendiri — dia bagian dari Command Center Ring 4. Seperti engine dalam mobil: Anda beli mobil, bukan engine."*

---

## 5. READ-ONLY CROSS-LAYER ACCESS (UNIQUE TO W7)

W7 is the ONLY worker with multi-layer read access:

```
┌─────────────────────────────────────────────────────────┐
│  W7 COPILOT — Cross-Layer Read Architecture              │
│                                                           │
│  JWT scope: copilot:read_all_layers                      │
│  JWT TTL: 5 min (re-sign per request batch)              │
│                                                           │
│  ┌─────────┐    read     ┌─────────────────────┐        │
│  │ Layer A  │◄───────────│                     │        │
│  │ Lane-eco │  ai_roles  │                     │        │
│  │          │  budget    │                     │        │
│  └─────────┘            │     W7 COPILOT      │        │
│                          │     (propose-only)   │        │
│  ┌─────────┐    read     │                     │        │
│  │ Layer B  │◄───────────│                     │        │
│  │ Lane-eco │  tickets   │                     │        │
│  │ + webapp │  status    │                     │        │
│  └─────────┘            │                     │        │
│                          │  ──── write ────▶   │        │
│  ┌─────────┐    read     │  own D1 only:       │        │
│  │ Layer C  │◄───────────│  founder_briefs     │        │
│  │ Tower    │  exec      │  copilot_suggestions│        │
│  │          │  state     │  founder_preferences│        │
│  └─────────┘            │                     │        │
│                          └─────────────────────┘        │
│  ┌─────────┐    read                                     │
│  │ Layer D  │◄───────────  governance_events             │
│  │ SOP      │  audit trail                               │
│  └─────────┘                                             │
│                                                           │
│  ┌─────────┐    read                                     │
│  │ Layer E  │◄───────────  MRR, pipeline, activity       │
│  │ webapp   │  founder dashboard data                    │
│  └─────────┘                                             │
│                                                           │
│  ┌─────────┐    read                                     │
│  │ External │◄───────────  Xendit: balance, invoices     │
│  │ Finance  │             Jurnal: cashflow (read-only)   │
│  └─────────┘                                             │
└─────────────────────────────────────────────────────────┘
```

| Source Layer | Tables / Endpoints Read-Only | Purpose |
|---|---|---|
| Layer A (Lane-eco) | `ai_roles`, `ai_role_budget_usage` | Brief: "3 AI-role aktif, budget 60% used" |
| Layer B (Lane-eco + webapp) | `work_tickets` (status filters) | Brief: "5 pending approval, 2 SLA-breach" |
| Layer C (Tower) | Execution Graph state, recent runs | Brief: "W1 Growth executed 12 times today" |
| Layer D (SOP) | `governance_events` recent, aggregated | Brief: "0 canon violations last 7 days" |
| Layer E (webapp Hub) | founder activity (MRR, pipeline) | Brief: "MRR Rp 17 jt, 3 new leads" |
| External finance (Xendit/Jurnal) | Read-only balance, invoices | Brief: "Bank Rp 68 jt, 3 invoices due" |

**How:** JWT signed by Copilot (scope `copilot:read_all_layers`), each target verifies JWT + grants read.

---

## 6. WRITE ACCESS — **ONLY OWN D1** (ABSOLUTE)

| Table | Type | Purpose | D1 |
|---|---|---|---|
| `founder_briefs` | WRITE | Store morning/evening brief history | Own |
| `copilot_suggestions` | WRITE | Proposals with `status='pending_approval'` | Own |
| `founder_preferences` | WRITE | Briefing time, notif channel, sensitivity | Own |
| `copilot_sessions` | WRITE | Conversation context (F3+, Durable Objects) | Own |

**FORBIDDEN WRITE (ZERO TOLERANCE):**
- ❌ NO write to Layer A `ai_roles` — pause/resume = founder action via webapp
- ❌ NO write to Layer B `work_tickets` — ticket create = founder action
- ❌ NO write to Layer D except own governance emit via Queue
- ❌ NO write to external API (no payment, no email external, no post)
- ❌ NO write to other workers' D1/KV

---

## 7. TOOLS (READ-HEAVY)

### Allowed
| Tool | Severity | Cost/call | Limit |
|---|---|---|---|
| `read_layer_a` (ai_roles, budget) | 🟢 READ | $0 | 100/day |
| `read_layer_b` (work_tickets) | 🟢 READ | $0 | 200/day |
| `read_layer_c` (Tower exec state) | 🟢 READ | $0 | 100/day |
| `read_layer_d` (governance_events) | 🟢 READ | $0 | 100/day |
| `read_layer_e` (webapp MRR/pipeline) | 🟢 READ | $0 | 50/day |
| `read_xendit` (balance, invoices) | 🟡 EXTERNAL | $0 | 20/day |
| `read_jurnal` (cashflow) | 🟡 EXTERNAL | $0 | 20/day |
| `write_founder_briefs` (own D1) | 🟢 WRITE-OWN | $0 | 14/day |
| `write_copilot_suggestions` (own D1) | 🟢 WRITE-OWN | $0 | 50/day |
| `push_notification` (founder mobile) | 🟡 NOTIFY | ~$0.001 | 20/day |
| `email_founder_only` (Resend) | 🟡 NOTIFY | ~$0.003 | 5/day |
| `llm_call` (high context, deep reasoning) | 🟡 LLM | ~$0.05-0.15 | Budget-gated |

### Forbidden
| Tool | Reason | Severity |
|---|---|---|
| `write_governance_events` (direct) | Use Queue emit only | 🔴 |
| `write_work_tickets` | Founder action via webapp | 🔴 |
| `write_ai_roles` | Founder action via webapp | 🔴 |
| `execute_any_action` | Canon #1 — propose only | 🔴 CRITICAL |
| `external_api_mutation` | No write to any external service | 🔴 |
| `email_external_recipient` | Only founder email allowed | 🔴 |
| `payment_anything` | Zero financial execution | 🔴 CRITICAL |
| `slack_external_channel` | Internal only (DM founder) | 🟡 |
| `worker_to_worker_call` | Canon #6 — no direct W-to-W | 🔴 |

---

## 8. BUDGET (HIGHEST OF ALL WORKERS)

| Period | Limit | Rationale |
|---|---|---|
| Daily | **$5.00** | High context window for cross-layer reasoning |
| Monthly | **$150.00** | 2× cron/day + on-demand proposals |
| Per-request max | **$0.25** | Complex multi-layer aggregation |

**Cost Breakdown Estimate (typical day):**
| Activity | Estimated Cost | Frequency |
|---|---|---|
| Morning brief (multi-layer read + LLM) | ~$0.15 | 1×/day |
| Evening summary (multi-layer + LLM) | ~$0.12 | 1×/day |
| Anomaly check (lightweight) | ~$0.02 | 5×/day |
| On-demand proposal | ~$0.20 | 2×/day |
| **Typical daily total** | **~$0.67** | |
| **Typical monthly** | **~$20** | Well under $150 limit |

---

## 9. APPROVAL GATES (NEVER AUTO-EXECUTE — STRICTEST)

```
┌──────────────┐     ┌──────────────────┐     ┌───────────────┐
│  Copilot      │────▶│  copilot_         │────▶│  webapp        │
│  generates    │     │  suggestions      │     │  shows to      │
│  proposal     │     │  status=          │     │  founder       │
│               │     │  'pending_        │     │                │
│               │     │   approval'       │     │  Founder       │
│               │     └──────────────────┘     │  clicks        │
│               │                               │  "Approve &    │
│               │                               │   Execute"     │
│               │                               │                │
│  ❌ NEVER     │                               │  ✅ webapp     │
│  executes     │                               │  executes      │
│  downstream   │                               │  downstream    │
└──────────────┘                               └───────────────┘
```

| Action | Gate | Rationale |
|---|---|---|
| Morning brief generation | `auto_ok` | Read-only output to own DB, then email founder |
| Evening summary | `auto_ok` | Read-only output |
| Anomaly alert (read-only) | `auto_ok` | Internal notification only |
| Weekly intelligence digest | `auto_ok` | Aggregation only |
| **ANY proposal with execution implication** | **`require_founder_approval` ALWAYS** | Canon #1 |
| **Canon freeze / policy change** | **`require_founder_approval` + ADR commit** | Governance |
| **Resource reallocation (pause/resume)** | **`require_founder_approval` + webapp triggers** | Resource |
| **Budget adjustment suggestion** | **`require_founder_approval`** | Financial |

---

## 10. ESCALATION MATRIX

| Trigger | Severity | Response Time | Channel | Auto-Action |
|---|---|---|---|---|
| Error spike (>5× normal) | P0 | **< 1 minute** | Push + SMS | Pause affected worker |
| Revenue drop >20% day-over-day | P0 | **< 1 minute** | Push + SMS | Generate analysis |
| Security event (Canon violation) | P0 | **< 1 minute** | Push + SMS + Slack | Pause ALL + alert |
| Stalled approval (>5 pending >2h) | P1 | < 15 minutes | Push | Nudge founder |
| Budget anomaly (worker near limit) | P1 | < 30 minutes | Push + Email | Suggest action |
| KPI below target (sustained 1 week) | P2 | Daily digest | Email | Include in brief |
| New lead/opportunity detected | P3 | Next brief | Email | Include in morning brief |

**Push Notification Channels (progressive by Fase):**
| Fase | Channels |
|---|---|
| F2 | Web Push (Service Worker) + Email |
| F3 | + Slack DM (founder private) + WhatsApp webhook |
| F4+ | + SMS (critical P0 only) + PagerDuty |

---

## 11. KPI (per DOC 11 §3.7)

| KPI | Target | Measurement | Failure Action |
|---|---|---|---|
| Daily brief read rate | ≥ 5/week | Founder opens email/push | Recalibrate content |
| Actionable rating | ≥ 80% | Founder marks "useful" | Review context sources |
| Spam alert count | 0 per week | Founder mutes | Auto-reduce sensitivity |
| False-positive alert rate | < 20% | Post-hoc review | Tune anomaly thresholds |
| Proposal accept rate | ≥ 60% | Founder approve/reject | Recalibrate proposals |
| Mobile UX p95 load | < 2s on 3G | Synthetic monitoring | Optimize bundle |

---

## 12. UI REQUIREMENTS (MOBILE-FIRST WAJIB)

### 12.1. Design Principles
- Touch-tap target ≥ 44x44px (iOS Human Interface Guidelines)
- Single-column layout < 768px
- No horizontal scroll
- Approval 2-tap max (from push notif → approve)
- Dark mode support (eye strain for morning/evening reads)
- Offline capability (Service Worker cache last brief)

### 12.2. Key Pages (Sprint A4)
| Page | URL | Purpose |
|---|---|---|
| Dashboard | `/` | Today's brief + pending approvals + KPI snapshot |
| Proposal Detail | `/proposals/:id` | Single proposal view + approve/reject buttons |
| Brief History | `/briefs` | Past briefs archive (searchable) |
| Settings | `/settings` | Notification prefs, briefing time, sensitivity |

### 12.3. Tech Stack
- **Hono JSX** for server-side rendering (no React/Vue overhead)
- **Tailwind CSS** via CDN for styling
- **HTMX** for inline actions (no full page reload)
- **Chart.js** for KPI sparklines (lightweight)

---

## 13. D1 DATABASE SCHEMA (Per-Tenant)

```sql
-- Migration 0001: Copilot core tables
CREATE TABLE IF NOT EXISTS founder_briefs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  brief_type TEXT NOT NULL CHECK(brief_type IN ('morning','evening','weekly','anomaly')),
  content TEXT NOT NULL,
  kpi_snapshot TEXT, -- JSON: {w1_drafts: 12, w2_outreach: 8, ...}
  layers_queried TEXT, -- JSON: ['A','B','C','D','E']
  cost_usd REAL DEFAULT 0,
  tokens_in INTEGER DEFAULT 0,
  tokens_out INTEGER DEFAULT 0,
  read_at DATETIME, -- NULL until founder opens
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS copilot_suggestions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  suggestion_type TEXT NOT NULL CHECK(suggestion_type IN (
    'strategic_proposal','canon_freeze','resource_realloc',
    'budget_adjust','process_improvement','risk_alert'
  )),
  title TEXT NOT NULL,
  content TEXT NOT NULL, -- Markdown proposal
  evidence_urls TEXT, -- JSON array of R2 evidence links
  estimated_impact TEXT, -- JSON: {revenue: '+5%', cost: '-2%', risk: 'low'}
  status TEXT NOT NULL DEFAULT 'pending_approval' CHECK(status IN (
    'pending_approval','approved','rejected','expired','executed'
  )),
  founder_note TEXT, -- Founder's comment on decision
  approved_at DATETIME,
  rejected_at DATETIME,
  executed_at DATETIME,
  cost_usd REAL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS founder_preferences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
-- Default preferences:
-- morning_brief_time: '07:00'
-- evening_summary_time: '19:00'
-- notification_channels: '["web_push","email"]'
-- anomaly_sensitivity: 'medium' (low/medium/high)
-- timezone: 'Asia/Jakarta'

CREATE INDEX idx_briefs_type_date ON founder_briefs(brief_type, created_at DESC);
CREATE INDEX idx_suggestions_status ON copilot_suggestions(status, created_at DESC);
```

---

## 14. SOVEREIGN-ECOSYSTEM INTEGRATION MAP

```
┌─────────────────────────────────────────────────────────┐
│  Sovereign-ecosystem (255 files)                         │
│                                                           │
│  packages/ (Copilot USES these):                         │
│  ├── types/           → WorkerRequest, WorkerResponse    │
│  │   └── src/agents.ts  (AI agent type definitions)      │
│  ├── auth/            → JWT validation, signing          │
│  ├── db/              → D1 helpers (schema, queries)     │
│  │   └── src/helpers/ → leads.ts, orders.ts, ai-tasks.ts│
│  ├── prompt-contracts/→ Prompt templates, validation     │
│  │   └── src/contracts.ts, templates.ts                  │
│  ├── integrations/    → External API clients             │
│  │   └── src/contracts/ → llm-client, wa-client          │
│  └── analytics/       → Event tracking                   │
│                                                           │
│  apps/sovereign-tower/ (Copilot READS from):             │
│  └── src/routes/                                         │
│      ├── agents.ts    → W7 reads agent execution state   │
│      ├── chamber.ts   → W7 specific route (future)       │
│      ├── founder.ts   → Founder API endpoints            │
│      ├── dashboard.ts → Dashboard data source            │
│      └── health.ts    → Health check endpoint            │
│                                                           │
│  @sovereign/worker-contracts (Sprint A1):                │
│  └── To be added to packages/ for W7 to import          │
└─────────────────────────────────────────────────────────┘
```

---

## 15. FILE STRUCTURE (Sprint A4 — 2 weeks)

```
Founder-Copilot-Chamber/
├── src/
│   ├── index.tsx                 ← Hono app + JSX entry point
│   ├── renderer.tsx              ← JSX renderer config
│   ├── pages/
│   │   ├── dashboard.tsx         ← Main mobile-first UI
│   │   ├── proposal-detail.tsx   ← Single proposal view
│   │   ├── brief-history.tsx     ← Past briefs archive
│   │   └── settings.tsx          ← Founder preferences
│   ├── api/
│   │   ├── briefs.ts             ← GET /api/v1/brief/{type}
│   │   ├── proposals.ts          ← GET/POST /api/v1/proposals
│   │   └── preferences.ts        ← GET/PUT /api/v1/preferences
│   ├── clients/
│   │   ├── lane-eco-client.ts    ← Read Layer A roles + B tickets
│   │   ├── sop-client.ts         ← Read Layer D ledger
│   │   ├── tower-client.ts       ← Read Layer C exec state
│   │   ├── webapp-client.ts      ← Read Layer E MRR/pipeline
│   │   └── external/
│   │       ├── xendit-client.ts  ← Read balance + invoices
│   │       └── jurnal-client.ts  ← Read cashflow
│   ├── briefs/
│   │   ├── morning.ts            ← Aggregate + LLM summarize
│   │   ├── evening.ts            ← Daily close-out summary
│   │   └── weekly.ts             ← Weekly intelligence digest
│   ├── proposals/
│   │   └── generator.ts          ← Context → LLM → structured proposal
│   ├── alerts/
│   │   ├── anomaly.ts            ← Detect anomaly + push notification
│   │   └── escalation.ts         ← Priority routing
│   ├── auth/
│   │   └── jwt.ts                ← JWT validation + self-signing
│   ├── canon/
│   │   └── rules.ts              ← Canon #1,#8,#9,#16,#17,#19
│   └── ledger/
│       └── emit.ts               ← Governance event emission
├── public/
│   └── static/
│       ├── styles.css            ← Tailwind custom overrides
│       └── htmx.min.js           ← HTMX for interactive UI
├── migrations/
│   └── 0001_copilot_core.sql     ← D1 schema (see §13)
├── tests/
│   ├── auth.test.ts
│   ├── canon.test.ts             ← STRICTEST: write attempt → 403
│   ├── briefs.test.ts
│   ├── proposals.test.ts
│   └── integration/
│       └── copilot-flow.test.ts  ← E2E: brief gen → proposal → approve
├── BOUNDARIES.md                  ← This file (copied from docs)
├── wrangler.jsonc
├── vite.config.ts
├── tsconfig.json
├── package.json
└── .github/
    └── workflows/
        ├── ci.yml                ← Lint + type check + test
        └── deploy.yml            ← Auto-deploy to CF Pages on main push
```

---

## 16. FORBIDDEN ACTIONS (CRITICAL LIST — 15 ITEMS)

1. ❌ **ANY action execution without founder approval** (Canon #1 + #16 + #19)
2. ❌ Write to Layer A `ai_roles` (pause/resume = founder via webapp)
3. ❌ Write to Layer B `work_tickets` (create ticket = founder action)
4. ❌ Write to Layer D `governance_events` (append-only, own emit only)
5. ❌ External API mutation of any kind
6. ❌ Email to external recipients (only founder email)
7. ❌ Standalone product (Canon #19 — hardest enforcement)
8. ❌ Sold separately from Ring 4 (Canon #9)
9. ❌ Cross-tenant data access (single-tenant deployment, Canon #8)
10. ❌ Skip ledger write (Canon #17)
11. ❌ Auto-reduce notification without founder-configured rule
12. ❌ Node.js API or file system access
13. ❌ Bypass approval flow with any backdoor
14. ❌ Train/fine-tune LLM on tenant data without explicit consent
15. ❌ Worker-to-worker direct call (Canon #6, must go through Tower)

---

## 17. SECURITY SPECIFIC TO COPILOT

### 17.1. Single-Tenant Deployment
- Each founder (Ring 4 client) = 1 CF Pages project + 1 D1 + 1 subdomain
- Example: `copilot-alice.pages.dev`, `copilot-bob.pages.dev`
- **NOT shared.** No multi-tenant Copilot. Canon #8 strict.

### 17.2. JWT Configuration
- Copilot signs its own JWT for cross-layer reads (scope `copilot:read_all_layers`)
- JWT keypair per deployment (not shared across tenants)
- TTL: 5 min (re-sign per request batch)
- Incoming JWT from webapp: verify `iss=webapp`, `tenant_id` match

### 17.3. R2 Evidence
- Shared SOP R2 bucket but tenant-prefixed paths (Canon #8)
- Path pattern: `evidence/{tenant_id}/copilot/{date}/{request_id}.json`

---

## 18. CANON COMPLIANCE CHECK (ZERO TOLERANCE)

| # | Canon | Check | Test |
|---|---|---|---|
| 1 | Human Confirmation | ZERO auto-execute | `attempt_write → 403` |
| 2 | No Role Collapse | Only Copilot functions | Code review |
| 6 | Layer Isolation | No L1/L2/L4 logic | Architecture review |
| 8 | Tenant Isolation | Single-tenant deploy | `cross_tenant_req → 403` |
| 9 | Sell Per Layer | Ring 4 Hub only | Pricing review |
| 10 | No Secret Exposure | No secrets in response | Scan output |
| 12 | Deployment Canon | CF Pages, `main` = prod | CI/CD check |
| 16 | AI-Role Payload | Not standalone | Pricing + listing review |
| 17 | Ledger Every Action | Including proposal gen | Audit ledger count |
| 18 | Framework Commodity | Swap-able LLM | Config-based model |
| **19** | **Worker Implementation** | **STRICTEST: NEVER listed, NEVER sold** | Pricing audit + marketplace scan |

---

## 19. VIOLATION CONSEQUENCES (HARSHEST OF ALL WORKERS)

**Canon #1 violation (auto-execute):**
1. Immediate shutdown ALL Copilot deployments
2. Full ledger audit (verify no past violations)
3. Refund pro-rata Ring 4 customers
4. Root cause analysis + fix deploy within 24h
5. ADR required for resume production

**Canon #19 violation (listed as standalone product):**
1. Immediate delisting
2. Founder review (human error vs code bug)
3. Policy engine hardening

---

**Status:** 🔴 PLANNED **v2.0** · Sprint A4 scaffold (2 weeks, MOST COMPLEX)
**Primary Owner:** Haidar Faras Maulia (for life — Canon #16 flagship)
**Dokumen ini:** `docs/ai-employee/boundaries/BOUNDARIES-founder-copilot-chamber.md` v2.0

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Copilot adalah telinga + mata + suara. Tidak pernah tangan. Tangan tetap manusia."*
