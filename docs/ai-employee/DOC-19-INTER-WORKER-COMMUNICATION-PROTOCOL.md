# 🔗 DOC 19 — INTER-WORKER COMMUNICATION PROTOCOL

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi Dokumen:** 1.0 · 25 April 2026
**Basis:** DOC 12 §5–§7 · DOC 15 §7 · DOC 17 §1.5

> *Protokol komunikasi antar 7 worker dan 4 repo existing: JWT signing, Queue contract, handoff protocol, retry logic, idempotency, error propagation.*

---

## 📑 DAFTAR ISI

1. Communication Topology
2. HTTP Contract (Synchronous)
3. Queue Contract (Asynchronous — Fase 3)
4. JWT Signing & Verification Protocol
5. Handoff Protocol (Worker-to-Worker via Tower)
6. Retry & Idempotency
7. Error Propagation Chain
8. Rate Limiting & Back-Pressure
9. Request/Response Schema (OpenAPI-style)
10. Health Check Protocol
11. Service Discovery

---

## 1. COMMUNICATION TOPOLOGY

### 1.1. Direct vs Indirect Communication

**ATURAN UTAMA:** Worker TIDAK PERNAH memanggil worker lain secara langsung. Semua komunikasi melalui Tower (sovereign-ecosystem) atau Queue.

```
DILARANG:
  W1 Growth ──HTTP──→ W5 Research     ← Canon #6 VIOLATION

DIIZINKAN:
  W1 Growth ──result──→ Tower ──dispatch──→ W5 Research
  W7 Copilot ──read──→ Layer A/B/D (via signed JWT, read-only)
```

### 1.2. Communication Matrix

| From \ To | Tower | Lane-eco | webapp | SOP | W1–W6 | W7 Copilot |
|---|---|---|---|---|---|---|
| **Tower** | — | read tickets | notify | — | dispatch | dispatch |
| **Lane-eco** | — | — | — | ledger write | — | — |
| **webapp** | create ticket | — | — | read ledger | — | read brief |
| **SOP** | — | — | — | — | — | — |
| **W1–W6** | return result | — | — | emit ledger | ❌ NEVER | ❌ NEVER |
| **W7 Copilot** | — | read roles | — | read ledger | ❌ NEVER | — |

### 1.3. Protocol per Communication Type

| Type | Protocol | Auth | Latency Budget |
|---|---|---|---|
| Tower → Worker dispatch | HTTP POST | JWT (5 min TTL) | < 30s (sync), < 60s (async) |
| Worker → SOP ledger emit | HTTP POST (F2) / Queue (F3) | JWT (5 min TTL) | < 5s |
| W7 → Layer A read | HTTP GET | JWT (5 min TTL) | < 2s |
| W7 → Layer B read | HTTP GET | JWT | < 2s |
| W7 → Layer D read | HTTP GET | JWT | < 3s |
| webapp → Tower ticket create | HTTP POST | Session JWT | < 1s |
| Tower → webapp notify | SSE / webhook | JWT | < 500ms |

---

## 2. HTTP CONTRACT (SYNCHRONOUS)

### 2.1. Standard Request Headers

```http
POST /api/v1/execute HTTP/1.1
Host: ai-growth-operator.pages.dev
Authorization: Bearer <tower-signed-jwt>
Content-Type: application/json
X-Request-ID: <uuid-v4>
X-Caller-Repo: sovereign-ecosystem
X-Caller-Ring: 3
X-Tenant-ID: <tenant-id>
X-Idempotency-Key: <request_id>
```

### 2.2. Standard Response Headers

```http
HTTP/1.1 200 OK
Content-Type: application/json
X-Request-ID: <same-uuid>
X-Worker-ID: ai-growth-op-v1
X-Worker-Version: 0.1.0
X-Cost-USD: 0.042
X-Ledger-Events: evt-001,evt-002
X-Processing-Time-Ms: 12500
```

### 2.3. Standard Error Response

```json
{
  "error": {
    "code": "WORKER_BUDGET_EXCEEDED",
    "message": "Daily budget limit of $3.00 exceeded. Current usage: $3.02",
    "retryable": false,
    "canon_ref": "#16",
    "worker": "ai-growth-op-v1",
    "request_id": "req-xxx"
  }
}
```

