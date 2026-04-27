# 🏗️ DOC 12 — AI WORKFORCE TECHNICAL ARCHITECTURE (5-Layer Runtime)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama:** Haidar Faras Maulia
**Versi Dokumen:** 1.0 · 23 April 2026
**Dokumen induk:** DOC 11 §4 (5-Layer Runtime — Production Spec) · DOC 04 v2.0 (Implementation & Tech)
**Menggantikan:** Tidak ada — dokumen teknis baru
**Audiens:** Product Engineer, Senior PE/Tech Lead, AI Developer (Genspark), compliance reviewer.

> *Spesifikasi teknis lengkap untuk mengimplementasikan **Sovereign Workforce OS Runtime** — sistem operasi yang mempekerjakan, membatasi, mengaudit, dan mengevaluasi AI workers di edge Cloudflare.*

---

## 📑 DAFTAR ISI

1. Abstraksi — Kenapa 5-Layer, Bukan 1 Super-Agent
2. Topology Diagram (Edge-First)
3. Layer A — Role Registry (Spesifikasi Lengkap)
4. Layer B — Work Queue (Spesifikasi Lengkap)
5. Layer C — Execution Graph (Spesifikasi Lengkap)
6. Layer D — Governance Ledger (WORM + Policy Engine)
7. Layer E — Founder Console (Mobile-First UI)
8. Inter-Layer Communication (Cloudflare Queues, SSE, Durable Objects)
9. Security Model (JWT, Tenant Isolation, Hash Chain)
10. Observability Stack (Metrics, Traces, Alerts)
11. Framework Integration (LangGraph, OpenAI SDK, smolagents)
12. Deployment Pipeline per Layer
13. Data Retention & Compliance Matrix
14. Performance SLO per Layer
15. Migration Plan (Current v6 → Full 5-Layer)
16. Test Strategy per Layer
17. API Contract Canonical (OpenAPI 3.1 sketches)
18. Canon Compliance Checklist

---

## 1. ABSTRAKSI — KENAPA 5-LAYER, BUKAN 1 SUPER-AGENT

### 1.1. Tesis Teknis

Sovereign Workforce OS **menolak** paradigma "1 super-agent yang bisa semua hal". Alasan teknis:

| Aspek | 1 Super-Agent | 5-Layer Runtime (Sovereign) |
|---|---|---|
| Auditability | Hilang (black box) | ✅ Ledger per action |
| Boundary enforcement | Tergantung prompt | ✅ Policy engine di Layer C pre-execution |
| Budget control | Post-hoc (tahu kalau sudah overshoot) | ✅ Hard limit di Layer A, pre-check di Layer C |
| Multi-tenancy | Sulit (shared state) | ✅ Tenant isolation di semua layer |
| Human-in-the-loop | Opsional | ✅ WAJIB (Canon #12 + #17) |
| Framework lock-in | Tergantung 1 framework | ✅ Swap-able (Canon #18) |
| Role specialization | Generik | ✅ 7 role terdefinisi dengan JD (DOC 11 §3) |
| Compliance ready | Tidak | ✅ SOC2-track, WORM ledger |

### 1.2. Filosofi Arsitektur

> **"Agen tidak pintar, sistem yang pintar."**
>
> LLM tetap komoditas yang bisa di-swap. Moat kami = struktur di sekitarnya yang mengunci agen dalam koridor terdefinisi.

### 1.3. Constraint Runtime (Non-Negotiable)

1. **Edge-only** — Cloudflare Workers, tidak ada Node runtime server.
2. **Stateless workers** — semua state di D1/KV/R2, tidak di memori Worker.
3. **Per-tenant isolation** — `tenant_id` mandatory di setiap query.
4. **Ledger-first** — setiap agent action **sebelum** commit, validate-able, **sesudah** commit, immutable.
5. **Human-gate default-on** — semua action yang mengubah external state butuh approval, kecuali explicit opt-out.

---

## 2. TOPOLOGY DIAGRAM (EDGE-FIRST)

```
                            ┌─────────────────────────────────────┐
                            │     FOUNDER / HUMAN (Layer 1)       │
                            │   (Intent, Approval, Canon Owner)   │
                            └────────────────┬────────────────────┘
                                             │
                                             ▼ (mobile/web)
    ┌────────────────────────────────────────────────────────────────┐
    │                    LAYER E — FOUNDER CONSOLE                    │
    │  Repo: webapp (Hono + JSX + Tailwind, mobile-first)             │
    │  Endpoints: /api/v1/console/*                                   │
    │  Auth: JWT (Fase 2+)                                            │
    └────┬──────────────────┬──────────────────┬────────────────────┘
         │                  │                  │
         │ read             │ mutate           │ notify
         ▼                  ▼                  ▲
    ┌────────────┐    ┌────────────┐     ┌─────────────┐
    │  KV Cache  │    │  D1 Write  │     │ SSE / Push   │
    │ (hot view) │    │            │     │ Notification │
    └─────┬──────┘    └──────┬─────┘     └──────┬──────┘
          │                  │                  │
          └──────────────────┼──────────────────┘
                             ▼
    ┌────────────────────────────────────────────────────────────────┐
    │              LAYER B — WORK QUEUE (Ticket System)               │
    │  Repo: Lane-eco-budget-control-system + webapp                  │
    │  Tables: work_tickets · KV cache: active_tickets:<tenant_id>   │
    └────┬──────────────────────────────┬─────────────────────────────┘
         │ pull                         │ resolve
         ▼                              ▼
    ┌────────────────────┐      ┌────────────────────────────────┐
    │   LAYER C —         │      │   LAYER A — ROLE REGISTRY      │
    │   EXECUTION GRAPH   │◄─────┤   Repo: Lane-eco...            │
    │   Repo: Sovereign-  │      │   Tables: ai_roles             │
    │         ecosystem   │      │   Defines: mission, tools,     │
    │   + LangGraph (F3+) │      │   budget, approval, escalation │
    │   + Durable Objects │      │                                │
    │   (stateful orch)   │      └────────────────────────────────┘
    └────┬────────────────┘
         │ every action
         ▼
    ┌────────────────────────────────────────────────────────────────┐
    │         LAYER D — GOVERNANCE LEDGER (WORM, IMMUTABLE)           │
    │  Repo: Sovereign-os-platform                                    │
    │  Tables: governance_events (append-only, trigger-protected)     │
    │  Backup: D1 → R2 daily                                          │
    │  Hash chain: SHA256 input/output, JWT signature on approval    │
    └────┬───────────────────────────────────────────────────────────┘
         │ read-only export
         ▼
    ┌────────────────────┐    ┌────────────────────────────────────┐
    │  Compliance Export │    │  External LLM APIs (Bring-Your-Own) │
    │  (DDQ, SOC2 audit) │    │  OpenAI / Anthropic / Gemini / ...  │
    └────────────────────┘    └────────────────────────────────────┘


   ═══════════════════════════════════════════════════════════════
   Cloudflare Edge (Workers · Pages · D1 · KV · R2 · Durable Obj · Queues)
   ═══════════════════════════════════════════════════════════════
```

---

## 3. LAYER A — ROLE REGISTRY (SPESIFIKASI LENGKAP)

### 3.1. Tujuan

Daftar "karyawan AI" dengan kontrak implisit (mission, tools, budget, approval, escalation). **Source of truth** untuk "AI ini boleh apa".

### 3.2. Repo Owner

**Lane-eco-budget-control-system** (Layer 2 Operational Control).

Alasan: Role Registry secara natural tinggal di Layer 2 karena butuh governance operasional (budget, lane assignment).

### 3.3. Schema D1 Lengkap

```sql
-- ai_roles: core table
CREATE TABLE IF NOT EXISTS ai_roles (
  id TEXT PRIMARY KEY,                          -- 'ai-growth-op-v1'
  tenant_id TEXT NOT NULL,
  role_name TEXT NOT NULL,
  role_version TEXT NOT NULL DEFAULT 'v1',      -- semver for role config
  mission TEXT NOT NULL,
  ring_primary INTEGER CHECK (ring_primary BETWEEN 1 AND 7),
  ring_secondary INTEGER CHECK (ring_secondary BETWEEN 1 AND 7),
  tools_allowed TEXT NOT NULL,                  -- JSON array
  tools_forbidden TEXT NOT NULL,                -- JSON array
  budget_daily_usd REAL NOT NULL,
  budget_monthly_usd REAL NOT NULL,
  approval_gate_rule TEXT NOT NULL,             -- JSON
  escalation_rule TEXT NOT NULL,                -- JSON
  kpi_target TEXT NOT NULL,                     -- JSON
  status TEXT NOT NULL DEFAULT 'active',        -- 'active' | 'paused' | 'retired'
  pause_reason TEXT,
  paused_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES tenants(id)
);

CREATE INDEX IF NOT EXISTS idx_ai_roles_tenant_status ON ai_roles(tenant_id, status);
CREATE INDEX IF NOT EXISTS idx_ai_roles_version ON ai_roles(id, role_version);

-- ai_role_budget_usage: daily/monthly counter (reset cron)
CREATE TABLE IF NOT EXISTS ai_role_budget_usage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role_id TEXT NOT NULL,
  tenant_id TEXT NOT NULL,
  usage_date DATE NOT NULL,                     -- YYYY-MM-DD
  tokens_in INTEGER NOT NULL DEFAULT 0,
  tokens_out INTEGER NOT NULL DEFAULT 0,
  cost_usd REAL NOT NULL DEFAULT 0,
  tool_calls INTEGER NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES ai_roles(id),
  FOREIGN KEY (tenant_id) REFERENCES tenants(id),
  UNIQUE(role_id, usage_date)
);

CREATE INDEX IF NOT EXISTS idx_budget_usage_role_date ON ai_role_budget_usage(role_id, usage_date DESC);

-- ai_role_history: audit trail perubahan role config
CREATE TABLE IF NOT EXISTS ai_role_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role_id TEXT NOT NULL,
  change_type TEXT NOT NULL,                    -- 'create' | 'update' | 'pause' | 'resume' | 'retire'
  previous_config TEXT,                         -- JSON snapshot
  new_config TEXT,                              -- JSON snapshot
  changed_by TEXT NOT NULL,                     -- user_id atau 'system'
  reason TEXT,
  governance_event_id INTEGER,                  -- FK ke governance_events
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES ai_roles(id)
);
```

### 3.4. API Contract (Hono Routes)

```typescript
// Lane-eco-budget-control-system/src/routes/roles.ts
import { Hono } from 'hono';
import { jwt } from 'hono/jwt';

const roles = new Hono<{ Bindings: Env }>();

// Middleware JWT (Fase 2+)
roles.use('/*', jwt({ secret: c.env.JWT_SECRET }));

// GET /api/v1/roles — list all roles for tenant
roles.get('/', async (c) => {
  const tenantId = c.get('jwtPayload').tenant_id;
  const status = c.req.query('status') || 'active';
  const rows = await c.env.DB.prepare(
    'SELECT * FROM ai_roles WHERE tenant_id = ? AND status = ? ORDER BY role_name'
  ).bind(tenantId, status).all();
  return c.json({ roles: rows.results });
});

// GET /api/v1/roles/:id
roles.get('/:id', async (c) => {
  const tenantId = c.get('jwtPayload').tenant_id;
  const id = c.req.param('id');
  const row = await c.env.DB.prepare(
    'SELECT * FROM ai_roles WHERE id = ? AND tenant_id = ?'
  ).bind(id, tenantId).first();
  if (!row) return c.json({ error: 'Not found' }, 404);
  return c.json({ role: row });
});

// POST /api/v1/roles — founder-only
roles.post('/', async (c) => {
  const tenantId = c.get('jwtPayload').tenant_id;
  const userRole = c.get('jwtPayload').role;
  if (userRole !== 'founder') return c.json({ error: 'Forbidden' }, 403);

  const body = await c.req.json();
  // Validate JSON schema (budget_daily_usd > 0, tools_allowed array, etc.)
  const validated = validateRoleSchema(body);
  if (!validated.ok) return c.json({ error: validated.error }, 400);

  await c.env.DB.prepare(
    `INSERT INTO ai_roles (id, tenant_id, role_name, mission, ring_primary, ring_secondary,
     tools_allowed, tools_forbidden, budget_daily_usd, budget_monthly_usd,
     approval_gate_rule, escalation_rule, kpi_target)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    body.id, tenantId, body.role_name, body.mission,
    body.ring_primary, body.ring_secondary,
    JSON.stringify(body.tools_allowed), JSON.stringify(body.tools_forbidden),
    body.budget_daily_usd, body.budget_monthly_usd,
    JSON.stringify(body.approval_gate_rule), JSON.stringify(body.escalation_rule),
    JSON.stringify(body.kpi_target)
  ).run();

  // Log to governance ledger (via Cloudflare Queues to L1)
  await c.env.GOVERNANCE_QUEUE.send({
    event_type: 'role_mutation',
    actor: `human:${c.get('jwtPayload').user_id}`,
    payload: { action: 'create', role_id: body.id, config: body },
  });

  return c.json({ created: body.id }, 201);
});

