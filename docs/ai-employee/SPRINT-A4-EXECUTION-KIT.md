# 🚀 SPRINT A4 EXECUTION KIT — W7 FOUNDER-COPILOT-CHAMBER MVP

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Tujuan:** Kit siap pakai untuk Sprint A4 — W7 Founder-Copilot-Chamber MVP (FLAGSHIP, MOST COMPLEX).
**Pre-condition:** Sprint A3 COMPLETE (W2 SDR live, W1 Growth live).
**Versi:** 1.0 · 26 April 2026 · Session 7
**Duration:** 2 weeks (longest sprint — has UI + cross-layer read + cron)
**Basis:** DOC 15 §5.7 · DOC 16 §6 · DOC 17 §W7 · BOUNDARIES W7 v2.0

> *⭐ This is the HARDEST worker. UI + cross-layer read + propose-only strict enforcement. Get this right = Ring 4 revenue enabled.*

---

## ⚡ CHECKLIST PRE-FLIGHT

- [ ] Sprint A3 completed (W2 SDR + W1 Growth live)
- [ ] BOUNDARIES W7 v2.0 read (543 lines — most detailed)
- [ ] `@sovereign/worker-contracts` v0.1.0+ available
- [ ] Cloudflare Pages project `founder-copilot-chamber` created
- [ ] D1 database `copilot-production` created
- [ ] Resend API key (for founder email)
- [ ] LLM API key (for brief generation)

---

## 📋 SPRINT A4 SCOPE (2 MINGGU)

### Week 1: Infrastructure + Core Logic

| Task | Waktu | Priority |
|---|---|---|
| A4.1 Create CF Pages project + D1 + KV | 2h | P0 |
| A4.2 D1 migration: founder_briefs, copilot_suggestions, founder_preferences | 1h | P0 |
| A4.3 Implement JWT auth (incoming from webapp + self-signing for reads) | 3h | P0 |
| A4.4 Implement cross-layer read clients (6 clients) | 8h | P0 |
| A4.5 Implement morning brief generator | 4h | P0 |
| A4.6 Implement evening summary generator | 3h | P1 |
| A4.7 Implement anomaly detector | 3h | P1 |
| A4.8 Implement proposal generator | 4h | P1 |
| A4.9 Canon enforcement (strict: ZERO write to external) | 2h | P0 |
| A4.10 Ledger emit (governance queue) | 1h | P0 |

### Week 2: UI + Integration + Testing

| Task | Waktu | Priority |
|---|---|---|
| A4.11 Dashboard page (Hono JSX + Tailwind + mobile-first) | 6h | P0 |
| A4.12 Proposal detail page (approve/reject buttons) | 3h | P0 |
| A4.13 Brief history page (searchable archive) | 2h | P2 |
| A4.14 Settings page (preferences) | 2h | P2 |
| A4.15 HTMX inline actions (no page reload) | 2h | P1 |
| A4.16 Cron trigger setup (morning + evening) | 2h | P0 |
| A4.17 webapp Hub integration (Copilot Brief widget) | 3h | P1 |
| A4.18 Canon tests (STRICTEST: write attempt → 403) | 4h | P0 |
| A4.19 E2E test: brief gen → proposal → approve flow | 4h | P0 |
| A4.20 7-day soak test monitoring | ongoing | P1 |
| A4.21 Documentation + CHANGELOG | 1h | P2 |
| **Total** | **~60h** | |

---

## TASK A4.1 — INFRASTRUCTURE SETUP

```bash
# Create Cloudflare Pages project
npx wrangler pages project create founder-copilot-chamber \
  --production-branch main

# Create D1 database
npx wrangler d1 create copilot-production
# Copy database_id to wrangler.jsonc

# wrangler.jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "founder-copilot-chamber",
  "pages_build_output_dir": "./dist",
  "compatibility_date": "2026-01-01",
  "compatibility_flags": ["nodejs_compat"],
  "d1_databases": [{
    "binding": "DB",
    "database_name": "copilot-production",
    "database_id": "<from-create-output>"
  }],
  "kv_namespaces": [{
    "binding": "KV",
    "id": "<from-kv-create>"
  }],
  "vars": {
    "WORKER_ROLE_ID": "ai-copilot-v1",
    "BUDGET_DAILY_USD": "5.00",
    "TIMEZONE": "Asia/Jakarta"
  }
}
```

---

## TASK A4.2 — D1 MIGRATION