### 2.4. Error Code Registry

| Code | HTTP Status | Retryable | Description |
|---|---|---|---|
| `WORKER_OK` | 200 | — | Sukses |
| `WORKER_ACCEPTED` | 202 | — | Async processing started |
| `WORKER_AWAITING_APPROVAL` | 200 | — | Output ready, menunggu human approval |
| `WORKER_INVALID_JWT` | 401 | NO | JWT tidak valid atau expired |
| `WORKER_UNAUTHORIZED_CALLER` | 403 | NO | Canon #19: caller bukan di allowlist |
| `WORKER_TENANT_MISMATCH` | 403 | NO | Canon #8: tenant_id JWT ≠ request |
| `WORKER_BUDGET_EXCEEDED` | 429 | NO | Budget harian/bulanan habis |
| `WORKER_TOOL_FORBIDDEN` | 422 | NO | LLM mencoba pakai tool yang dilarang |
| `WORKER_LLM_TIMEOUT` | 504 | YES (max 2×) | LLM provider timeout |
| `WORKER_LLM_ERROR` | 502 | YES (max 2×) | LLM provider error |
| `WORKER_LEDGER_FAILED` | 500 | YES (queue) | Canon #17: tidak bisa emit ledger |
| `WORKER_PAUSED` | 503 | NO | Worker dalam status pause |
| `WORKER_RATE_LIMITED` | 429 | YES (backoff) | Terlalu banyak request |
| `WORKER_INTERNAL_ERROR` | 500 | YES (max 1×) | Unexpected error |

---

## 3. QUEUE CONTRACT (ASYNCHRONOUS — FASE 3)

### 3.1. Cloudflare Queue Topology

```
sovereign-governance-events (Queue)
  Producers: W1, W2, W3, W4, W5, W6, W7
  Consumer: sovereign-os-platform (Layer D)

sovereign-work-dispatch (Queue) — Fase 3
  Producer: Lane-eco (after ticket creation)
  Consumer: sovereign-ecosystem (Tower)

sovereign-approval-notify (Queue) — Fase 3
  Producer: Workers (on awaiting_approval)
  Consumer: webapp (push notification to founder)
```

### 3.2. Queue Message Schema

```typescript
// Governance Event Message
interface GovernanceQueueMessage {
  event_id: string              // UUID v4
  event_type: EventType
  actor: string                 // 'ai:ai-growth-op-v1-tenant-abc'
  tenant_id: string
  related_ticket_id?: string
  tool_used?: string
  cost_usd: number
  input_hash?: string           // SHA256 of input
  output_hash?: string          // SHA256 of output
  evidence_url?: string         // R2 URL
  payload_summary: Record<string, unknown>
  human_confirmed?: boolean
  timestamp: string             // ISO 8601
}
```

### 3.3. Dead Letter Queue (DLQ)

```
sovereign-governance-events-dlq
  Trigger: 3× retry failure
  Retention: 7 hari
  Alert: Sentry + founder push notification
  Manual resolution: founder review + replay
```

---

## 4. JWT SIGNING & VERIFICATION PROTOCOL

### 4.1. JWT Lifecycle

```
[Tower]                    [Worker]                  [KV Cache]
   │                          │                         │
   ├─ Sign JWT (5min TTL) ──→│                         │
   │                          ├─ Verify signature      │
   │                          ├─ Check exp > now       │
   │                          ├─ Check iss allowlist   │
   │                          ├─ Check jti in KV ─────→│ (miss = OK)
   │                          ├─ Store jti in KV ─────→│ (TTL=5min)
   │                          ├─ Execute task          │
   │                          ├─ Return result ───────→│
   │←─ WorkerResponse ────────│                         │
```

### 4.2. Verification Code Pattern