// PATCH /api/v1/roles/:id
roles.patch('/:id', async (c) => { /* similar, with history log */ });

// POST /api/v1/roles/:id/pause
roles.post('/:id/pause', async (c) => {
  const tenantId = c.get('jwtPayload').tenant_id;
  const id = c.req.param('id');
  const { reason } = await c.req.json();

  await c.env.DB.prepare(
    `UPDATE ai_roles SET status = 'paused', pause_reason = ?, paused_at = CURRENT_TIMESTAMP
     WHERE id = ? AND tenant_id = ?`
  ).bind(reason, id, tenantId).run();

  await c.env.GOVERNANCE_QUEUE.send({
    event_type: 'role_mutation',
    actor: `human:${c.get('jwtPayload').user_id}`,
    payload: { action: 'pause', role_id: id, reason },
  });

  // Broadcast pause ke Layer C via Queue
  await c.env.EXECUTION_QUEUE.send({ type: 'role_paused', role_id: id });

  return c.json({ paused: id });
});

export default roles;
```

### 3.5. Budget Usage Tracker (Cron Worker)

```typescript
// Lane-eco-budget-control-system/src/cron/reset-daily-budget.ts
export default {
  async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    // Runs at 00:00 UTC daily
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // Aggregate yesterday's usage → governance_events summary
    const usages = await env.DB.prepare(
      `SELECT role_id, tenant_id, tokens_in, tokens_out, cost_usd, tool_calls
       FROM ai_role_budget_usage WHERE usage_date = ?`
    ).bind(yesterday).all();

    for (const usage of usages.results) {
      await env.GOVERNANCE_QUEUE.send({
        event_type: 'daily_budget_summary',
        actor: 'system:budget-tracker',
        payload: usage,
      });
    }

    // Today row is auto-created on first increment
  },
};
```

### 3.6. Seed Data (7 AI-Role per new tenant)

Saat tenant baru di-provision (T3+ aktivasi), seed 7 baseline role:

```typescript
// migrations/seed-ai-roles.sql (partial — 1 role example)
INSERT INTO ai_roles (id, tenant_id, role_name, mission, ring_primary, ring_secondary,
  tools_allowed, tools_forbidden, budget_daily_usd, budget_monthly_usd,
  approval_gate_rule, escalation_rule, kpi_target)
VALUES (
  'ai-growth-op-v1-' || :tenant_id,
  :tenant_id,
  'AI Growth Operator',
  'Menghasilkan 24/7 aset GTM: draft konten, repurposing, SEO, email nurture, landing copy, KPI summary.',
  3, 4,
  '["web_search","llm_call","image_prompt_gen","seo_check"]',
  '["social_post_direct","paid_ads_spend","db_write_production"]',
  3.0, 90.0,
  '{"publish_action":"require_human","draft_action":"auto_ok"}',
  '{"on":"brand_voice_violation_x3","action":"pause_notify_founder"}',
  '{"draft_per_week":20,"accept_rate":0.7,"canon_violation":0}'
);
-- Ulangi untuk 6 role lainnya (SDR, Support, Finance, Research, QA, Copilot)
```

---

## 4. LAYER B — WORK QUEUE (SPESIFIKASI LENGKAP)

### 4.1. Tujuan

Ticket system yang menerima semua pekerjaan (dari founder manual, trigger schedule, webhook inbound) dan routing ke AI-role yang sesuai.

### 4.2. Repo Owner

**Lane-eco-budget-control-system** (primary) + **webapp** (Founder Console UI).

### 4.3. Schema D1 Lengkap

```sql
CREATE TABLE IF NOT EXISTS work_tickets (
  id TEXT PRIMARY KEY,                          -- UUID
  tenant_id TEXT NOT NULL,
  source TEXT NOT NULL,                         -- 'founder_manual' | 'trigger_schedule' | 'webhook_inbound' | 'api_external'
  source_ref TEXT,                              -- reference ID from source (webhook ID, cron name, etc.)
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  owner_agent TEXT,                             -- ai_roles.id atau 'human:<user_id>' atau NULL (unassigned)
  priority TEXT NOT NULL DEFAULT 'normal',      -- 'critical' | 'high' | 'normal' | 'low'
  sla_hours INTEGER,
  required_evidence TEXT,                       -- JSON array
  approval_required INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'open',
  -- Statuses: 'open' | 'in_progress' | 'awaiting_approval' | 'done' | 'failed' | 'escalated' | 'cancelled'
  result_payload TEXT,                          -- JSON (final output or error)
  result_evidence_url TEXT,                     -- R2 URL to raw output
  cost_incurred_usd REAL DEFAULT 0,
  retry_count INTEGER DEFAULT 0,
  max_retries INTEGER DEFAULT 2,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  assigned_at DATETIME,
  started_at DATETIME,
  completed_at DATETIME,
  approved_at DATETIME,
  approved_by TEXT,
  FOREIGN KEY (tenant_id) REFERENCES tenants(id)
);

