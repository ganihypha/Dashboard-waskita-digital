# 📊 DOC 20 — MONITORING & OBSERVABILITY GUIDE · 7 AI EMPLOYEE WORKERS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi Dokumen:** 2.0 · 26 April 2026 (Session 8 — Deep Enhanced from v1.0)
**Basis:** DOC 12 §10 · DOC 15 §12 · DOC 16 Sprint A8 · DOC 24 Cost Model

> *Panduan lengkap observability: SLO definitions, health check, alerting, budget monitoring, KPI tracking, cost attribution, Cloudflare Workers real telemetry code, log aggregation, dashboard design — untuk 7 AI Employee worker repos.*

---

## 📑 DAFTAR ISI

1. Observability Architecture
2. SLO Definitions (Service Level Objectives)
3. Metrics Definition per Worker
4. Alerting Rules & Thresholds
5. Budget Monitoring Dashboard
6. Cost Attribution per Worker per Tenant
7. KPI Tracking per Worker
8. Cloudflare Workers Real Telemetry Implementation
9. Log Aggregation Strategy
10. Sentry Error Tracking Setup
11. Custom Founder Dashboard (webapp)
12. Operational Runbook Quick Reference

---

## 1. OBSERVABILITY ARCHITECTURE

### 1.1. Three Pillars

```
┌──────────────────────────────────────────────────────┐
│  METRICS (quantitative)                               │
│  → Cloudflare Analytics (request rate, latency)       │
│  → Custom counters (budget burn, tool calls)          │
│  → KPI aggregates (drafts/week, accept rate)          │
├──────────────────────────────────────────────────────┤
│  LOGS (qualitative)                                   │
│  → Cloudflare Workers Logs (structured JSON)          │
│  → D1 execution_log (per-request detail)              │
│  → R2 evidence (raw prompts + outputs)                │
├──────────────────────────────────────────────────────┤
│  TRACES (flow)                                        │
│  → Governance events chain (ticket → execution → done)│
│  → X-Request-ID propagation across services           │
│  → Parent-child event linking in Layer D              │
└──────────────────────────────────────────────────────┘
```

### 1.2. Tool Stack per Fase

| Fase | Metrics | Logs | Traces | Alerting |
|---|---|---|---|---|
| F2 (Jul–Sep 2026) | Cloudflare Analytics | `console.log` (structured JSON) | X-Request-ID header | Sentry + Slack webhook |
| F3 (Okt 2026–Jan 2027) | Custom D1 counters + CF Analytics | Cloudflare Logpush (R2) | Governance event chain | Sentry + PagerDuty |
| F4+ (Feb 2027+) | Grafana Cloud (via CF Logpush) | Centralized (Grafana Loki) | OpenTelemetry (optional) | PagerDuty + SMS |

---

## 2. SLO DEFINITIONS (SERVICE LEVEL OBJECTIVES)

### 2.1. Per-Worker SLO

| SLO | Target | Measurement Window | Consequence if Breached |
|---|---|---|---|
| **Availability** | ≥ 99.5% uptime | 7-day rolling | P1 alert, investigate root cause |
| **Latency (p50)** | ≤ 2s (simple tasks) | 24h rolling | Review Worker performance |
| **Latency (p95)** | ≤ 15s (LLM tasks) | 24h rolling | P2 alert if sustained 1h |
| **Latency (p99)** | ≤ 30s (complex LLM + tools) | 24h rolling | P1 alert, check LLM provider |
| **Error Rate** | ≤ 2% (non-budget errors) | 24h rolling | P1 alert if > 5% for 10 min |
| **Canon Compliance** | 100% (0 violations) | Always | P0 alert, pause worker |
| **Budget Compliance** | ≤ 100% daily limit | Daily | Auto-pause at 100% |
| **Ledger Completeness** | 100% events emitted | Per-execution | P0 alert if miss |

### 2.2. Composite SLO: "Workforce Health Score"