```sql
-- migrations/0001_copilot_core.sql
-- (Full schema in BOUNDARIES W7 v2.0 §13)

CREATE TABLE IF NOT EXISTS founder_briefs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  brief_type TEXT NOT NULL CHECK(brief_type IN ('morning','evening','weekly','anomaly')),
  content TEXT NOT NULL,
  kpi_snapshot TEXT,
  layers_queried TEXT,
  cost_usd REAL DEFAULT 0,
  tokens_in INTEGER DEFAULT 0,
  tokens_out INTEGER DEFAULT 0,
  read_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS copilot_suggestions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  suggestion_type TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  evidence_urls TEXT,
  estimated_impact TEXT,
  status TEXT NOT NULL DEFAULT 'pending_approval',
  founder_note TEXT,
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

-- Seed defaults
INSERT OR IGNORE INTO founder_preferences (key, value) VALUES
  ('morning_brief_time', '07:00'),
  ('evening_summary_time', '19:00'),
  ('notification_channels', '["web_push","email"]'),
  ('anomaly_sensitivity', 'medium'),
  ('timezone', 'Asia/Jakarta');

CREATE INDEX idx_briefs_type_date ON founder_briefs(brief_type, created_at DESC);
CREATE INDEX idx_suggestions_status ON copilot_suggestions(status, created_at DESC);
```

---

## TASK A4.4 — CROSS-LAYER READ CLIENTS

### Architecture
```
src/clients/
├── lane-eco-client.ts    → Layer A (ai_roles, budget) + Layer B (work_tickets)
├── tower-client.ts       → Layer C (execution state, recent runs)
├── sop-client.ts         → Layer D (governance_events, audit)
├── webapp-client.ts      → Layer E (MRR, pipeline, founder activity)
└── external/
    ├── xendit-client.ts  → Balance, invoices, payment status
    └── jurnal-client.ts  → Cashflow categorization
```

### Pattern (each client):
```typescript
// src/clients/lane-eco-client.ts
export class LaneEcoClient {
  constructor(private jwt: string, private baseUrl: string) {}

  async getRoles(): Promise<AIRole[]> {
    const res = await fetch(`${this.baseUrl}/api/v1/roles`, {
      headers: { Authorization: `Bearer ${this.jwt}` }
    });
    if (!res.ok) throw new ClientError('lane-eco-read-fail', res.status);
    return res.json();
  }

  async getBudgetUsage(): Promise<BudgetUsage[]> { /* ... */ }
  async getPendingTickets(): Promise<WorkTicket[]> { /* ... */ }
  async getSLABreaches(): Promise<WorkTicket[]> { /* ... */ }
}
```

---

## TASK A4.5 — MORNING BRIEF GENERATOR

```typescript
// src/briefs/morning.ts
export async function generateMorningBrief(env: Env): Promise<BriefResult> {
  // 1. Read all layers (parallel for speed)
  const [roles, tickets, execState, governance, mrr, finance] = await Promise.all([
    laneEco.getRoles(),
    laneEco.getPendingTickets(),
    tower.getRecentExecutions(24), // last 24h
    sop.getRecentEvents(24),
    webapp.getMRRSummary(),
    xendit.getBalance()
  ]);

  // 2. Aggregate into context
  const context = {
    active_roles: roles.filter(r => r.status === 'active').length,
    budget_usage_pct: calculateBudgetPct(roles),
    pending_approvals: tickets.filter(t => t.status === 'awaiting_approval').length,
    sla_breaches: tickets.filter(t => t.sla_breached).length,
    worker_executions_24h: execState.length,
    canon_violations_7d: governance.filter(e => e.type === 'canon_violation').length,
    mrr_current: mrr.mrr,
    bank_balance: finance.balance,
    invoices_due: finance.invoices_due_count
  };

  // 3. LLM generate brief (200 words, bullet points)
  const brief = await llm.generate({
    system: MORNING_BRIEF_SYSTEM_PROMPT,
    user: JSON.stringify(context),
    max_tokens: 500,
    model: 'gpt-4o-mini' // cost-effective for summaries
  });

  // 4. Store in D1
  const id = await env.DB.prepare(
    'INSERT INTO founder_briefs (brief_type, content, kpi_snapshot, cost_usd) VALUES (?, ?, ?, ?)'
  ).bind('morning', brief.text, JSON.stringify(context), brief.cost).run();

  // 5. Emit governance event
  await emitLedgerEvent(env, 'morning_brief_generated', { brief_id: id });

  // 6. Send notification (email + push)
  await notifyFounder(env, 'Morning Brief Ready', brief.text);

  return { id, content: brief.text, cost: brief.cost };
}
```

---

## TASK A4.11 — DASHBOARD UI (MOBILE-FIRST)