CREATE INDEX IF NOT EXISTS idx_wq_owner_status ON work_tickets(owner_agent, status);
CREATE INDEX IF NOT EXISTS idx_wq_tenant_status ON work_tickets(tenant_id, status, priority);
CREATE INDEX IF NOT EXISTS idx_wq_awaiting_approval ON work_tickets(tenant_id, status) WHERE status = 'awaiting_approval';

-- Sub-tasks (Execution Graph breakdown, populated by Layer C)
CREATE TABLE IF NOT EXISTS work_ticket_steps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id TEXT NOT NULL,
  step_no INTEGER NOT NULL,
  step_type TEXT NOT NULL,                      -- 'llm_call' | 'tool_call' | 'handoff' | 'approval_gate'
  step_payload TEXT NOT NULL,                   -- JSON
  step_result TEXT,
  step_status TEXT NOT NULL DEFAULT 'pending',  -- 'pending' | 'running' | 'done' | 'failed'
  started_at DATETIME,
  completed_at DATETIME,
  FOREIGN KEY (ticket_id) REFERENCES work_tickets(id)
);

CREATE INDEX IF NOT EXISTS idx_wq_steps_ticket ON work_ticket_steps(ticket_id, step_no);
```

### 4.4. KV Cache Pattern

```typescript
// Cache active tickets per tenant (fast render for Layer E)
const CACHE_TTL = 60; // seconds

async function getActiveTickets(env: Env, tenantId: string) {
  const cacheKey = `active_tickets:${tenantId}`;
  const cached = await env.KV.get(cacheKey, 'json');
  if (cached) return cached;

  const rows = await env.DB.prepare(
    `SELECT id, title, owner_agent, priority, status, sla_hours, created_at
     FROM work_tickets
     WHERE tenant_id = ? AND status IN ('open','in_progress','awaiting_approval')
     ORDER BY priority DESC, created_at ASC LIMIT 100`
  ).bind(tenantId).all();

  await env.KV.put(cacheKey, JSON.stringify(rows.results), { expirationTtl: CACHE_TTL });
  return rows.results;
}

// Invalidate on any mutation
async function invalidateTenantCache(env: Env, tenantId: string) {
  await env.KV.delete(`active_tickets:${tenantId}`);
}
```

### 4.5. Ticket Assignment Logic

```typescript
// Hybrid: rule-based (default) + LLM classifier (Fase 3+)
async function assignTicket(env: Env, ticket: WorkTicket): Promise<string | null> {
  // Rule 1: explicit owner specified
  if (ticket.owner_agent) return ticket.owner_agent;

  // Rule 2: source-based routing
  const sourceRouting: Record<string, string> = {
    'trigger:daily_digest': 'ai-research-op-v1',
    'trigger:morning_brief': 'ai-copilot-v1',
    'webhook:customer_email': 'ai-support-op-v1',
    'webhook:linkedin_reply': 'ai-sdr-op-v1',
    'trigger:release_notes': 'ai-qa-op-v1',
    'trigger:invoice_prep': 'ai-finance-op-v1',
  };

  for (const [pattern, roleId] of Object.entries(sourceRouting)) {
    if (ticket.source === pattern) {
      return `${roleId}-${ticket.tenant_id}`;
    }
  }

  // Rule 3: keyword-based (fallback)
  const desc = ticket.description.toLowerCase();
  if (desc.includes('content') || desc.includes('blog')) return `ai-growth-op-v1-${ticket.tenant_id}`;
  if (desc.includes('prospect') || desc.includes('outreach')) return `ai-sdr-op-v1-${ticket.tenant_id}`;
  if (desc.includes('invoice') || desc.includes('payment')) return `ai-finance-op-v1-${ticket.tenant_id}`;

  // Rule 4: unassigned → founder manual review
  return null;
}
```

### 4.6. SLA & Timeout Handling

```typescript
// Cron: every 15 minutes, check SLA breaches
async function checkSLABreaches(env: Env) {
  const breached = await env.DB.prepare(
    `SELECT id, tenant_id, owner_agent, sla_hours, started_at
     FROM work_tickets
     WHERE status IN ('in_progress','awaiting_approval')
       AND started_at IS NOT NULL
       AND sla_hours IS NOT NULL
       AND datetime(started_at, '+' || sla_hours || ' hours') < datetime('now')`
  ).all();

  for (const ticket of breached.results) {
    // Escalate to founder
    await env.GOVERNANCE_QUEUE.send({
      event_type: 'escalation',
      actor: 'system:sla-monitor',
      payload: {
        ticket_id: ticket.id,
        reason: 'sla_breach',
        sla_hours: ticket.sla_hours,
      },
    });
    await env.DB.prepare(
      `UPDATE work_tickets SET status = 'escalated' WHERE id = ?`
    ).bind(ticket.id).run();
  }
}
```

---

## 5. LAYER C — EXECUTION GRAPH (SPESIFIKASI LENGKAP)

### 5.1. Tujuan

Runtime yang **sebenarnya mengeksekusi** AI-role untuk ticket: LLM call, tool use, handoff, approval gate, retry.

### 5.2. Repo Owner

**Sovereign-ecosystem** (Tower, L3) — karena butuh orchestration runtime + Durable Object state.

### 5.3. Fase Adopsi Framework

| Fase | Framework | Runtime | Rasional |
|---|---|---|---|
| **F0–F2** (Apr–Sep 2026) | Plain Hono + direct LLM call | Workers native | MVP, skeleton dulu |
| **F3** (Okt 2026–Jan 2027) | **LangGraph backbone** + **OpenAI Agents SDK pattern** | Workers + Durable Objects + R2 checkpoint | Production-grade HITL |
| **F4+** (Feb 2027+) | + CrewAI optional untuk customer-facing flows | + Cloudflare Containers (jika butuh Python runtime) | Enterprise customization |

### 5.4. Pseudocode Runtime (Fase 0–2 MVP)

```typescript
// Sovereign-ecosystem/src/executor.ts
export class TicketExecutor {
  constructor(private env: Env) {}

  async execute(ticketId: string): Promise<ExecutionResult> {
    // 1. Fetch ticket
    const ticket = await this.fetchTicket(ticketId);
    if (!ticket) throw new Error(`Ticket ${ticketId} not found`);

    // 2. Resolve role (Layer A read)
    const role = await this.fetchRole(ticket.owner_agent);
    if (!role) return this.markFailed(ticket, 'Role not found');
    if (role.status !== 'active') return this.markFailed(ticket, `Role status: ${role.status}`);

    // 3. Budget check (pre-execution)
    const budgetOK = await this.checkBudget(role);
    if (!budgetOK.ok) {
      await this.pauseRole(role.id, budgetOK.reason);
      return this.markFailed(ticket, `Budget exceeded: ${budgetOK.reason}`);
    }

    // 4. Tool allowlist resolve
    const toolsAllowed = JSON.parse(role.tools_allowed);
    const toolsForbidden = JSON.parse(role.tools_forbidden);

    // 5. Mark started
    await this.markStarted(ticket);

    // 6. Write governance event: action_start
    await this.writeLedger({
      event_type: 'agent_action',
      actor: `ai:${role.id}`,
      action_phase: 'start',
      related_ticket_id: ticket.id,
    });

    try {
      // 7. Execute LLM call with tools (simplified — Fase 3 pakai LangGraph)
      const systemPrompt = this.buildSystemPrompt(role);
      const userPrompt = ticket.description;

      let llmResult = await this.callLLM({
        model: 'gpt-4o-mini', // or env.DEFAULT_MODEL
        system: systemPrompt,
        user: userPrompt,
        tools: toolsAllowed.filter(t => !toolsForbidden.includes(t)),
        maxTokens: 4096,
      });

      // 8. Track usage
      await this.incrementBudgetUsage(role, llmResult.usage);

      // 9. Check approval gate
      const approvalRule = JSON.parse(role.approval_gate_rule);
      const needsApproval = this.checkApprovalNeeded(approvalRule, ticket, llmResult);

      if (needsApproval) {
        await this.markAwaitingApproval(ticket, llmResult);
        await this.writeLedger({
          event_type: 'agent_action',
          actor: `ai:${role.id}`,
          action_phase: 'awaiting_approval',
          related_ticket_id: ticket.id,
          output_hash: this.sha256(llmResult.content),
          evidence_url: await this.storeEvidence(ticket.id, llmResult),
        });
        await this.notifyFounderConsole(ticket);
        return { status: 'awaiting_approval', ticketId: ticket.id };
      }

      // 10. Mark done (no approval needed)
      await this.markDone(ticket, llmResult);
      await this.writeLedger({
        event_type: 'agent_action',
        actor: `ai:${role.id}`,
        action_phase: 'done',
        related_ticket_id: ticket.id,
        output_hash: this.sha256(llmResult.content),
        evidence_url: await this.storeEvidence(ticket.id, llmResult),
      });

      return { status: 'done', ticketId: ticket.id, result: llmResult };
    } catch (err) {
      // 11. Retry logic
      if (ticket.retry_count < ticket.max_retries) {
        await this.incrementRetry(ticket);
        return this.execute(ticketId); // recursive retry
      }
      await this.markFailed(ticket, err.message);
      await this.writeLedger({
        event_type: 'agent_action',
        actor: `ai:${role.id}`,
        action_phase: 'failed',
        related_ticket_id: ticket.id,
        payload_json: JSON.stringify({ error: err.message }),
      });
      return { status: 'failed', ticketId: ticket.id, error: err.message };
    }
  }