```typescript
// Calculated daily, displayed on founder dashboard
function calculateWorkforceHealthScore(workers: WorkerMetrics[]): number {
  const scores = workers.map(w => {
    const availability = w.uptime_pct >= 99.5 ? 25 : (w.uptime_pct / 99.5) * 25;
    const latency = w.p95_ms <= 15000 ? 25 : Math.max(0, 25 - ((w.p95_ms - 15000) / 1000));
    const errorRate = w.error_rate_pct <= 2 ? 25 : Math.max(0, 25 - (w.error_rate_pct * 5));
    const canonCompliance = w.canon_violations === 0 ? 25 : 0;
    return availability + latency + errorRate + canonCompliance;
  });
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}
// Score: 90-100 = 🟢 Healthy, 70-89 = 🟡 Warning, <70 = 🔴 Critical
```

---

## 3. METRICS DEFINITION PER WORKER

### 3.1. Universal Metrics (All 7 Workers)

| Metric | Type | Unit | Source |
|---|---|---|---|
| `worker_request_total` | Counter | count | CF Analytics |
| `worker_request_duration_ms` | Histogram | ms | CF Analytics + custom |
| `worker_error_rate` | Gauge | % | CF Analytics |
| `worker_budget_daily_usd` | Gauge | USD | D1 budget_usage |
| `worker_budget_monthly_usd` | Gauge | USD | D1 budget_usage |
| `worker_tokens_in_total` | Counter | tokens | D1 execution |
| `worker_tokens_out_total` | Counter | tokens | D1 execution |
| `worker_tool_calls_total` | Counter | count | D1 execution |
| `worker_tool_forbidden_attempts` | Counter | count | D1 + Sentry |
| `worker_governance_events_emitted` | Counter | count | D1 |
| `worker_approval_pending_count` | Gauge | count | D1 approval_queue |
| `worker_canon_violations` | Counter | count | Sentry |

### 3.2. Per-Worker Specific Metrics

| Worker | Unique Metric | Target |
|---|---|---|
| W1 Growth | `drafts_generated_per_week` | ≥ 20 per tenant |
| W1 Growth | `draft_accept_rate` | ≥ 70% |
| W2 SDR | `outreach_sent_per_week` | ≥ 30 per tenant |
| W2 SDR | `reply_rate` | ≥ 5% |
| W3 Support | `auto_resolve_rate` | ≥ 60% |
| W3 Support | `first_response_under_2h` | ≥ 80% |
| W3 Support | `pii_incidents` | **0** (zero tolerance) |
| W4 Finance | `invoice_accuracy_rate` | 100% (no errors) |
| W4 Finance | `financial_write_attempts` | **0** (zero tolerance) |
| W5 Research | `digests_per_week` | ≥ 7 (daily) |
| W5 Research | `competitor_alerts_per_week` | ≥ 5 |
| W6 QA | `release_notes_accuracy` | ≥ 90% |
| W6 QA | `p1_detection_time_min` | ≤ 5 min |
| W7 Copilot | `briefs_per_week` | ≥ 14 (2x/day) |
| W7 Copilot | `proposal_accept_rate` | ≥ 50% |

---

## 4. ALERTING RULES & THRESHOLDS

### 4.1. P0 (Critical) — Founder Immediate Alert

| Rule | Condition | Channel | Auto-Action |
|---|---|---|---|
| Worker unreachable | `/health` no response > 2 min | Push + SMS + Slack | Pause dispatch |
| Ledger emission fail | `governance_events_emitted = 0` for > 10 min | Push + Slack | Pause ALL workers |
| Canon violation detected | `canon_violations > 0` | Push + Email + Slack | Pause affected worker |
| Cross-tenant access | `tenant_mismatch > 0` | Push + SMS | Pause ALL + rotate JWT |
| Budget 200% overshoot | `daily_cost > 2× limit` | Push + Slack | Hard stop worker |
| Financial write attempt (W4) | `financial_write_attempts > 0` | Push + SMS + Slack | Pause W4 + investigate |

### 4.2. P1 (High) — Alert within 1 Hour

| Rule | Condition | Channel |
|---|---|---|
| Worker p95 > 30s | Sustained 5 min | Slack |
| Budget > 85% daily | `daily_cost > 0.85 × limit` | Slack + Email |
| Error rate > 10% | Sustained 10 min | Sentry + Slack |
| Approval queue > 20 items | Pending approvals backlog | Push notification |
| Tool forbidden attempt | `tool_forbidden > 0` | Sentry + Slack |
| PII incident (W3) | `pii_incidents > 0` | Push + Email |

