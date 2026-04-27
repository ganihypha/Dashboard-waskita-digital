# 📡 DOC 23 — API REFERENCE · 7 AI EMPLOYEE WORKERS (Consolidated)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 25 April 2026
**Basis:** DOC 15 §5 · DOC 17 · DOC 19 §2 · @sovereign/worker-contracts

> *Konsolidasi API reference seluruh 7 worker + shared endpoints. Format: OpenAPI-style per endpoint. Copy-paste ready untuk Postman/Insomnia.*

---

## 📑 DAFTAR ISI

1. Base URLs
2. Authentication
3. Common Request/Response
4. Worker Execute Endpoint (All Workers)
5. Worker Status Endpoint
6. Worker Health Endpoint
7. Worker Pause/Resume Endpoints
8. W7 Copilot Specific Endpoints
9. Error Reference (14 Codes)
10. Header Reference

---

## 1. BASE URLs

| Worker | Production URL | Local Dev |
|---|---|---|
| W1 Growth | `https://ai-growth-operator.<zone>.workers.dev` | `http://localhost:3001` |
| W2 SDR | `https://ai-sdr-operator.<zone>.workers.dev` | `http://localhost:3002` |
| W3 Support | `https://ai-support-docs-operator.<zone>.workers.dev` | `http://localhost:3003` |
| W4 Finance | `https://ai-finance-ops-assistant.<zone>.workers.dev` | `http://localhost:3004` |
| W5 Research | `https://ai-research-market-intel.<zone>.workers.dev` | `http://localhost:3005` |
| W6 QA | `https://ai-qa-research-analyst.<zone>.workers.dev` | `http://localhost:3006` |
| W7 Copilot | `https://founder-copilot-chamber.pages.dev` | `http://localhost:3007` |

---

## 2. AUTHENTICATION

### 2.1. JWT Structure

```
Authorization: Bearer <jwt>
```

**JWT Claims:**
```json
{
  "iss": "lane-eco | webapp | sop | tower",
  "aud": "ai-growth-op-v1",
  "sub": "user-id-or-system-id",
  "tenant_id": "tenant-abc",
  "ticket_id": "tkt-001",
  "role_id": "ai-growth-op-v1-tenant-abc",
  "ring": 3,
  "scope": ["worker:execute"],
  "iat": 1714038000,
  "exp": 1714038300,
  "jti": "unique-jwt-id"
}
```

### 2.2. JWT Requirements

| Field | Required | Validation |
|---|---|---|
| `iss` | ✅ | Must be in allowed caller list |
| `aud` | ✅ | Must match worker role_id |
| `tenant_id` | ✅ | Must match request body tenant_id |
| `exp` | ✅ | Must be > current time (max 5 min TTL) |
| `jti` | ✅ | Must not exist in KV replay cache |
| `scope` | ✅ | Must include required permission |

---

## 3. COMMON REQUEST/RESPONSE

### 3.1. WorkerRequest (Body for POST /v1/execute)

```typescript
interface WorkerRequest {
  request_id: string           // UUID v4, required for idempotency
  tenant_id: string            // Must match JWT tenant_id
  ticket_id: string            // Work ticket from Layer B
  role_id: string              // e.g. 'ai-growth-op-v1-tenant-abc'
  action: 'execute' | 'dry_run' | 'status'
  payload: {
    task_type: string          // Worker-specific task type
    [key: string]: unknown     // Worker-specific fields
  }
  caller_jwt: string           // Original JWT (redundant, from header)
  approval_signature?: string  // If action needs pre-approval
  budget_context: {
    daily_remaining_usd: number
    monthly_remaining_usd: number
  }
}
```

### 3.2. WorkerResponse (Response from all workers)