  // ... helper methods: fetchTicket, fetchRole, checkBudget, callLLM, writeLedger, etc.
}
```

### 5.5. Durable Object Pattern (Fase 3+)

```typescript
// Sovereign-ecosystem/src/durable-objects/agent-session.ts
export class AgentSession implements DurableObject {
  constructor(private state: DurableObjectState, private env: Env) {}

  async fetch(request: Request): Promise<Response> {
    const { action, ticketId, roleId } = await request.json();

    switch (action) {
      case 'start':
        // Initialize LangGraph state for this session
        const graph = await this.buildGraph(roleId);
        await this.state.storage.put('graph_state', graph.initialState);
        await this.state.storage.put('ticket_id', ticketId);
        return new Response(JSON.stringify({ session_id: this.state.id.toString() }));

      case 'step':
        // Execute next step
        const graphState = await this.state.storage.get('graph_state');
        const nextState = await this.executeStep(graphState);
        await this.state.storage.put('graph_state', nextState);

        // Checkpoint to R2 every step (for disaster recovery)
        await this.env.R2.put(
          `checkpoints/${this.state.id.toString()}/${Date.now()}.json`,
          JSON.stringify(nextState)
        );

        return new Response(JSON.stringify({ state: nextState }));

      case 'resume':
        // Resume from checkpoint
        const lastCheckpoint = await this.env.R2.get(`checkpoints/${this.state.id.toString()}/latest.json`);
        const checkpointState = await lastCheckpoint.json();
        await this.state.storage.put('graph_state', checkpointState);
        return new Response(JSON.stringify({ resumed: true }));
    }
  }
}
```

### 5.6. Tool Execution (Sandboxed)

```typescript
// Tool registry — each tool isolated with strict I/O schema
const TOOL_REGISTRY = {
  web_search: {
    schema: { query: 'string', max_results: 'number' },
    execute: async (input, env) => {
      const res = await fetch(`https://api.serper.dev/search?q=${encodeURIComponent(input.query)}`, {
        headers: { 'X-API-KEY': env.SERPER_KEY },
      });
      return await res.json();
    },
    cost_per_call_usd: 0.01,
  },
  llm_call: { /* ... */ },
  email_draft: {
    schema: { to: 'string', subject: 'string', body: 'string' },
    execute: async (input, env) => {
      // Draft only, DO NOT send. Return draft for approval gate.
      return { draft: input, status: 'drafted' };
    },
    cost_per_call_usd: 0,
  },
  email_send: {
    schema: { /* ... */ },
    execute: async (input, env) => {
      // CRITICAL: This tool WAJIB approved by human.
      // Caller (Execution Graph) must verify approval_signature before calling.
      // ... send via Resend ...
    },
    cost_per_call_usd: 0.001,
    requires_approval: true,
  },
  // ... other tools
};