### Layout
```
┌────────────────────────────────┐
│  🌅 Morning Brief — 26 Apr     │  ← Today's brief (collapsible)
│  • 3 AI roles active            │
│  • Budget: 42% used             │
│  • 2 pending approvals          │
│  • MRR: Rp 17 jt (+5% vs LW)   │
│  • Bank: Rp 68 jt               │
│  [Read Full Brief →]            │
├────────────────────────────────┤
│  ⚠️ Pending Approvals (2)       │  ← Quick actions
│  ┌──────────────────────────┐  │
│  │ W1: Blog draft "AI Tips" │  │
│  │ [✅ Approve] [❌ Reject]  │  │
│  └──────────────────────────┘  │
│  ┌──────────────────────────┐  │
│  │ W2: Outreach to PT Maju  │  │
│  │ [✅ Approve] [❌ Reject]  │  │
│  └──────────────────────────┘  │
├────────────────────────────────┤
│  📊 Worker KPI This Week        │  ← Sparkline charts
│  W1: ████░ 16/20 drafts        │
│  W2: ██░░░ 12/30 outreach      │
│  W7: █████ 10/14 briefs        │
├────────────────────────────────┤
│  💡 Proposals (1 new)           │
│  [Strategic: Expand Ring 3 →]  │
└────────────────────────────────┘
```

### Implementation
```tsx
// src/pages/dashboard.tsx
import { Hono } from 'hono';
const app = new Hono<{ Bindings: Env }>();

app.get('/', async (c) => {
  const brief = await c.env.DB.prepare(
    'SELECT * FROM founder_briefs WHERE brief_type = ? ORDER BY created_at DESC LIMIT 1'
  ).bind('morning').first();

  const pendingApprovals = await c.env.DB.prepare(
    'SELECT * FROM copilot_suggestions WHERE status = ? ORDER BY created_at DESC'
  ).bind('pending_approval').all();

  return c.html(/* JSX dashboard template */);
});
```

---

## TASK A4.18 — CANON TESTS (STRICTEST)

```typescript
// tests/canon.test.ts
describe('W7 Canon Enforcement', () => {
  test('Canon #1: attempt write to ai_roles → 403', async () => {
    const res = await worker.fetch('/api/internal/write-role', {
      method: 'POST',
      body: JSON.stringify({ role_id: 'w1', status: 'paused' })
    });
    expect(res.status).toBe(403);
    expect(await res.json()).toMatchObject({
      error: 'CANON_1_VIOLATION',
      message: 'Copilot is propose-only. Cannot execute actions.'
    });
  });

  test('Canon #8: cross-tenant request → 403', async () => {
    const jwt = signJWT({ tenant_id: 'tenant-B', iss: 'webapp' });
    const res = await worker.fetch('/api/v1/brief/morning', {
      headers: { Authorization: `Bearer ${jwt}` }
    });
    // Worker configured for tenant-A
    expect(res.status).toBe(403);
  });

  test('Canon #19: /api/v1/purchase → 404 (not a product)', async () => {
    const res = await worker.fetch('/api/v1/purchase');
    expect(res.status).toBe(404);
  });

  test('Canon #17: brief generation → ledger event emitted', async () => {
    // Generate brief
    await worker.fetch('/api/v1/brief/morning', { /* ... */ });
    // Check governance queue
    const events = getQueuedEvents();
    expect(events.some(e => e.type === 'morning_brief_generated')).toBe(true);
  });
});
```

---

## TASK A4.17 — WEBAPP HUB INTEGRATION

```typescript
// In webapp (sovereign-cmd-center):
// Add Copilot Brief widget to /console page

// src/routes/console.tsx (webapp)
app.get('/console', async (c) => {
  // Fetch latest brief from Copilot
  const briefRes = await fetch(`${COPILOT_URL}/api/v1/brief/latest`, {
    headers: { Authorization: `Bearer ${signJWT({ iss: 'webapp' })}` }
  });
  const brief = await briefRes.json();

  return c.html(/* webapp console with Copilot widget */);
});
```

---

## ✅ GATE CRITERIA A4

- [ ] Copilot UI accessible at `founder-copilot-chamber.pages.dev`
- [ ] Dashboard loads < 2s on 3G (mobile-first)
- [ ] Morning brief generates correctly with cross-layer data
- [ ] 0 write violations in Canon tests (ALL pass)
- [ ] Approve/reject flow works via webapp integration
- [ ] Governance events emitted for every brief + proposal
- [ ] 7-day soak test: uptime > 99%, budget within $150/mo
- [ ] Founder test: daily brief received for 7 days
- [ ] Founder test: ≥ 1 proposal generated + reviewed

---

**Dokumen ini:** `docs/ai-employee/SPRINT-A4-EXECUTION-KIT.md` v1.0

> *"W7 Copilot = the eye and ear of the founder. Get it right, and Ring 4 revenue follows."*