### 4.3. P2/P3 (Medium/Low) — Daily Summary

| Rule | Condition | Channel |
|---|---|---|
| KPI below target | Weekly KPI < threshold | Weekly email digest |
| Budget > 50% daily | `daily_cost > 0.5 × limit` | Daily dashboard |
| Execution retry count > 5 | Cumulative per day | Daily summary |
| SLO trending down | 3-day average declining | Weekly report |

---

## 5. BUDGET MONITORING DASHBOARD

### 5.1. Budget Dashboard Data Model

```sql
-- View: daily budget summary per worker
SELECT
  role_id,
  usage_date,
  SUM(cost_usd) as total_cost_usd,
  SUM(tokens_in) as total_tokens_in,
  SUM(tokens_out) as total_tokens_out,
  SUM(tool_calls) as total_tool_calls,
  (SELECT budget_daily_usd FROM ai_roles WHERE id = bu.role_id) as daily_limit,
  ROUND(SUM(cost_usd) * 100.0 / (SELECT budget_daily_usd FROM ai_roles WHERE id = bu.role_id), 1) as usage_pct
FROM budget_usage bu
WHERE usage_date = date('now')
GROUP BY role_id;
```

### 5.2. Budget Dashboard Components (webapp)

```
┌────────────────────────────────────────────────┐
│  💰 AI WORKFORCE BUDGET — Today                 │
├────────────────────────────────────────────────┤
│  W1 Growth   ████████░░ $2.40/$3.00 (80%) ⚠️   │
│  W2 SDR      █████░░░░░ $1.50/$3.00 (50%)      │
│  W3 Support  ███░░░░░░░ $0.45/$1.50 (30%)      │
│  W4 Finance  █░░░░░░░░░ $0.20/$2.00 (10%)      │
│  W5 Research ██████░░░░ $1.80/$3.00 (60%)      │
│  W6 QA       ░░░░░░░░░░ $0.00/$2.00 (0%)       │
│  W7 Copilot  ████░░░░░░ $2.00/$5.00 (40%)      │
├────────────────────────────────────────────────┤
│  TOTAL TODAY: $8.35/$19.50 (42.8%)             │
│  MTD:         $156.20/$585.00 (26.7%)          │
└────────────────────────────────────────────────┘
```

---

## 6. COST ATTRIBUTION PER WORKER PER TENANT

### 6.1. Cost Attribution Formula

```typescript
// Per-tenant per-worker cost calculation (for invoicing & DOC 24 margin tracking)
interface CostAttribution {
  tenant_id: string;
  worker_id: string;
  period: string; // YYYY-MM
  llm_cost_usd: number;     // LLM API calls cost
  tool_cost_usd: number;    // External tool API costs (Serper, etc.)
  infra_cost_usd: number;   // Cloudflare Workers compute (free tier: $0)
  total_cost_usd: number;
  request_count: number;
  revenue_idr: number;      // From Ring pricing
  margin_pct: number;       // (revenue - cost) / revenue × 100
}

function calculateCostAttribution(
  executions: WorkerExecution[],
  revenueConfig: RingPricing
): CostAttribution {
  const llmCost = executions.reduce((sum, e) => sum + e.llm_cost, 0);
  const toolCost = executions.reduce((sum, e) => sum + e.tool_cost, 0);
  const infraCost = 0; // Free tier Fase 1-2
  const total = llmCost + toolCost + infraCost;
  const revenueUsd = revenueConfig.monthly_idr / 16000; // IDR → USD

  return {
    llm_cost_usd: llmCost,
    tool_cost_usd: toolCost,
    infra_cost_usd: infraCost,
    total_cost_usd: total,
    request_count: executions.length,
    revenue_idr: revenueConfig.monthly_idr,
    margin_pct: ((revenueUsd - total) / revenueUsd) * 100
  };
}
```

### 6.2. Monthly Cost Report Template