// Pre-execution check
async function canExecuteTool(role: AIRole, toolName: string, context: ExecContext): Promise<boolean> {
  const allowed = JSON.parse(role.tools_allowed);
  const forbidden = JSON.parse(role.tools_forbidden);
  if (forbidden.includes(toolName)) return false;
  if (!allowed.includes(toolName)) return false;

  const tool = TOOL_REGISTRY[toolName];
  if (tool.requires_approval && !context.approval_signature) return false;

  return true;
}
```

---

## 6. LAYER D — GOVERNANCE LEDGER (WORM + POLICY ENGINE)

### 6.1. Tujuan

Immutable, append-only log dari **setiap agent action**. Ini yang membedakan Sovereign dari wrapper AI biasa. Canon #17.

### 6.2. Repo Owner

**Sovereign-os-platform** (Layer 1 Enterprise Governance).

### 6.3. Schema (Extended dari DOC 04 §4.2)

*Lihat DOC 11 §4.4 untuk schema lengkap dengan WORM trigger.*

### 6.4. Ingest Pipeline (via Cloudflare Queues)

```typescript
// Sovereign-os-platform/src/queue-consumer.ts
export default {
  async queue(batch: MessageBatch<GovernanceEvent>, env: Env) {
    for (const msg of batch.messages) {
      try {
        const event = msg.body;

        // Validate schema
        if (!isValidEvent(event)) {
          msg.ack(); // Drop invalid
          await env.DLQ.send({ reason: 'invalid_schema', event });
          continue;
        }

        // Generate event_id if missing (idempotency)
        if (!event.event_id) {
          event.event_id = crypto.randomUUID();
        }

        // Hash input/output for PII-safe storage
        if (event.input_raw) {
          event.input_hash = await sha256(event.input_raw);
          // Store raw in R2
          await env.R2.put(
            `evidence/${event.tenant_id}/${event.event_id}-input.json`,
            event.input_raw
          );
          event.evidence_url = `r2://evidence/${event.tenant_id}/${event.event_id}-input.json`;
          delete event.input_raw;
        }

        if (event.output_raw) {
          event.output_hash = await sha256(event.output_raw);
          await env.R2.put(
            `evidence/${event.tenant_id}/${event.event_id}-output.json`,
            event.output_raw
          );
          delete event.output_raw;
        }

        // Insert (append-only, trigger prevents UPDATE/DELETE)
        await env.DB.prepare(
          `INSERT INTO governance_events (
            event_id, tenant_id, event_type, actor, tool_used, cost_usd,
            input_hash, output_hash, evidence_url, approval_signature, approved_by,
            payload_json, human_confirmed, related_ticket_id, parent_event_id
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          event.event_id, event.tenant_id, event.event_type, event.actor,
          event.tool_used, event.cost_usd, event.input_hash, event.output_hash,
          event.evidence_url, event.approval_signature, event.approved_by,
          JSON.stringify(event.payload_summary), event.human_confirmed ? 1 : 0,
          event.related_ticket_id, event.parent_event_id
        ).run();

        msg.ack();
      } catch (err) {
        msg.retry(); // Will retry with backoff
      }
    }
  },
};
```

### 6.5. Policy Engine (Fase 3+)

```typescript
// Sovereign-os-platform/src/policy-engine.ts
interface PolicyRule {
  id: string;
  tenant_id: string | '*'; // '*' = applies to all tenants
  name: string;
  trigger: 'before_action' | 'after_action' | 'on_approval_request';
  action_types: string[];
  conditions: PolicyCondition[];
  effect: 'allow' | 'deny' | 'require_approval' | 'escalate' | 'log_only';
  priority: number;
}

interface PolicyCondition {
  field: string; // e.g., 'event.cost_usd', 'tenant.tier', 'role.id'
  op: 'eq' | 'ne' | 'gt' | 'lt' | 'contains' | 'in' | 'starts_with';
  value: any;
}

export async function evaluatePolicy(event: GovernanceEvent, tenant: Tenant, env: Env): Promise<PolicyDecision> {
  // Fetch all applicable rules
  const rules = await env.DB.prepare(
    `SELECT * FROM policy_rules
     WHERE (tenant_id = ? OR tenant_id = '*')
       AND active = 1
       AND trigger = 'before_action'
     ORDER BY priority DESC`
  ).bind(tenant.id).all();

  for (const rule of rules.results) {
    const conditions: PolicyCondition[] = JSON.parse(rule.conditions);
    if (matchesAll(event, tenant, conditions)) {
      // Log evaluation
      await logPolicyEvaluation(rule, event, env);

      return {
        effect: rule.effect,
        rule_id: rule.id,
        rule_name: rule.name,
      };
    }
  }

  return { effect: 'allow' }; // Default: allow
}

// Example rules for enterprise tenant
const ENTERPRISE_RULES = [
  {
    id: 'ent-finance-high-value',
    name: 'Enterprise Finance High-Value Requires Approval',
    trigger: 'before_action',
    action_types: ['agent_action'],
    conditions: [
      { field: 'tenant.tier', op: 'eq', value: 'T5' },
      { field: 'event.actor', op: 'starts_with', value: 'ai:ai-finance-op' },
      { field: 'event.payload.amount_idr', op: 'gt', value: 1000000 },
    ],
    effect: 'require_approval',
    priority: 100,
  },
  {
    id: 'ent-no-off-hours-action',
    name: 'No AI Action 00:00-06:00 Jakarta for Enterprise',
    trigger: 'before_action',
    action_types: ['agent_action'],
    conditions: [
      { field: 'tenant.tier', op: 'eq', value: 'T5' },
      { field: 'event.hour_wib', op: 'in', value: [0, 1, 2, 3, 4, 5] },
    ],
    effect: 'deny',
    priority: 90,
  },
];
```

### 6.6. Audit Export (Enterprise DDQ)

```typescript
// Sovereign-os-platform/src/audit-export.ts
export async function generateAuditExport(
  tenantId: string,
  startDate: Date,
  endDate: Date,
  env: Env
): Promise<R2ObjectMetadata> {
  const events = await env.DB.prepare(
    `SELECT * FROM governance_events
     WHERE tenant_id = ? AND created_at BETWEEN ? AND ?
     ORDER BY created_at ASC`
  ).bind(tenantId, startDate.toISOString(), endDate.toISOString()).all();

  // Generate signed manifest (for compliance)
  const manifest = {
    export_id: crypto.randomUUID(),
    tenant_id: tenantId,
    period: { start: startDate, end: endDate },
    total_events: events.results.length,
    sha256: await sha256(JSON.stringify(events.results)),
    signed_at: new Date().toISOString(),
    signed_by: env.EXPORT_SIGNING_KEY_ID, // HSM-backed key (Fase 4+)
  };

  // Store to R2 with public-read URL (signed, time-limited)
  const key = `audit-exports/${tenantId}/${manifest.export_id}.jsonl.gz`;
  await env.R2.put(key, compressAndSerialize(events.results, manifest));

  return { key, download_url: await signedUrl(key, 7 * 24 * 3600) }; // 7-day link
}
```

---

## 7. LAYER E — FOUNDER CONSOLE (MOBILE-FIRST UI)

### 7.1. Tujuan

UI utama untuk **founder** melihat, meng-approve, mereject, dan mengorchestrate semua AI-worker. **Mobile-first wajib** (Canon DOC 10 §8, DOC 11 §11).

### 7.2. Repo Owner

**webapp** (Hub, v6+).

### 7.3. UI Components (Hono JSX + Tailwind)

```tsx
// webapp/src/pages/console.tsx
import { FC } from 'hono/jsx';

export const ConsolePage: FC<{ tenantId: string; data: ConsoleData }> = ({ tenantId, data }) => (
  <html lang="id">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Sovereign Cmd Center</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link rel="icon" href="/favicon.ico" />
      <link rel="manifest" href="/manifest.json" />
    </head>
    <body class="bg-slate-50 text-slate-900 font-sans">
      {/* Mobile-first header */}
      <header class="bg-slate-900 text-white px-4 py-3 sticky top-0 z-10">
        <div class="flex items-center justify-between">
          <h1 class="text-lg font-bold">Sovereign Cmd Center</h1>
          <button class="text-sm">☰</button>
        </div>
      </header>

      <main class="px-4 py-4 max-w-2xl mx-auto space-y-4">
        {/* AI Workers Summary */}
        <section class="bg-white rounded-lg shadow p-4">
          <h2 class="font-bold text-sm mb-2 text-slate-500 uppercase">AI Workers</h2>
          <div class="grid grid-cols-2 gap-2">
            {data.roles.map(r => (
              <div class="border border-slate-200 rounded p-3 text-sm">
                <div class="font-semibold">{r.role_name}</div>
                <div class="text-xs text-slate-500">
                  {r.status === 'active' ? '✅' : '🟡'} {r.tickets_today} tiket hari ini
                </div>
                <div class="text-xs text-slate-400">Budget: ${r.budget_used_today}/{r.budget_daily_usd}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Awaiting Approval — CRITICAL MOBILE UX */}
        {data.pending_approvals.length > 0 && (
          <section class="bg-amber-50 border-2 border-amber-400 rounded-lg shadow p-4">
            <h2 class="font-bold text-sm mb-2 text-amber-900 uppercase">
              ⚠️ Awaiting Approval ({data.pending_approvals.length})
            </h2>
            <div class="space-y-2">
              {data.pending_approvals.map(t => (
                <div class="bg-white rounded p-3 border border-amber-200">
                  <div class="font-semibold text-sm">{t.title}</div>
                  <div class="text-xs text-slate-500 mb-2">by {t.owner_agent}</div>
                  <details class="text-xs mb-2">
                    <summary class="cursor-pointer text-blue-600">View draft</summary>
                    <pre class="bg-slate-50 p-2 mt-1 overflow-x-auto">{t.result_preview}</pre>
                  </details>
                  <div class="flex gap-2">
                    <button
                      class="flex-1 bg-green-600 text-white py-2 rounded text-sm font-semibold"
                      hx-post={`/api/v1/console/approve/${t.id}`}
                      hx-swap="outerHTML"
                    >
                      ✓ Approve
                    </button>
                    <button
                      class="flex-1 bg-red-100 text-red-700 py-2 rounded text-sm font-semibold"
                      hx-post={`/api/v1/console/reject/${t.id}`}
                      hx-swap="outerHTML"
                    >
                      ✗ Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Copilot Morning Brief */}
        {data.copilot_brief && (
          <section class="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <h2 class="font-bold text-sm mb-2 text-indigo-900 uppercase">Copilot Brief</h2>
            <p class="text-sm whitespace-pre-wrap">{data.copilot_brief.content}</p>
            <div class="text-xs text-slate-500 mt-2">Updated {data.copilot_brief.updated_at}</div>
          </section>
        )}

        {/* Revenue Snapshot */}
        <section class="bg-white rounded-lg shadow p-4 grid grid-cols-2 gap-2 text-center">
          <div>
            <div class="text-xs text-slate-500">MRR</div>
            <div class="text-xl font-bold">Rp {data.mrr_idr.toLocaleString('id-ID')}</div>
          </div>
          <div>
            <div class="text-xs text-slate-500">Pipeline Hot</div>
            <div class="text-xl font-bold">{data.pipeline_hot} leads</div>
          </div>
        </section>

        {/* Recent Ledger (last 10) */}
        <section class="bg-white rounded-lg shadow p-4">
          <h2 class="font-bold text-sm mb-2 text-slate-500 uppercase">Recent Activity</h2>
          <div class="space-y-1 text-xs">
            {data.recent_events.map(e => (
              <div class="flex gap-2 py-1 border-b border-slate-100">
                <span class="text-slate-400 font-mono">{e.created_at_short}</span>
                <span class="flex-1 truncate">{e.event_type} · {e.actor}</span>
                {e.cost_usd > 0 && <span class="text-slate-500">${e.cost_usd.toFixed(3)}</span>}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* HTMX for inline interactivity */}
      <script src="https://unpkg.com/htmx.org@1.9.10"></script>
    </body>
  </html>
);
```

### 7.4. Approval Flow (Mobile-Tap Ready)

```typescript
// webapp/src/routes/console.ts
console.post('/approve/:ticketId', async (c) => {
  const tenantId = c.get('jwtPayload').tenant_id;
  const userId = c.get('jwtPayload').user_id;
  const ticketId = c.req.param('ticketId');

  // Fetch ticket
  const ticket = await c.env.DB.prepare(
    `SELECT * FROM work_tickets WHERE id = ? AND tenant_id = ? AND status = 'awaiting_approval'`
  ).bind(ticketId, tenantId).first();

  if (!ticket) return c.json({ error: 'Not found or not pending' }, 404);

  // Sign approval (JWT with short TTL)
  const signature = await signApproval({
    ticket_id: ticketId,
    approved_by: userId,
    approved_at: new Date().toISOString(),
  }, c.env.APPROVAL_SIGNING_KEY);

  // Mark approved
  await c.env.DB.prepare(
    `UPDATE work_tickets SET status = 'done', approved_at = CURRENT_TIMESTAMP, approved_by = ? WHERE id = ?`
  ).bind(userId, ticketId).run();

  // Log to governance
  await c.env.GOVERNANCE_QUEUE.send({
    event_type: 'human_approval',
    actor: `human:${userId}`,
    related_ticket_id: ticketId,
    approval_signature: signature,
    approved_by: userId,
    human_confirmed: true,
    payload_summary: { action: 'approve', ticket_title: ticket.title },
  });

  // Trigger downstream (e.g., actually send email if it was email_send pending approval)
  await c.env.EXECUTION_QUEUE.send({ type: 'approved_action', ticket_id: ticketId });

  return c.html(<div class="text-green-700 font-bold">✓ Approved: {ticket.title}</div>);
});
```

### 7.5. Progressive Enhancement: Push Notification (Fase 3+)

```typescript
// Register service worker for push (manifest.json + sw.js)
// webapp/public/sw.js
self.addEventListener('push', event => {
  const data = event.data?.json();
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/icon-192.png',
      badge: '/badge.png',
      actions: [
        { action: 'approve', title: '✓ Approve' },
        { action: 'view', title: 'View' },
      ],
      data: { ticket_id: data.ticket_id },
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  if (event.action === 'approve') {
    // Direct approve from notification
    fetch(`/api/v1/console/approve/${event.notification.data.ticket_id}`, { method: 'POST' });
  } else {
    clients.openWindow(`/console?focus=${event.notification.data.ticket_id}`);
  }
});
```

---

## 8. INTER-LAYER COMMUNICATION

### 8.1. Cloudflare Queues (Fase 3+)

Setiap layer berkomunikasi via queue, bukan HTTP langsung. Alasan: retry, backpressure, audit trail.

| Queue | Producer | Consumer | Purpose |
|---|---|---|---|
| `governance-queue` | L1, L2, L3, Hub | L1 (governance_events insert) | Audit log ingestion |
| `execution-queue` | L2 (Work Queue) | L3 (Execution Graph) | Ticket dispatch |
| `approval-queue` | L3 (Execution Graph) | Hub webapp (notify) | New awaiting_approval alert |
| `notification-queue` | Hub webapp | Mobile push service | Founder mobile alert |
| `dlq-governance` | All | Manual review | Failed event handling |

### 8.2. SSE (Server-Sent Events) — Fase 2

Real-time update Founder Console tanpa polling:

```typescript
// webapp/src/routes/console-sse.ts
console.get('/stream', async (c) => {
  const tenantId = c.get('jwtPayload').tenant_id;

  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();

  // Subscribe to tenant events (via Durable Object broadcast)
  const doId = c.env.TENANT_STREAM.idFromName(tenantId);
  const stub = c.env.TENANT_STREAM.get(doId);

  c.executionCtx.waitUntil(stub.fetch('/subscribe', {
    method: 'POST',
    body: JSON.stringify({ writer_ref: writer }),
  }));

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
});
```

### 8.3. Durable Objects (Stateful Broadcast)

```typescript
// webapp/src/durable-objects/tenant-stream.ts
export class TenantStream implements DurableObject {
  private subscribers: Set<WritableStreamDefaultWriter> = new Set();

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/subscribe') {
      const { writer } = await request.json();
      this.subscribers.add(writer);
      return new Response('ok');
    }

    if (url.pathname === '/broadcast') {
      const event = await request.json();
      for (const writer of this.subscribers) {
        try {
          await writer.write(`data: ${JSON.stringify(event)}\n\n`);
        } catch {
          this.subscribers.delete(writer);
        }
      }
      return new Response('broadcasted');
    }
  }
}
```

---

## 9. SECURITY MODEL

### 9.1. JWT Claims (Canon Wajib)

```json
{
  "sub": "user_123",
  "user_id": "user_123",
  "tenant_id": "tenant_abc",
  "role": "founder",
  "tier": "T4",
  "scopes": ["console:*", "roles:read", "roles:write", "approval:write"],
  "iat": 1714060800,
  "exp": 1714147200
}
```

**Enforcement:**
- Setiap API endpoint cek `tenant_id` claim vs query param (Canon #8 tenant isolation).
- Endpoint mutasi role butuh `role: founder`.
- Endpoint approval butuh `scopes` include `approval:write`.

### 9.2. Tenant Isolation (Canon #8)

```typescript
// Middleware wajib di SEMUA endpoint L1/L2
export async function tenantIsolationGuard(c: Context, next: Next) {
  const jwtTenantId = c.get('jwtPayload').tenant_id;
  const paramTenantId = c.req.param('tenant_id') || c.req.query('tenant_id');

  if (paramTenantId && paramTenantId !== jwtTenantId) {
    return c.json({ error: 'Tenant mismatch — Canon #8 violation' }, 403);
  }

  // Inject tenant_id into all subsequent DB queries
  c.set('tenantId', jwtTenantId);
  await next();
}
```

### 9.3. Hash Chain (Ledger Integrity)

```typescript
async function sha256(input: string): Promise<string> {
  const buf = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

// Chain integrity verification (periodic)
async function verifyLedgerChain(tenantId: string, env: Env): Promise<boolean> {
  const events = await env.DB.prepare(
    `SELECT id, parent_event_id, input_hash, output_hash FROM governance_events
     WHERE tenant_id = ? ORDER BY id ASC`
  ).bind(tenantId).all();

  for (const event of events.results) {
    if (event.parent_event_id) {
      const parent = events.results.find(e => e.id === event.parent_event_id);
      if (!parent) return false; // Parent missing → broken chain
    }
    // Verify evidence in R2 still matches hash
    if (event.evidence_url) {
      const obj = await env.R2.get(event.evidence_url.replace('r2://', ''));
      if (!obj) return false;
      const actualHash = await sha256(await obj.text());
      if (actualHash !== event.output_hash) return false; // Tampered evidence
    }
  }
  return true;
}
```

---

## 10. OBSERVABILITY STACK

### 10.1. Metrics per Layer

| Layer | Key Metrics | Tool |
|---|---|---|
| A Role Registry | role_count per tenant, role_pause_rate, config_mutation_rate | Cloudflare Analytics + custom dashboard |
| B Work Queue | ticket_throughput, sla_breach_rate, pending_queue_depth, avg_wait_time | Custom + PostHog |
| C Execution Graph | llm_tokens_consumed, tool_call_count, retry_rate, failure_rate, avg_exec_time | Sentry + custom |
| D Governance Ledger | event_ingest_rate, dlq_rate, chain_integrity_check_pass_rate, storage_size_gb | Custom + R2 size tracker |
| E Founder Console | approval_response_time, mobile_vs_desktop_ratio, push_notification_ack_rate | PostHog + Cloudflare |

### 10.2. Alerts (Fase 3+, via Slack webhook)

```yaml
alerts:
  - name: role_budget_violation
    condition: ai_role_budget_usage.cost_usd > role.budget_daily_usd * 1.1
    severity: P1
    action: pause_role + slack_alert + founder_mobile_push

  - name: ledger_chain_broken
    condition: verify_ledger_chain returns false
    severity: P0
    action: freeze_all_mutation + slack_alert + email_founder

  - name: sla_breach_backlog
    condition: escalated_tickets > 5 in 1 hour
    severity: P2
    action: slack_alert

  - name: dlq_accumulation
    condition: dlq_size > 100
    severity: P2
    action: slack_alert

  - name: tenant_isolation_attempt
    condition: 403_tenant_mismatch_error_rate > 0 (any occurrence)
    severity: P1
    action: slack_alert + log_full_request_to_r2
```

### 10.3. Daily Observability Report (Auto-Generated by AI QA)

AI QA role (from DOC 11 §3.6) di-trigger oleh cron `0 7 * * *` (07:00 WIB) untuk generate daily report:

```
Sovereign Workforce OS — Daily Ops Report · 2026-04-23

TICKET THROUGHPUT: 42 done · 3 awaiting_approval · 1 failed
BUDGET USAGE: $4.23 total (Growth $2.1, SDR $1.8, Support $0.33)
LEDGER: 487 events written · 0 chain failures · 0 DLQ
APPROVAL LATENCY: avg 23 min (p95: 4.2h)
SLA BREACHES: 0 (all within SLA)

⚠️ ANOMALIES:
- AI SDR reply rate 3% (target 5%) — recalibration recommended

RECOMMENDED ACTIONS:
- Review AI SDR prompt (6 draft rejected for tone)
- Approve 3 pending tickets before end-of-day
```

---

## 11. FRAMEWORK INTEGRATION

### 11.1. LangGraph Integration (Fase 3)

```typescript
// Sovereign-ecosystem/src/graph/growth-op-graph.ts
import { StateGraph, Annotation } from '@langchain/langgraph';

const GrowthOpState = Annotation.Root({
  brief: Annotation<string>,
  draft_v1: Annotation<string>,
  draft_final: Annotation<string>,
  approval_signature: Annotation<string | null>,
  cost_usd: Annotation<number>,
});

const graph = new StateGraph(GrowthOpState)
  .addNode('research', async (state) => {
    const research = await tools.web_search(state.brief);
    return { cost_usd: state.cost_usd + 0.01 };
  })
  .addNode('draft_v1', async (state) => {
    const draft = await llm.call({ system: 'You are AI Growth Op...', user: state.brief });
    return { draft_v1: draft, cost_usd: state.cost_usd + 0.05 };
  })
  .addNode('seo_check', async (state) => {
    const score = await tools.seo_check(state.draft_v1);
    // if score < 70, loop back to draft with improvement
    return { cost_usd: state.cost_usd + 0.01 };
  })
  .addNode('human_approval', async (state) => {
    // Write ticket as awaiting_approval, wait for approval_signature
    // This uses LangGraph's interrupt pattern
    return { /* pauses until resumed */ };
  })
  .addNode('publish', async (state) => {
    if (!state.approval_signature) throw new Error('Cannot publish without approval');
    await tools.publish(state.draft_final);
    return { cost_usd: state.cost_usd + 0.001 };
  })
  .addEdge('__start__', 'research')
  .addEdge('research', 'draft_v1')
  .addEdge('draft_v1', 'seo_check')
  .addEdge('seo_check', 'human_approval')
  .addEdge('human_approval', 'publish')
  .addEdge('publish', '__end__');

export const growthOpGraph = graph.compile({
  checkpointer: cloudflareR2Checkpointer, // Custom checkpointer using R2
  interruptBefore: ['human_approval'],
});
```

### 11.2. OpenAI Agents SDK Pattern (Handoff)

```typescript
// Handoff from SDR to Support when customer replies
const sdrAgent = {
  name: 'AI SDR Operator',
  instructions: 'Draft outreach, handle initial replies...',
  tools: [web_search, email_draft, crm_update],
  handoffs: [
    { agent: 'AI Support Operator', when: 'customer asks technical question' },
    { agent: 'Founder Copilot', when: 'customer signals buying intent' },
  ],
};

const supportAgent = {
  name: 'AI Support Operator',
  instructions: 'Answer technical FAQ, triage tickets...',
  tools: [docs_search, ticket_create],
};

// Router resolves handoff based on context
async function routeTicket(ticket: WorkTicket, context: Context) {
  const signal = await analyzeSignal(ticket.description);
  if (signal.type === 'technical_question') return supportAgent;
  if (signal.type === 'buying_intent') return copilotAgent;
  return sdrAgent;
}
```

### 11.3. smolagents untuk Utility Workers (Fase 3+)

```python
# Separate Python service di Cloudflare Container (Fase 3+)
# deployment: contain/smolagent-utility.py
from smolagents import CodeAgent, HfApiModel

agent = CodeAgent(
    tools=[web_search, calculator, currency_convert],
    model=HfApiModel("Qwen/Qwen2.5-Coder-32B"),
    max_iterations=3,
    sandboxed=True,  # Execute generated code in isolated sandbox
)

# Expose via HTTP endpoint
@app.post("/utility/calculate")
async def calculate(task: str):
    result = agent.run(task)
    # Emit governance event via HTTP to Sovereign-os-platform
    requests.post(f"{SOP_URL}/queue/governance", json={
        "event_type": "agent_action",
        "actor": "ai:smolagent-utility",
        "cost_usd": 0.02,
        "payload_summary": {"task": task, "result_preview": result[:200]},
    })
    return {"result": result}
```

---

## 12. DEPLOYMENT PIPELINE PER LAYER

### 12.1. Build & Deploy Matrix

| Layer | Repo | Build Cmd | Deploy Cmd | D1 Migration |
|---|---|---|---|---|
| A | Lane-eco | `npm run build` | `wrangler pages deploy dist --project lane-eco` | `wrangler d1 migrations apply lane-production` |
| B | Lane-eco + webapp | same as A + `wrangler pages deploy dist --project webapp` | same | same |
| C | Sovereign-ecosystem | `npm run build` | `wrangler pages deploy dist --project sovereign-ecosystem` | `wrangler d1 migrations apply tower-production` |
| D | Sovereign-os-platform | `npm run build` | `wrangler pages deploy dist --project sop-production` | `wrangler d1 migrations apply sop-production` |
| E | webapp | same as B | same | same |

### 12.2. GitHub Actions Workflow (per Repo)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloudflare Pages
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm test
      - run: npm run build

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run build
      - name: Deploy to Cloudflare
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=<layer-project>
      - name: Run D1 migrations
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          command: d1 migrations apply <db-name> --remote
```

---

## 13. DATA RETENTION & COMPLIANCE MATRIX

| Data Type | Storage | Retention | Backup | Export Format |
|---|---|---|---|---|
| `ai_roles` config | D1 (L2) | Forever (append history) | Daily R2 | JSON |
| `ai_role_budget_usage` | D1 (L2) | 90 days live, 3 years archive | Weekly R2 | CSV |
| `work_tickets` | D1 (L2 + Hub) | 1 year live, 5 years archive | Daily R2 | JSONL |
| `work_ticket_steps` | D1 (L2) | 6 months live, 2 years archive | Weekly R2 | JSONL |
| `governance_events` | D1 (L1) | Tier-based (T1–T2 1yr, T3 3yr, T4 5yr, T5 7yr) | Daily R2 | JSONL.gz signed |
| `evidence_raw` | R2 (L1) | Same as governance_events | Cross-region replication (Fase 4+) | Original + signature |
| `policy_rules` | D1 (L1) | Forever (append history) | Daily R2 | JSON |
| `founder_briefs` | D1 (L3) | 2 years live | Weekly R2 | JSON |
| `approval_signatures` | D1 (L1) | Forever | Daily R2 | JWT |

**Compliance tags:**

| Tag | Applies To | Requirement |
|---|---|---|
| `PII` | Customer email, name, phone | Store in R2 with encryption-at-rest (Cloudflare default), access-logged |
| `FINANCIAL` | Invoice amounts, payment records | 7-year retention (Indonesia tax law) |
| `AUDIT_EXPORTABLE` | `governance_events`, `approval_signatures` | Must generate signed export within 24h of request |
| `IMMUTABLE` | All `governance_events`, `evidence_raw` | WORM trigger + R2 versioning |

---

## 14. PERFORMANCE SLO PER LAYER

| Layer | Metric | Target | Alert Threshold |
|---|---|---|---|
| A Role Registry | GET /roles p95 | < 50 ms | > 100 ms |
| A Role Registry | POST /roles (mutation + ledger write) p95 | < 200 ms | > 500 ms |
| B Work Queue | GET /tickets (cached) p95 | < 30 ms | > 80 ms |
| B Work Queue | POST /tickets p95 | < 150 ms | > 400 ms |
| C Execution Graph | LLM call + write ledger p95 | < 5 s (simple), < 30 s (complex) | > 60 s |
| D Governance Ledger | Event ingest (queue → D1) p95 | < 500 ms | > 2 s |
| D Governance Ledger | Audit export (1000 events) | < 30 s | > 120 s |
| E Founder Console | Mobile load p95 | < 2 s | > 4 s |
| E Founder Console | Approve/Reject action p95 | < 300 ms | > 800 ms |

**Global SLO:**
- Availability: 99.5% (free Cloudflare), 99.9% (paid + SLA for T5)
- Data durability: 99.999999999% (Cloudflare R2 standard)
- Latency: P95 < 200ms for read, P95 < 500ms for write

---

## 15. MIGRATION PLAN (CURRENT v6 → FULL 5-LAYER)

### 15.1. Current State (April 2026)

| Layer | Status | Gap |
|---|---|---|
| A | 🟡 konsep + schema draft | Belum ada tabel `ai_roles`, tidak ada API |
| B | 🟡 konsep | Belum ada tabel `work_tickets`, tidak ada router |
| C | 🟠 placeholder | Tower v0.0.1 belum ada executor |
| D | ✅ `governance_events` live | Belum ada WORM trigger, belum ada policy engine |
| E | ✅ Hub v6 | Belum ada approval flow, belum mobile-first UI |

### 15.2. Migration Timeline

| Fase | Month | Deliverable |
|---|---|---|
| **F1** | Mei 2026 | Hub v6 mobile UI polish, landing live |
| **F2** | Jun–Sep 2026 | Layer A + B MVP (Role Registry + Work Queue schema + basic CRUD), Layer D WORM trigger, Layer E approval flow |
| **F3** | Okt 2026–Jan 2027 | Layer C with LangGraph (Tower v1.0), Layer D policy engine v1, Cloudflare Queues for inter-layer comm |
| **F4** | Feb–Jun 2027 | Layer D audit export + compliance package (SOC2-track), Layer E push notification, Layer C Durable Objects scale |
| **F5** | Jul–Okt 2027 | Full observability + alerts, framework optimization (CrewAI optional), enterprise DDQ-ready |

### 15.3. Migration Scripts (Key)

```sql
-- Migration M12: Create Layer A tables
-- migrations/0012_layer_a_role_registry.sql
-- (Lane-eco-budget-control-system)

CREATE TABLE IF NOT EXISTS ai_roles ( /* see §3.3 */ );
CREATE TABLE IF NOT EXISTS ai_role_budget_usage ( /* see §3.3 */ );
CREATE TABLE IF NOT EXISTS ai_role_history ( /* see §3.3 */ );

-- Migration M13: Create Layer B tables
-- migrations/0013_layer_b_work_queue.sql

CREATE TABLE IF NOT EXISTS work_tickets ( /* see §4.3 */ );
CREATE TABLE IF NOT EXISTS work_ticket_steps ( /* see §4.3 */ );

-- Migration M14: Layer D WORM triggers
-- migrations/0014_worm_triggers.sql (Sovereign-os-platform)

CREATE TRIGGER IF NOT EXISTS no_delete_governance_events
BEFORE DELETE ON governance_events
BEGIN SELECT RAISE(FAIL, 'WORM violation'); END;

CREATE TRIGGER IF NOT EXISTS no_update_governance_events_critical
BEFORE UPDATE OF event_type, actor, cost_usd, input_hash, output_hash, evidence_url, approval_signature
ON governance_events
BEGIN SELECT RAISE(FAIL, 'Immutable field'); END;
```

---

## 16. TEST STRATEGY PER LAYER

### 16.1. Unit Tests

| Layer | Test Focus | Tool |
|---|---|---|
| A | Role CRUD validation, budget calculation, history append | Vitest |
| B | Ticket assignment logic, SLA check, cache invalidation | Vitest |
| C | Tool allowlist enforcement, budget pre-check, retry logic | Vitest + mocked LLM |
| D | WORM trigger enforcement, hash chain, policy evaluation | Vitest + Miniflare |
| E | Approval flow, JWT scope check, mobile UI render | Vitest + Playwright |

### 16.2. Integration Tests

```typescript
// tests/integration/full-flow.test.ts
describe('Full 5-Layer Flow', () => {
  it('should execute a Growth Op ticket end-to-end', async () => {
    // 1. Seed tenant + role
    await seedTenant('test-tenant', 'T3');
    await seedRole('ai-growth-op-v1-test-tenant', { /* config */ });

    // 2. Founder submits ticket (Layer E → B)
    const ticket = await fetch('/api/v1/console/tickets', {
      method: 'POST',
      headers: { Authorization: `Bearer ${founderJwt}` },
      body: JSON.stringify({
        title: 'Draft blog post about governance',
        source: 'founder_manual',
      }),
    }).then(r => r.json());

    expect(ticket.status).toBe('open');

    // 3. Executor picks up (Layer C)
    const result = await executor.execute(ticket.id);
    expect(result.status).toBe('awaiting_approval');

    // 4. Check ledger (Layer D)
    const events = await db.prepare(
      'SELECT * FROM governance_events WHERE related_ticket_id = ?'
    ).bind(ticket.id).all();
    expect(events.results.length).toBeGreaterThanOrEqual(2); // start + awaiting

    // 5. Founder approves (Layer E → D)
    await fetch(`/api/v1/console/approve/${ticket.id}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${founderJwt}` },
    });

    // 6. Verify final state
    const finalTicket = await db.prepare('SELECT * FROM work_tickets WHERE id = ?').bind(ticket.id).first();
    expect(finalTicket.status).toBe('done');
    expect(finalTicket.approved_by).toBeDefined();

    // 7. WORM test — cannot delete ledger
    await expect(
      db.prepare('DELETE FROM governance_events WHERE related_ticket_id = ?').bind(ticket.id).run()
    ).rejects.toThrow(/WORM/);
  });
});
```

### 16.3. E2E Tests (Playwright)

```typescript
// tests/e2e/mobile-approval.spec.ts
test('Founder approves ticket from mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 }); // iPhone 13
  await page.goto('/console');
  await login(page, founderCreds);

  const pendingCard = page.locator('[data-testid="pending-approval-card"]').first();
  await expect(pendingCard).toBeVisible();

  await pendingCard.locator('button:has-text("Approve")').tap();

  await expect(page.locator('text=✓ Approved')).toBeVisible({ timeout: 5000 });
});
```

---

## 17. API CONTRACT CANONICAL (OpenAPI 3.1 Sketches)

### 17.1. Layer A — Role Registry

```yaml
openapi: 3.1.0
info:
  title: Sovereign Role Registry API
  version: 1.0.0
servers:
  - url: https://lane-eco-budget-control.pages.dev/api/v1
paths:
  /roles:
    get:
      summary: List AI roles for tenant
      security: [{ bearerAuth: [] }]
      parameters:
        - name: status
          in: query
          schema: { type: string, enum: [active, paused, retired] }
      responses:
        200:
          content:
            application/json:
              schema:
                type: object
                properties:
                  roles:
                    type: array
                    items: { $ref: '#/components/schemas/AIRole' }
    post:
      summary: Create new AI role (founder only)
      security: [{ bearerAuth: [] }]
      requestBody:
        content:
          application/json:
            schema: { $ref: '#/components/schemas/AIRoleInput' }
      responses:
        201: { description: Created }
        403: { description: Forbidden (not founder) }

components:
  schemas:
    AIRole:
      type: object
      required: [id, role_name, mission, ring_primary, tools_allowed, budget_daily_usd]
      properties:
        id: { type: string }
        role_name: { type: string }
        mission: { type: string }
        ring_primary: { type: integer, minimum: 1, maximum: 7 }
        ring_secondary: { type: integer, minimum: 1, maximum: 7, nullable: true }
        tools_allowed: { type: array, items: { type: string } }
        tools_forbidden: { type: array, items: { type: string } }
        budget_daily_usd: { type: number, minimum: 0 }
        budget_monthly_usd: { type: number, minimum: 0 }
        approval_gate_rule: { type: object }
        escalation_rule: { type: object }
        kpi_target: { type: object }
        status: { type: string, enum: [active, paused, retired] }
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
```

### 17.2. Layer E — Founder Console API (key routes)

```yaml
paths:
  /console/summary:
    get:
      responses:
        200:
          content:
            application/json:
              schema:
                type: object
                properties:
                  roles: { type: array, items: { $ref: '#/components/schemas/RoleSummary' } }
                  pending_approvals: { type: array }
                  mrr_idr: { type: integer }
                  pipeline_hot: { type: integer }
                  recent_events: { type: array }
                  copilot_brief: { $ref: '#/components/schemas/CopilotBrief' }

  /console/approve/{ticketId}:
    post:
      parameters:
        - name: ticketId
          in: path
          required: true
          schema: { type: string }
      responses:
        200: { description: Approved + ledger written }
        404: { description: Not pending approval }
```

---

## 18. CANON COMPLIANCE CHECKLIST

Setiap PR yang menyentuh Layer A–E WAJIB lulus checklist ini:

### 18.1. Layer A Compliance

- [ ] Tidak ada DELETE/hard-remove `ai_roles` — gunakan status='retired'.
- [ ] Setiap mutasi role → entry di `ai_role_history`.
- [ ] Setiap mutasi role → emit ke `governance-queue`.
- [ ] Budget fields validated > 0.
- [ ] Tenant isolation: `tenant_id` di semua query (Canon #8).

### 18.2. Layer B Compliance

- [ ] Ticket lifecycle: open → in_progress → awaiting_approval/done/failed/escalated.
- [ ] SLA monitoring cron aktif.
- [ ] Cache invalidation pada setiap mutasi.
- [ ] Priority ordering correct (critical > high > normal > low).

### 18.3. Layer C Compliance

- [ ] Pre-execution budget check (Canon #15 Lean Before Lavish).
- [ ] Tool allowlist enforced (tidak ada tool di luar `tools_allowed`).
- [ ] Approval gate respected (Canon #12).
- [ ] Ledger write sebelum AND sesudah tool call (Canon #17).
- [ ] Retry logic dengan max_retries (default 2).
- [ ] Checkpoint ke R2 untuk stateful graph (Fase 3+).

### 18.4. Layer D Compliance

- [ ] WORM trigger aktif di `governance_events`.
- [ ] PII raw DI R2, bukan D1.
- [ ] Hash chain verifiable.
- [ ] Tenant isolation 100% (Canon #8).
- [ ] Backup daily aktif.
- [ ] Policy engine enforcement pre-action (Fase 3+).

### 18.5. Layer E Compliance

- [ ] Mobile-first responsive (test di iPhone SE 375px width).
- [ ] Approval flow 2-tap max.
- [ ] JWT scope check di setiap endpoint.
- [ ] SSE/push ke founder untuk urgent ticket.
- [ ] Copilot brief read-only (tidak bisa execute sendiri, Canon #1).

### 18.6. Cross-Layer

- [ ] Tidak ada direct repo-to-repo import — komunikasi via HTTP/queue only (Canon polyrepo).
- [ ] Semua secret via `wrangler secret put`, tidak di code (Canon #3).
- [ ] Tidak ada Node.js API (fs, path, net, dll).
- [ ] Test coverage ≥ 70% untuk logic critical (Fase 2+).

---

## 📎 APPENDIX A — RELATED DOCS

- DOC 00 Master Index v2.0
- DOC 03 Architecture v1.0 (topology)
- DOC 04 Implementation v2.0 (tech stack baseline)
- DOC 06 Repo Hierarchy v1.0
- DOC 09 Master Architect Prompt v2.0
- DOC 10 Master Crystal-Clarified v1.0
- **DOC 11 Master Deep-Crystal v1.0** (parent dokumen)
- BOUNDARIES-*.md × 5

## 📎 APPENDIX B — ADR YANG DITAMBAH

| ADR | Decision | Status |
|---|---|---|
| ADR-011 | Cloudflare Queues mandatory untuk inter-layer event (mengikat Canon #17) | Accepted, aktivasi Fase 3 |
| ADR-012 | WORM trigger SQL-level di `governance_events` (SQLite trigger, bukan app-level) | Accepted, Fase 2 |
| ADR-013 | Durable Objects untuk stateful agent session di Layer C | Accepted, Fase 3 |
| ADR-014 | Evidence raw ke R2, hash di D1 (PII-safe pattern) | Accepted, Fase 2 |
| ADR-015 | LangGraph sebagai backbone Layer C, bukan framework lain | Accepted, Fase 3 — swap-able (Canon #18) |

---

**Haidar Faras Maulia**
*Arsitek Utama / Founder*
*PT Waskita Cakrawarti Digital*

**Dokumen ini:** ✅ LIVE v1.0 · 23 April 2026
**Canon classification:** FOUNDER LEVEL · CONFIDENTIAL · INTERNAL ONLY
**Implementasi start:** F2 (Juli 2026) skeleton, F3 (Oktober 2026) LangGraph backbone live.
**Review next:** End of F2 (Sep 2026) untuk validate skeleton + schema evolution.

---

> *"Bukan pedagang. Bukan pengguna AI. **Sovereign Engineer**."*
> *— Setiap agent action ter-audit. Setiap tool call ter-gate. Setiap decision ter-log.*