```typescript
import { verify } from 'hono/jwt'

async function validateWorkerJWT(c: Context): Promise<WorkerJWT | null> {
  const auth = c.req.header('Authorization')
  if (!auth?.startsWith('Bearer ')) return null

  const token = auth.slice(7)

  try {
    // 1. Verify signature
    const payload = await verify(token, c.env.TOWER_JWT_SECRET) as WorkerJWT

    // 2. Check issuer (Canon #19)
    const ALLOWED = ['sovereign-ecosystem', 'lane-eco-budget-control',
                     'sovereign-cmd-center', 'sovereign-os-platform']
    if (!ALLOWED.includes(payload.iss)) return null

    // 3. Check replay (idempotency)
    const cached = await c.env.KV.get(`jwt:${payload.jti}`)
    if (cached) return null  // replay attack
    await c.env.KV.put(`jwt:${payload.jti}`, '1', { expirationTtl: 300 })

    // 4. Check tenant_id (Canon #8)
    if (!payload.tenant_id) return null

    return payload
  } catch {
    return null
  }
}
```

---

## 5. HANDOFF PROTOCOL (WORKER-TO-WORKER VIA TOWER)

### 5.1. Handoff Scenario

Contoh: W2 SDR selesai prospect research → perlu W1 Growth buat draft konten follow-up.

```
[W2 SDR]                 [Tower]                [W1 Growth]
   │                        │                       │
   ├─ return result ───────→│                       │
   │  (suggest_followup:    │                       │
   │   "create content      │                       │
   │    for prospect X")    │                       │
   │                        ├─ create ticket ──────→│
   │                        │  (auto-generated,     │
   │                        │   linked to original) │
   │                        │                       ├─ execute
   │                        │                       ├─ return draft
   │                        │←──────────────────────│
   │                        ├─ notify webapp ──────→[webapp]
```

### 5.2. Handoff Message Schema

```typescript
interface WorkerHandoffSuggestion {
  suggest_handoff: true
  target_role: string          // 'ai-growth-op-v1'
  task_type: string            // 'followup_content'
  context: Record<string, unknown>  // data from current worker
  urgency: 'normal' | 'high'
  reason: string               // "Prospect engaged, need follow-up content"
}
```

### 5.3. Rules