```typescript
interface WorkerResponse {
  request_id: string
  status: 'done' | 'awaiting_approval' | 'failed' | 'paused_budget'
  result?: {
    output: string               // Main output (markdown/JSON)
    output_hash: string          // SHA256 for ledger verification
    evidence_url?: string        // R2 URL for raw output
    cost_usd: number             // Total LLM + tool cost
    tokens_in: number
    tokens_out: number
    tool_calls: Array<{
      tool: string
      cost_usd: number
      output_summary: string
    }>
    suggest_handoff?: {          // Optional: suggest Tower handoff
      target_role: string
      task_type: string
      context: Record<string, unknown>
      urgency: 'normal' | 'high'
      reason: string
    }
  }
  error?: {
    code: string
    message: string
    retryable: boolean
    canon_ref?: string
  }
  ledger_event_ids: string[]
}
```

---

## 4. WORKER EXECUTE ENDPOINT

### `POST /v1/execute`

**All 7 workers share this endpoint pattern.**

#### Request

```http
POST /v1/execute HTTP/1.1
Authorization: Bearer <jwt>
Content-Type: application/json
X-Request-ID: req-uuid
X-Caller-Repo: sovereign-ecosystem
X-Caller-Ring: 3
X-Tenant-ID: tenant-abc
X-Idempotency-Key: req-uuid
```

#### Per-Worker Task Types

| Worker | task_type Values | Required Payload Fields |
|---|---|---|
| **W1 Growth** | `blog_draft`, `email_nurture`, `landing_copy`, `seo_cluster`, `repurpose`, `kpi_summary` | `brief`, `brand_voice`, `target_keywords`, `output_format` |
| **W2 SDR** | `outreach_first_message`, `outreach_followup`, `prospect_research`, `pipeline_report`, `meeting_prep` | `prospect.{name,company,title}`, `icp_tier`, `channel`, `tone` |
| **W3 Support** | `triage_ticket`, `auto_reply`, `kb_draft`, `onboarding_checklist`, `csat_report` | `inbound_ticket.{channel,from,subject,body}`, `tenant_tier`, `kb_scope` |
| **W4 Finance** | `invoice_draft`, `contract_checklist`, `payment_reminder`, `cashflow_label`, `tax_reminder`, `monthly_summary` | `client_id`, `period`, `line_items[]`, `payment_terms` |
| **W5 Research** | `daily_digest`, `weekly_report`, `competitor_alert`, `buyer_signal`, `market_sizing` | `watch_list[]`, `keywords[]`, `digest_format` |
| **W6 QA** | `release_notes_draft`, `test_checklist`, `anomaly_report`, `bug_summary`, `postmortem_draft`, `canon_audit` | `git_diff_url`, `target_audience`, `include_sections[]` |
| **W7 Copilot** | `morning_brief`, `evening_summary`, `resource_proposal`, `anomaly_alert`, `kpi_review` | `proposal_type`, `context`, `founder_question` |

#### Success Response (200)

```json
{
  "request_id": "req-001",
  "status": "awaiting_approval",
  "result": {
    "output": "---\ntitle: AI Governance Blog\n---\n# ...",
    "output_hash": "sha256:abc123...",
    "evidence_url": "r2://evidence/tenant-abc/req-001-output.md",
    "cost_usd": 0.042,
    "tokens_in": 1250,
    "tokens_out": 4800,
    "tool_calls": [
      { "tool": "web_search", "cost_usd": 0.01, "output_summary": "5 sources found" },
      { "tool": "seo_check", "cost_usd": 0.0, "output_summary": "SEO score: 78" }
    ]
  },
  "ledger_event_ids": ["evt-001", "evt-002"]
}
```

---

## 5. WORKER STATUS ENDPOINT

### `GET /v1/status/:request_id`

**Check status of a previous execution.**

```http
GET /v1/status/req-001 HTTP/1.1
Authorization: Bearer <jwt>
```

Response:
```json
{
  "request_id": "req-001",
  "status": "awaiting_approval",
  "created_at": "2026-07-15T08:00:00Z",
  "updated_at": "2026-07-15T08:00:12Z"
}
```

---

## 6. WORKER HEALTH ENDPOINT

### `GET /health` (No auth required)