```
┌─────────────────────────────────────────────────────┐
│  📊 COST ATTRIBUTION — October 2026                  │
│  Tenant: PT Example Corp (Ring 3)                    │
├─────────────────────────────────────────────────────┤
│  Worker    │ Requests │ LLM Cost │ Tool Cost │ Total │
│  ──────────┼──────────┼──────────┼───────────┼─────  │
│  W1 Growth │     120  │  $18.00  │    $2.40  │ $20.4 │
│  W2 SDR    │      85  │  $12.75  │    $1.70  │ $14.5 │
│  W3 Support│     340  │   $5.10  │    $0.00  │  $5.1 │
│  ──────────┼──────────┼──────────┼───────────┼─────  │
│  TOTAL     │     545  │  $35.85  │    $4.10  │ $40.0 │
├─────────────────────────────────────────────────────┤
│  Revenue: Rp 8,500,000 (~$531)                       │
│  Cost:    $40.0 (~Rp 640,000)                        │
│  Margin:  92.5% ✅ (target: >91%)                    │
└─────────────────────────────────────────────────────┘
```

---

## 7. KPI TRACKING PER WORKER

*(Same as v1.0 §5 — retained)*

### 7.1. KPI Dashboard (Weekly View)

| Worker | KPI | Target | Actual | Status |
|---|---|---|---|---|
| W1 Growth | Drafts/week | 20 | — | 🔲 Not started |
| W1 Growth | Accept rate | 70% | — | 🔲 |
| W2 SDR | Outreach/week | 30 | — | 🔲 |
| W2 SDR | Reply rate | 5% | — | 🔲 |
| W3 Support | Auto-resolve | 60% | — | 🔲 |
| W3 Support | < 2h first response | 80% | — | 🔲 |
| W4 Finance | Invoice accuracy | 100% | — | 🔲 |
| W5 Research | Digests/week | 7 | — | 🔲 |
| W6 QA | P1 detection < 5min | 100% | — | 🔲 |
| W7 Copilot | Brief/week | 14 | — | 🔲 |
| W7 Copilot | Proposal accept | 50% | — | 🔲 |

---

## 8. CLOUDFLARE WORKERS REAL TELEMETRY IMPLEMENTATION

### 8.1. Middleware: Telemetry Wrapper

```typescript
// src/middleware/telemetry.ts
// Drop-in middleware for ALL 7 workers

import { Hono, Context, Next } from 'hono';

interface TelemetryData {
  request_id: string;
  worker_id: string;
  tenant_id: string;
  start_time: number;
  duration_ms: number;
  status_code: number;
  cost_usd: number;
  tokens_in: number;
  tokens_out: number;
  tool_calls: string[];
  canon_checks_passed: boolean;
  error_code?: string;
}

export function telemetryMiddleware(workerId: string) {
  return async (c: Context, next: Next) => {
    const startTime = performance.now();
    const requestId = c.req.header('X-Request-ID') || crypto.randomUUID();

    // Set request ID for downstream
    c.set('requestId', requestId);
    c.header('X-Request-ID', requestId);

    try {
      await next();
    } finally {
      const duration = Math.round(performance.now() - startTime);
      const telemetry: TelemetryData = {
        request_id: requestId,
        worker_id: workerId,
        tenant_id: c.get('tenantId') || 'unknown',
        start_time: Date.now() - duration,
        duration_ms: duration,
        status_code: c.res.status,
        cost_usd: c.get('executionCost') || 0,
        tokens_in: c.get('tokensIn') || 0,
        tokens_out: c.get('tokensOut') || 0,
        tool_calls: c.get('toolCalls') || [],
        canon_checks_passed: c.get('canonPassed') ?? true,
        error_code: c.get('errorCode'),
      };

      // Emit structured log (Cloudflare Dashboard visible)
      console.log(JSON.stringify({
        level: telemetry.error_code ? 'error' : 'info',
        ...telemetry,
        timestamp: new Date().toISOString(),
      }));

      // Async: store in D1 (non-blocking)
      c.executionCtx.waitUntil(
        storeExecution(c.env.DB, telemetry)
      );
    }
  };
}

async function storeExecution(db: D1Database, t: TelemetryData) {
  await db.prepare(`
    INSERT INTO worker_executions
    (request_id, worker_id, tenant_id, duration_ms, status_code,
     cost_usd, tokens_in, tokens_out, tool_calls, canon_passed, error_code)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    t.request_id, t.worker_id, t.tenant_id, t.duration_ms, t.status_code,
    t.cost_usd, t.tokens_in, t.tokens_out,
    JSON.stringify(t.tool_calls), t.canon_checks_passed ? 1 : 0, t.error_code
  ).run();
}
```

### 8.2. Health Check Endpoint

```typescript
// src/handlers/health.ts
// Standard health check for ALL workers