1. Worker TIDAK membuat ticket sendiri — hanya **suggest** ke Tower.
2. Tower memvalidasi handoff sebelum create ticket.
3. Handoff chain max depth = 3 (prevent infinite loops).
4. Setiap handoff = governance event baru (Canon #17).

---

## 6. RETRY & IDEMPOTENCY

### 6.1. Retry Policy per Error

| Error | Retry? | Max Attempts | Backoff | After Max |
|---|---|---|---|---|
| LLM Timeout (504) | YES | 2 | Exponential (2s, 4s) | Return error to Tower |
| LLM Error (502) | YES | 2 | Exponential (2s, 4s) | Return error to Tower |
| Ledger Emit Fail | YES | 3 | Linear (1s, 2s, 3s) | **ABORT execution** (Canon #17) |
| Worker Internal | YES | 1 | Immediate | Return error to Tower |
| Auth/Budget/Canon | NO | 0 | — | Return error immediately |

### 6.2. Idempotency Implementation

```typescript
async function ensureIdempotent(c: Context, requestId: string) {
  // Check KV cache for previous result
  const cached = await c.env.KV.get(`response:${requestId}`)
  if (cached) {
    return JSON.parse(cached) as WorkerResponse  // return cached
  }
  return null  // proceed with execution
}

async function cacheResponse(c: Context, requestId: string, response: WorkerResponse) {
  await c.env.KV.put(`response:${requestId}`, JSON.stringify(response), {
    expirationTtl: 3600  // 1 hour
  })
}
```

---

## 7. ERROR PROPAGATION CHAIN

### 7.1. Error Flow

```
[Worker Error]
    │
    ├─ Log to worker D1 (execution_log)
    ├─ Emit governance_event (event_type: 'agent_action', status: 'failed')
    ├─ Return WorkerResponse { error: {...}, ledger_event_ids: [...] }
    │
    ▼
[Tower receives error]
    │
    ├─ Update work_tickets status = 'failed'
    ├─ Check retry policy → retry if eligible
    ├─ If max retries → escalate to founder
    │
    ▼
[webapp notification]
    │
    ├─ Push notification: "Task failed: [reason]"
    ├─ Founder reviews in console
    └─ Manual retry or dismiss
```

---

## 8. RATE LIMITING & BACK-PRESSURE

### 8.1. Rate Limits per Worker

| Worker | Max req/min | Max req/hour | Max concurrent | Burst |
|---|---|---|---|---|
| W1 Growth | 10 | 200 | 3 | 5 |
| W2 SDR | 10 | 200 | 3 | 5 |
| W3 Support | 20 | 500 | 5 | 10 |
| W4 Finance | 5 | 50 | 2 | 3 |
| W5 Research | 5 | 50 | 2 | 3 |
| W6 QA | 5 | 50 | 2 | 3 |
| W7 Copilot | 10 | 100 | 3 | 5 |

### 8.2. Back-Pressure Signal

Jika worker overloaded, return `HTTP 429` dengan header:

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
X-Rate-Limit-Remaining: 0
X-Rate-Limit-Reset: 1714038000
```

Tower harus respect `Retry-After` dan tidak re-dispatch sampai cooldown.

---

## 9. HEALTH CHECK PROTOCOL

### 9.1. Standard Health Response

```json
// GET /health (no auth required)
{
  "status": "ok",
  "worker": "ai-growth-op-v1",
  "version": "0.1.0",
  "uptime_ms": 3600000,
  "dependencies": {
    "d1": "ok",
    "kv": "ok",
    "r2": "ok",
    "llm_provider": "ok"
  },
  "budget_today_usd": {
    "used": 1.50,
    "limit": 3.00,
    "remaining": 1.50
  },
  "last_execution_at": "2026-07-15T08:00:00Z",
  "active_executions": 1,
  "canon_19_status": "enforced"
}
```

### 9.2. Health Check by Tower (Periodic)

Tower poll semua 7 workers setiap 5 menit:
- `status: "ok"` → worker available for dispatch
- `status: "degraded"` → reduce dispatch rate 50%
- `status: "down"` → stop dispatch, alert founder
- No response within 10s → mark as "down"

---

## 10. SERVICE DISCOVERY

### 10.1. Worker Registry (Static — F2)

```typescript
// Di Tower: sovereign-ecosystem/src/registry.ts
export const WORKER_REGISTRY: Record<string, WorkerEndpoint> = {
  'ai-growth-op-v1':   { url: 'https://ai-growth-operator.pages.dev',   port: 3001, ring: [3, 4, 5] },
  'ai-sdr-op-v1':      { url: 'https://ai-sdr-operator.pages.dev',      port: 3002, ring: [3, 4, 5] },
  'ai-support-op-v1':  { url: 'https://ai-support-docs-operator.pages.dev', port: 3003, ring: [3, 4, 5] },
  'ai-finance-op-v1':  { url: 'https://ai-finance-ops-assistant.pages.dev', port: 3004, ring: [3, 5] },
  'ai-research-op-v1': { url: 'https://ai-research-market-intel.pages.dev', port: 3005, ring: [3, 4, 5] },
  'ai-qa-op-v1':       { url: 'https://ai-qa-research-analyst.pages.dev', port: 3006, ring: [3, 5] },
  'ai-copilot-v1':     { url: 'https://founder-copilot-chamber.pages.dev', port: 3007, ring: [4] },
}
```

### 10.2. Dynamic Registry (F3+ — via D1)

```sql
CREATE TABLE worker_registry (
  role_id TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  health_status TEXT DEFAULT 'unknown',
  last_health_check DATETIME,
  version TEXT,
  rings TEXT,  -- JSON array [3, 4, 5]
  status TEXT DEFAULT 'active'  -- 'active' | 'paused' | 'retired'
);
```

---

**Status Dokumen:** 🟡 DRAFT v1.0 · 25 April 2026
**Dokumen ini:** `docs/ai-employee/DOC-19-INTER-WORKER-COMMUNICATION-PROTOCOL.md` v1.0

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Tidak ada komunikasi gelap. Setiap byte ter-log. Setiap call ter-auth.*