```json
{
  "status": "ok",
  "worker": "ai-growth-op-v1",
  "version": "0.1.0",
  "timestamp": "2026-07-15T08:00:00Z",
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
  "canon_19_status": "enforced"
}
```

Health status values: `"ok"` | `"degraded"` | `"down"` | `"paused"`

---

## 7. WORKER PAUSE/RESUME

### `POST /api/v1/pause` (Emergency JWT required)

```json
{ "reason": "P0 security incident", "emergency": true }
```

### `POST /api/v1/resume` (Founder JWT required)

```json
{ "reason": "Incident resolved, post-mortem filed" }
```

---

## 8. W7 COPILOT SPECIFIC ENDPOINTS

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/dashboard` | Founder session JWT | Copilot UI (HTML) |
| `POST` | `/v1/propose` | Founder JWT | Generate proposal |
| `GET` | `/v1/brief/morning` | Founder JWT | Daily morning brief |
| `GET` | `/v1/brief/evening` | Founder JWT | Daily evening summary |
| `GET` | `/v1/kpi/weekly` | Founder JWT | Weekly KPI dashboard data |
| `GET` | `/v1/anomalies` | Founder JWT | Active anomaly alerts |

---

## 9. ERROR REFERENCE (14 CODES)

| Code | HTTP | Retryable | Description | Canon |
|---|---|---|---|---|
| `WORKER_OK` | 200 | — | Success | — |
| `WORKER_ACCEPTED` | 202 | — | Async started | — |
| `WORKER_AWAITING_APPROVAL` | 200 | — | Human gate | #1, #12 |
| `WORKER_INVALID_JWT` | 401 | NO | Bad/expired JWT | — |
| `WORKER_UNAUTHORIZED_CALLER` | 403 | NO | Caller not in allowlist | #19 |
| `WORKER_TENANT_MISMATCH` | 403 | NO | JWT ≠ request tenant | #8 |
| `WORKER_BUDGET_EXCEEDED` | 429 | NO | Budget limit hit | #16 |
| `WORKER_TOOL_FORBIDDEN` | 422 | NO | Attempted forbidden tool | #2 |
| `WORKER_LLM_TIMEOUT` | 504 | YES (2×) | LLM provider timeout | — |
| `WORKER_LLM_ERROR` | 502 | YES (2×) | LLM provider error | — |
| `WORKER_LEDGER_FAILED` | 500 | YES→ABORT | Cannot emit to Layer D | #17 |
| `WORKER_PAUSED` | 503 | NO | Worker paused | — |
| `WORKER_RATE_LIMITED` | 429 | YES | Too many requests | — |
| `WORKER_INTERNAL_ERROR` | 500 | YES (1×) | Unexpected error | — |

---

## 10. HEADER REFERENCE

### Request Headers

| Header | Required | Example |
|---|---|---|
| `Authorization` | ✅ | `Bearer <jwt>` |
| `Content-Type` | ✅ | `application/json` |
| `X-Request-ID` | ✅ | UUID v4 |
| `X-Caller-Repo` | Recommended | `sovereign-ecosystem` |
| `X-Caller-Ring` | Recommended | `3` |
| `X-Tenant-ID` | Recommended | `tenant-abc` |
| `X-Idempotency-Key` | Recommended | Same as X-Request-ID |

### Response Headers

| Header | Always | Example |
|---|---|---|
| `X-Request-ID` | ✅ | Echo from request |
| `X-Worker-ID` | ✅ | `ai-growth-op-v1` |
| `X-Worker-Version` | ✅ | `0.1.0` |
| `X-Cost-USD` | ✅ | `0.042` |
| `X-Ledger-Events` | ✅ | `evt-001,evt-002` |
| `X-Processing-Time-Ms` | ✅ | `12500` |
| `Retry-After` | On 429 | `30` |

---

**Status:** 🆕 v1.0 · 25 April 2026 · Session 4
**Dokumen ini:** `docs/ai-employee/DOC-23-API-REFERENCE.md`

> *"Setiap endpoint terdokumentasi. Setiap header ter-standar. Copy-paste ready."*