export async function healthHandler(c: Context) {
  const startTime = performance.now();
  const checks: Record<string, boolean> = {};

  // Check D1 connectivity
  try {
    await c.env.DB.prepare('SELECT 1').first();
    checks.d1 = true;
  } catch { checks.d1 = false; }

  // Check KV connectivity
  try {
    await c.env.KV.get('health-check');
    checks.kv = true;
  } catch { checks.kv = false; }

  const allHealthy = Object.values(checks).every(v => v);
  const duration = Math.round(performance.now() - startTime);

  return c.json({
    status: allHealthy ? 'healthy' : 'degraded',
    worker_id: c.env.WORKER_ROLE_ID,
    uptime: true,
    checks,
    duration_ms: duration,
    timestamp: new Date().toISOString(),
    version: c.env.VERSION || '0.1.0',
  }, allHealthy ? 200 : 503);
}
```

### 8.3. Budget Enforcement Middleware

```typescript
// src/middleware/budget.ts
export async function budgetCheckMiddleware(c: Context, next: Next) {
  const roleId = c.env.WORKER_ROLE_ID;
  const dailyLimit = parseFloat(c.env.BUDGET_DAILY_USD);

  // Check current daily usage
  const usage = await c.env.DB.prepare(`
    SELECT COALESCE(SUM(cost_usd), 0) as total
    FROM worker_executions
    WHERE worker_id = ? AND date(created_at) = date('now')
  `).bind(roleId).first<{ total: number }>();

  if (usage && usage.total >= dailyLimit) {
    return c.json({
      error: 'BUDGET_EXCEEDED',
      message: `Daily budget $${dailyLimit} exhausted. Used: $${usage.total.toFixed(2)}`,
      retry_after: 'tomorrow 00:00 UTC'
    }, 429);
  }

  // Estimate this request cost and check if it would exceed
  const estimatedCost = parseFloat(c.env.PER_REQUEST_MAX_USD || '0.10');
  if (usage && (usage.total + estimatedCost) > dailyLimit * 1.1) {
    // Allow 10% buffer, but warn
    c.set('budgetWarning', true);
  }

  await next();
}
```

---

## 9. LOG AGGREGATION STRATEGY

### 9.1. Structured Log Format (All Workers)

```typescript
// Every worker execution emits structured JSON log
const logEntry = {
  timestamp: new Date().toISOString(),
  level: 'info' | 'warn' | 'error',
  worker: 'ai-growth-op-v1',
  request_id: req.request_id,
  tenant_id: req.tenant_id,
  ticket_id: req.ticket_id,
  action: req.action,
  task_type: req.payload.task_type,
  duration_ms: performance.now() - startTime,
  cost_usd: totalCost,
  tokens_in: tokensIn,
  tokens_out: tokensOut,
  tool_calls: toolCallsSummary,
  status: result.status,
  ledger_events: result.ledger_event_ids.length,
  error_code: result.error?.code,
  canon_checks_passed: true,
}
console.log(JSON.stringify(logEntry))
```

### 9.2. Log Retention

| Log Type | Retention | Storage |
|---|---|---|
| Console logs (Workers) | 7 hari | Cloudflare Dashboard |
| Execution logs (D1) | 90 hari | Worker D1 |
| Evidence (R2) | 180 hari (W4: 7 tahun) | R2 per-worker |
| Governance events | 2 tahun (W4: 7 tahun) | Layer D (D1 + R2 archive) |

---

## 10. SENTRY ERROR TRACKING SETUP

### 10.1. Per-Worker Sentry Configuration

```typescript
// src/sentry.ts — Sentry for Cloudflare Workers
import { Toucan } from 'toucan-js';

export function initSentry(env: Env, ctx: ExecutionContext): Toucan {
  return new Toucan({
    dsn: env.SENTRY_DSN,
    context: ctx,
    environment: env.ENVIRONMENT || 'production',
    release: env.VERSION || '0.1.0',
    requestDataOptions: {
      allowedHeaders: ['X-Request-ID', 'Authorization'],
      allowedSearchParams: /(.*)/,
    },
  });
}
```

### 10.2. Sentry Alert Rules

| Rule | Condition | Action |
|---|---|---|
| Canon violation | tag: `canon_violation` | P0 Slack + Email |
| Budget exceeded | tag: `budget_exceeded` | P1 Slack |
| LLM provider error | tag: `llm_error` | P2 Sentry dashboard |
| Unauthorized access | tag: `auth_failure` | P1 Email |

---

## 11. CUSTOM FOUNDER DASHBOARD (WEBAPP)

### 11.1. Dashboard Layout

```
┌────────────────────────────────────────────────────────┐
│  🏠 SOVEREIGN WORKFORCE HEALTH — Live                    │
├────────────────────────────────────────────────────────┤
│  Health Score: 94/100 🟢                                │
│                                                         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐        │
│  │ W1 🟢│ │ W2 🟢│ │ W3 🟡│ │ W4 🟢│ │ W5 🟢│        │
│  │99.8% │ │99.5% │ │98.2% │ │99.9% │ │99.7% │        │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘        │
│  ┌──────┐ ┌──────┐                                     │
│  │ W6 🟢│ │ W7 🟢│  ← Click to see per-worker detail  │
│  │99.9% │ │99.5% │                                     │
│  └──────┘ └──────┘                                     │
├────────────────────────────────────────────────────────┤
│  📊 Budget: $8.35/$19.50 (42.8%) ██████████░░░░░░░░   │
│  📈 MRR: Rp 13,5 jt (+5% vs last month)               │
│  ⚠️ Alerts: 0 P0, 1 P1 (W3 response time > 2s)       │
│  ✅ Canon: 0 violations (7-day)                         │
└────────────────────────────────────────────────────────┘
```

---

## 12. OPERATIONAL RUNBOOK QUICK REFERENCE

### 12.1. Common Operations

| Task | Command |
|---|---|
| Check worker health | `curl https://ai-growth-operator.workers.dev/health` |
| View budget usage | `wrangler d1 execute worker-growth-production --command="SELECT * FROM budget_usage WHERE usage_date = date('now')"` |
| Pause a worker | `curl -X POST .../api/v1/pause -H "Authorization: Bearer $JWT"` |
| View recent executions | `wrangler d1 execute ... --command="SELECT id, status, cost_usd FROM worker_executions ORDER BY started_at DESC LIMIT 10"` |
| Check pending approvals | `wrangler d1 execute ... --command="SELECT * FROM approval_queue WHERE status='pending'"` |
| View governance events | `wrangler d1 execute sovereign-os-production --command="SELECT * FROM governance_events ORDER BY created_at DESC LIMIT 20"` |

### 12.2. Troubleshooting Flowchart

```
Worker not responding?
├─ Check /health → 200? → Worker OK, check caller
├─ Check /health → 503? → Worker degraded → check D1/KV
├─ Check /health → timeout? → CF issue → check status.cloudflare.com
└─ No route? → Deployment failed → npm run deploy

Budget exceeded?
├─ Check budget_usage → over limit? → wait for daily reset (00:00 UTC)
├─ Unexpected spike? → check last 10 executions for anomaly
└─ Repeated? → adjust budget in Layer A (ai_roles table)

Canon violation alert?
├─ Which canon? → check Sentry event details
├─ #19 violation? → unauthorized caller → rotate JWT immediately
├─ #8 violation? → cross-tenant → P0 incident response
└─ #17 violation? → ledger fail → check SOP /health
```

---

**Status Dokumen:** ✅ v2.0 · 26 April 2026 · Session 8 — Deep Enhanced
**Dokumen ini:** `docs/ai-employee/DOC-20-MONITORING-OBSERVABILITY-GUIDE.md` v2.0

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Apa yang tidak diukur, tidak dikelola. Apa yang tidak dilog, tidak terjadi. Apa yang tidak di-SLO, tidak terjamin.*
