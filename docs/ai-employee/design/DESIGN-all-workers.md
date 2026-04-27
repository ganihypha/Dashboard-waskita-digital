# 🎨 DESIGN DOCUMENT — 7 AI EMPLOYEE WORKERS · UNIFIED SPEC

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 24 April 2026
**Dokumen induk:** DOC 15 · DOC 12 · 7 BOUNDARIES files
**Audiens:** Product Engineer / AI Developer

> *Design technical unified untuk 7 worker repo — berisi data flow, component diagram, state machine, dan error handling pattern. Detail API contract di `@sovereign/worker-contracts`.*

---

## 1. UNIFIED ARCHITECTURE PATTERN (APPLIES TO ALL 7)

### 1.1. Request Lifecycle

```
┌─────────────────────────────────────────────────────────────────┐
│  Caller (Lane-eco / webapp / SOP)                               │
│                                                                   │
│  1. Pull ticket from Layer B work_tickets (status='open')       │
│  2. Resolve role from Layer A ai_roles (get config)             │
│  3. Pre-check budget (ai_role_budget_usage vs limit)            │
│  4. Sign JWT (TTL 5 min, scope='worker:execute')                │
│  5. POST https://<worker>.workers.dev/v1/execute                │
│     Authorization: Bearer <JWT>                                  │
│     Body: WorkerRequest                                          │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  Worker (W1–W7)                                                  │
│                                                                   │
│  A. Validate JWT → check issuer, tenant_id, exp                 │
│  B. Canon #8 check → req.tenant_id === jwt.tenant_id            │
│  C. Canon #19 check → jwt.iss ∈ allowed_callers                 │
│  D. Load role config → derived from req.role_id                 │
│  E. Tool allowlist filter → strip forbidden tools               │
│  F. Budget re-check → estimate cost vs budget_context           │
│  G. Emit ledger event "action_start" (Canon #17)                │
│     ↓                                                             │
│  H. Execute (LLM + tools loop):                                  │
│     - Sequential (default)                                       │
│     - Parallel (if design allows, Promise.all)                   │
│     - Handoff (delegate to another worker — F3+)                │
│  I. Check approval gate (if publish_action) → awaiting_approval │
│  J. Emit ledger event "action_done" / "awaiting_approval"       │
│  K. Return WorkerResponse                                        │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│  Caller continues                                                │
│                                                                   │
│  6. Parse WorkerResponse                                         │
│  7. Update work_tickets (status='awaiting_approval' or 'done')  │
│  8. Increment ai_role_budget_usage (cost_usd actual)            │
│  9. Notify Layer E via SSE / push                                │
│  10. If awaiting_approval → wait founder via webapp              │
│  11. If done → downstream action (email send, etc.)             │
└─────────────────────────────────────────────────────────────────┘
```

### 1.2. Component Diagram (Per Worker)

```
┌────────────────────────────────────────────────────────────┐
│                 worker-repo/src                             │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐    │
│  │  index.ts   │  │   auth/     │  │    canon/        │    │
│  │  (Hono app) │──▶  jwt.ts     │──▶  rules.ts        │    │
│  └──────┬──────┘  └─────────────┘  └────────┬────────┘    │
│         │                                    │             │
│         ▼                                    ▼             │
│  ┌────────────────────────────────────────────────┐       │
│  │            handlers/execute.ts                  │       │
│  │  (main business logic)                          │       │
│  └──┬──────────────┬──────────────┬──────────────┘       │
│     │              │              │                        │
│     ▼              ▼              ▼                        │
│  ┌──────┐     ┌──────┐       ┌──────────┐                │
│  │ llm/ │     │tools/│       │ ledger/  │                │
│  │      │     │      │       │  emit.ts │                │
│  │router│     │regist│       │          │                │
│  │  .ts │     │ry.ts │       └────┬─────┘                │
│  └──┬───┘     └──┬───┘            │                       │
│     │            │                │                       │
│     │            │                │                       │
└─────┼────────────┼────────────────┼───────────────────────┘
      │            │                │
      ▼            ▼                ▼
  External      External        Cloudflare
  LLM API       Tool APIs       Queue/HTTP
  (OpenAI,      (Serper,        → SOP
  Anthropic)    LinkedIn,       governance_events
                etc)
```

### 1.3. State Machine per Request

```
          ┌──────────┐
    ┌────▶│ received │
    │     └─────┬────┘
    │           │ JWT valid?
    │           ▼
    │     ┌──────────┐
    │     │validated │
    │     └─────┬────┘
    │           │ Canon checks pass?
    │           ▼
    │     ┌──────────┐
    │     │authorized│
    │     └─────┬────┘
    │           │ Budget available?
    │           ▼
    │     ┌──────────┐
    │     │ budgeted │
    │     └─────┬────┘
    │           │ Ledger start emit
    │           ▼
    │     ┌──────────┐
    │     │ running  │──────┐
    │     └─────┬────┘      │ exec error?
    │           │           │
    │           │           ▼
    │           │     ┌─────────────┐
    │           │     │   retry     │ (max 2x)
    │           │     └──────┬──────┘
    │           │            │
    │           │            ▼
    │           │     ┌─────────────┐
    │           │     │   failed    │ ──┐ ledger "failed"
    │           │     └─────────────┘   │
    │           │                        │
    │           ▼                        ▼
    │     ┌───────────────────┐  ┌──────────┐
    │     │ check approval    │  │ response │
    │     └──┬───────────────┬┘  └──────────┘
    │        │               │
    │  approval          no approval
    │  needed              needed
    │        ▼               ▼
    │  ┌──────────┐    ┌──────────┐
    │  │awaiting  │    │   done   │
    │  │approval  │    └────┬─────┘
    │  └──────────┘         │
    │       │          ledger "done"
    │   ledger               │
    │   "awaiting_approval"  │
    │       │                │
    └───────┴────────────────┘
            │
            ▼
       response to caller
```

### 1.4. Error Hierarchy

```
WorkerError (enum)
├── AUTH_ERROR
│   ├── WORKER_INVALID_JWT
│   ├── WORKER_JWT_EXPIRED
│   └── WORKER_UNAUTHORIZED_CALLER
├── CANON_VIOLATION
│   ├── WORKER_TENANT_MISMATCH (Canon #8)
│   ├── WORKER_TOOL_FORBIDDEN (Canon #16/19)
│   ├── WORKER_NO_LEDGER_EMIT (Canon #17 critical)
│   └── WORKER_EXECUTE_WITHOUT_APPROVAL (Canon #1, Copilot-specific)
├── BUDGET_ERROR
│   ├── WORKER_BUDGET_EXCEEDED_DAILY
│   ├── WORKER_BUDGET_EXCEEDED_MONTHLY
│   └── WORKER_BUDGET_ESTIMATE_OVER
├── LLM_ERROR
│   ├── WORKER_LLM_TIMEOUT
│   ├── WORKER_LLM_RATE_LIMITED
│   └── WORKER_LLM_API_ERROR
├── TOOL_ERROR
│   ├── WORKER_TOOL_TIMEOUT
│   ├── WORKER_TOOL_EXTERNAL_DOWN
│   └── WORKER_TOOL_OUTPUT_INVALID
└── SYSTEM_ERROR
    ├── WORKER_LEDGER_UNREACHABLE (Canon #17 critical → ABORT)
    ├── WORKER_INTERNAL_ERROR
    └── WORKER_TIMEOUT
```

---

## 2. LLM ROUTER PATTERN (Shared across W1–W7)

### 2.1. Design Goal

Model-agnostic abstraction so roles can swap providers without code change (Canon #18).

### 2.2. Interface

```typescript
// src/llm/router.ts
export interface LLMRouterConfig {
  provider: 'openai' | 'anthropic' | 'local' | 'auto';
  model?: string;  // e.g., 'gpt-4o-mini', 'claude-3-5-sonnet'
  temperature?: number;
  max_tokens?: number;
  timeout_ms?: number;
}

export interface LLMCallInput {
  system: string;
  user: string;
  tools?: ToolDefinition[];
  previous_messages?: Message[];
}

export interface LLMCallOutput {
  content: string;
  tool_calls?: ToolCall[];
  usage: {
    input_tokens: number;
    output_tokens: number;
    cost_usd: number;
  };
  finish_reason: 'stop' | 'tool_use' | 'length' | 'error';
}

export async function callLLM(
  config: LLMRouterConfig,
  input: LLMCallInput,
  env: Env
): Promise<LLMCallOutput> {
  const provider = resolveProvider(config, env);
  switch (provider) {
    case 'openai': return await callOpenAI(input, config, env);
    case 'anthropic': return await callAnthropic(input, config, env);
    case 'auto': return await callOptimal(input, config, env);
    default: throw new Error(`Unknown provider: ${provider}`);
  }
}
```

### 2.3. Provider Selection Logic

```typescript
function resolveProvider(config: LLMRouterConfig, env: Env): string {
  if (config.provider === 'auto') {
    // Auto-select based on task complexity
    if (config.max_tokens && config.max_tokens > 8000) return 'anthropic';  // Claude longer context
    if (config.model?.startsWith('gpt')) return 'openai';
    if (config.model?.startsWith('claude')) return 'anthropic';
    return env.DEFAULT_LLM_PROVIDER || 'openai';
  }
  return config.provider;
}
```

### 2.4. Cost Calculation (for ledger)

```typescript
const COST_TABLE: Record<string, { input_per_1k: number; output_per_1k: number }> = {
  'gpt-4o-mini': { input_per_1k: 0.000150, output_per_1k: 0.000600 },
  'gpt-4o': { input_per_1k: 0.0025, output_per_1k: 0.010 },
  'claude-3-5-sonnet': { input_per_1k: 0.003, output_per_1k: 0.015 },
  'claude-3-5-haiku': { input_per_1k: 0.0008, output_per_1k: 0.004 },
};

function calculateCost(model: string, usage: Usage): number {
  const rates = COST_TABLE[model];
  if (!rates) return 0;
  return (usage.input_tokens / 1000) * rates.input_per_1k +
         (usage.output_tokens / 1000) * rates.output_per_1k;
}
```

---

## 3. TOOL REGISTRY PATTERN (Shared)

### 3.1. Registry Schema

```typescript
// src/tools/registry.ts
export interface ToolDefinition {
  name: string;                     // 'web_search'
  description: string;              // LLM-readable
  schema: JSONSchema;               // input validation
  execute: (input: any, env: Env) => Promise<any>;
  cost_per_call_usd: number;        // for budget tracking
  requires_approval: boolean;       // Canon #12 enforcement
  sandboxed: boolean;               // prevents side-effects
}

export const TOOL_REGISTRY: Record<string, ToolDefinition> = {
  web_search: { /* ... */ },
  llm_call: { /* ... */ },  // recursive LLM (for multi-step)
  seo_check: { /* ... */ },
  // ... per worker, different tools registered
};

export function filterToolsForRole(
  role: AIRole,
  all_tools: ToolDefinition[]
): ToolDefinition[] {
  const allowed = JSON.parse(role.tools_allowed);
  const forbidden = JSON.parse(role.tools_forbidden);
  return all_tools.filter(t =>
    allowed.includes(t.name) && !forbidden.includes(t.name)
  );
}
```

### 3.2. Canon #16 / #19 Enforcement

```typescript
export async function callTool(
  toolName: string,
  input: any,
  role: AIRole,
  context: ExecContext,
  env: Env
): Promise<any> {
  const allowed = JSON.parse(role.tools_allowed);
  const forbidden = JSON.parse(role.tools_forbidden);
  
  // Canon #16: tool must be in allowlist
  if (!allowed.includes(toolName)) {
    throw new WorkerError('WORKER_TOOL_FORBIDDEN', `Tool ${toolName} not in allowlist for role ${role.id}`);
  }
  if (forbidden.includes(toolName)) {
    throw new WorkerError('WORKER_TOOL_FORBIDDEN', `Tool ${toolName} in forbidden list`);
  }
  
  // Canon #12: if requires_approval, must have context.approval_signature
  const tool = TOOL_REGISTRY[toolName];
  if (tool.requires_approval && !context.approval_signature) {
    throw new WorkerError('WORKER_EXECUTE_WITHOUT_APPROVAL', `Tool ${toolName} requires human approval`);
  }
  
  // Execute + increment cost
  const result = await tool.execute(input, env);
  context.cost_usd += tool.cost_per_call_usd;
  
  return result;
}
```

---

## 4. LEDGER EMISSION PATTERN (Canon #17)

### 4.1. Emit Pattern (F2: Direct HTTP; F3: Queue)

```typescript
// src/ledger/emit.ts
export async function emitGovernanceEvent(
  event: Partial<GovernanceEventPayload>,
  env: Env
): Promise<string /* event_id */> {
  const payload: GovernanceEventPayload = {
    event_id: event.event_id || crypto.randomUUID(),
    tenant_id: event.tenant_id!,
    event_type: event.event_type!,
    actor: event.actor!,
    tool_used: event.tool_used,
    cost_usd: event.cost_usd || 0,
    input_hash: event.input_hash,
    output_hash: event.output_hash,
    evidence_url: event.evidence_url,
    related_ticket_id: event.related_ticket_id,
    payload_summary: event.payload_summary || {},
    created_at: new Date().toISOString(),
  };

  // F3: Queue (preferred)
  if (env.GOVERNANCE_QUEUE) {
    await env.GOVERNANCE_QUEUE.send(payload);
    return payload.event_id;
  }

  // F2: Direct HTTP to SOP
  const res = await fetch('https://sovereign-os-platform.pages.dev/api/v1/ledger/ingest', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.WORKER_LEDGER_JWT}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ event: payload }),
  });

  if (!res.ok) {
    // Canon #17 CRITICAL: if ledger fails, ABORT action
    throw new WorkerError('WORKER_LEDGER_UNREACHABLE', `Ledger write failed: ${res.status}`);
  }

  return payload.event_id;
}
```

### 4.2. Emission Points per Request

| Point | Event Type | Purpose |
|---|---|---|
| Before execute (step G) | `agent_action` | action_phase='start' |
| After LLM call | `agent_action` | action_phase='llm_complete', with cost_usd |
| After each tool call | `agent_action` | action_phase='tool_complete', with tool_used |
| Before approval gate (if needed) | `agent_action` | action_phase='awaiting_approval' |
| On done | `agent_action` | action_phase='done' |
| On error | `agent_action` | action_phase='failed' (payload.error) |
| Budget violation | `budget_violation` | Layer A will pause role |
| Canon violation (tool_forbidden, tenant_mismatch) | `policy_enforcement` | effect='deny' |

### 4.3. Evidence Storage (R2)

Raw prompt/output stored in SOP R2 (shared bucket):

```typescript
// Upload evidence to R2 via SOP API
async function storeEvidence(
  tenantId: string,
  eventId: string,
  type: 'input' | 'output',
  content: string,
  env: Env
): Promise<string /* evidence_url */> {
  const key = `evidence/${tenantId}/${eventId}-${type}.json`;
  const res = await fetch(`${env.SOP_URL}/api/v1/evidence/upload`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${env.WORKER_LEDGER_JWT}`,
      'X-Evidence-Key': key,
    },
    body: content,
  });
  if (!res.ok) throw new Error(`Evidence upload failed: ${res.status}`);
  return `r2://${key}`;
}
```

---

## 5. PER-WORKER SPECIFICS (TL;DR)

### 5.1. W1 Growth — Content Generation Focus

**Unique logic:**
- Multi-variant output (2 alt versions per draft).
- SEO metadata generation (title, meta description, 3 keyword clusters).
- Image prompts (3 variations, no actual image gen).
- Brand voice calibration from past approved drafts.

**Pseudo-execute:**
```typescript
async function executeGrowth(req: WorkerRequest, env: Env) {
  const { task_type, brief, brand_voice, target_keywords } = req.payload;
  
  if (task_type === 'blog_draft') {
    // 1. Research competitors (web_search)
    const competitors = await callTool('web_search', { query: `blog about ${target_keywords.join(' ')}` }, ...);
    
    // 2. LLM draft v1
    const draft_v1 = await callLLM({ system: buildGrowthPrompt(brand_voice), user: `${brief}\n\nCompetitor analysis: ${competitors}` }, ...);
    
    // 3. SEO check
    const seo_score = await callTool('seo_check', { content: draft_v1.content }, ...);
    
    // 4. If SEO < 70, LLM refine
    if (seo_score < 70) {
      const draft_v2 = await callLLM({ system: `Improve SEO...`, user: draft_v1.content }, ...);
      return { output: draft_v2.content, variants: [draft_v1.content] };
    }
    
    return { output: draft_v1.content };
  }
  // ... other task types
}
```

### 5.2. W2 SDR — Prospect Research & Outreach

**Unique logic:**
- ICP profile matching (score 0–100).
- Message personalization via prospect research.
- Cadence management (email → LinkedIn → follow-up, max 4 touches).
- CRM status update (lead → qualified / disqualified).

### 5.3. W3 Support — Tier-Based Auto-Reply

**Unique logic:**
- Confidence scoring (LLM self-estimate 0–1.0).
- Tier-gated auto-reply: T1/T2 confidence > 95% → auto; T3+ always human.
- FAQ retrieval (kb_search).
- Ticket triage (priority, category tag).

### 5.4. W4 Finance — Strict Human Gate

**Unique logic:**
- Amount threshold check: > Rp 500k → always human approval.
- Tax calendar awareness (month-end, quarterly, annual deadlines).
- Reconciliation algorithm (invoice vs payment received).
- Anomaly detection (amount mismatch > 5%, late > 7 days).

### 5.5. W5 Research — Daily Digest Cron

**Unique logic:**
- Scheduled cron (07:00 WIB) for daily digest.
- Multi-feed aggregation (RSS, Google Alerts, LinkedIn, Twitter).
- Deep-dive on-demand (when founder asks specific question).
- Source citation mandatory in output.

### 5.6. W6 QA — GitHub + Sentry Integration

**Unique logic:**
- GitHub webhook listener (on push/release) → trigger release notes draft.
- Sentry API poll (every 15 min) → anomaly detection.
- P1 incident: immediate alert; P2/P3: digest.
- Postmortem template generation.

### 5.7. W7 Copilot — Propose-Only, UI-rich

**Unique logic:**
- Cross-layer read orchestration (A+B+C+D+external).
- Proposal generation with evidence chain.
- Founder preference learning (feedback loop from accept/reject rate).
- Push notification gate (mobile-first alerts).
- **NEVER execute** — every proposal → webapp approval flow → webapp triggers action.

---

## 6. SECURITY DESIGN (UNIFIED)

### 6.1. JWT Structure

```typescript
// packages/worker-contracts/src/auth.ts
export interface WorkerJWT {
  iss: 'lane-eco' | 'webapp' | 'sop' | 'tower' | 'advisory-crm';
  aud: 'ai-growth-op' | 'ai-sdr-op' | 'ai-support-op' | 'ai-finance-op' | 'ai-research-op' | 'ai-qa-op' | 'ai-copilot';
  sub: string;  // caller user_id
  tenant_id: string;
  ticket_id: string;
  role_id: string;
  iat: number;
  exp: number;  // short TTL (5 min)
  scope: string[];  // ['worker:execute']
}
```

### 6.2. Validation Flow

```typescript
// src/auth/jwt.ts
import { verify } from 'hono/jwt';

export async function validateWorkerJWT(
  token: string,
  workerAudience: string,  // e.g., 'ai-growth-op'
  env: Env
): Promise<WorkerJWT> {
  // 1. Parse without verify
  const decoded = decodeJWT(token);
  
  // 2. Check issuer → pick correct public key
  const issuer = decoded.iss;
  const publicKey = {
    'lane-eco': env.WORKER_JWT_PUBLIC_KEY_LANE_ECO,
    'webapp': env.WORKER_JWT_PUBLIC_KEY_WEBAPP,
    'sop': env.WORKER_JWT_PUBLIC_KEY_SOP,
    'tower': env.WORKER_JWT_PUBLIC_KEY_TOWER,
    'advisory-crm': env.WORKER_JWT_PUBLIC_KEY_ADVISORY_CRM,
  }[issuer];
  
  if (!publicKey) {
    throw new WorkerError('WORKER_UNAUTHORIZED_CALLER', `Unknown issuer: ${issuer}`);
  }
  
  // 3. Verify signature
  const verified = await verify(token, publicKey, 'RS256');
  
  // 4. Canon #19: audience check
  if (verified.aud !== workerAudience) {
    throw new WorkerError('WORKER_INVALID_JWT', `Audience mismatch: expected ${workerAudience}, got ${verified.aud}`);
  }
  
  // 5. Expiration check
  if (verified.exp * 1000 < Date.now()) {
    throw new WorkerError('WORKER_JWT_EXPIRED', 'JWT expired');
  }
  
  return verified as WorkerJWT;
}
```

### 6.3. Tenant Isolation (Canon #8)

```typescript
// Every request: req.tenant_id MUST EQUAL jwt.tenant_id
export function assertTenantIsolation(req: WorkerRequest, jwt: WorkerJWT): void {
  if (req.tenant_id !== jwt.tenant_id) {
    throw new WorkerError('WORKER_TENANT_MISMATCH', 
      `Tenant mismatch: request=${req.tenant_id}, jwt=${jwt.tenant_id}`);
  }
}
```

---

## 7. PERFORMANCE TARGETS (SLO)

| Metric | Target p95 | Alert Threshold |
|---|---|---|
| Worker cold start | < 50ms | > 200ms |
| LLM call complete (simple) | < 3s | > 8s |
| LLM call complete (complex w/ tools) | < 15s | > 30s |
| Ledger emission | < 300ms | > 1s |
| Full E2E (request → response) | < 10s | > 25s |

**Optimization tactics:**
- Cloudflare Workers pre-warming via regular health pings (avoid cold start).
- LLM streaming (return early tokens for UX).
- Parallel tool calls via Promise.all when possible.
- KV cache response for `status` endpoint (idempotency).

---

## 8. OBSERVABILITY STACK

### 8.1. Structured Logs

```typescript
function log(level: 'info' | 'warn' | 'error', event: string, metadata: Record<string, any>) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    event,
    worker: env.WORKER_ROLE_ID,
    version: env.WORKER_VERSION,
    ...metadata,
  }));
}

// Usage
log('info', 'worker.request_received', { request_id, tenant_id, ticket_id });
log('info', 'worker.llm_call_start', { model, estimated_tokens });
log('warn', 'worker.budget_near_limit', { used: 2.5, limit: 3.0 });
log('error', 'worker.ledger_emit_failed', { error: err.message });
```

### 8.2. Metrics

- Cloudflare Workers Analytics: built-in.
- Custom: emit metrics to SOP via special ledger event type `metric_snapshot` every 1 min.

### 8.3. Error Tracking

- Sentry SDK (`@sentry/cloudflare-workers`).
- DSN per worker (different projects for easier filtering).
- Non-PII: tenant_id ok, user_id hashed.

---

## 9. TESTING STRATEGY

### 9.1. Unit Tests (per worker)

```
tests/
├── execute.test.ts         // handler
├── canon.test.ts           // canon rules enforcement
├── llm.test.ts             // router + cost calc
├── tools.test.ts           // registry + allowlist
├── ledger.test.ts          // emit pattern
└── auth.test.ts            // JWT validation
```

### 9.2. Integration Tests (cross-repo)

Located in meta-docs repo or `webapp/tests/e2e/`:

```
tests/e2e/
├── 5-layer-7-worker.spec.ts   // full flow
├── canon-compliance.spec.ts   // all 19 laws
└── chaos.spec.ts              // timeout, network failure
```

---

## 10. APPENDIX — SHARED UTILITIES

### 10.1. SHA256 Helper

```typescript
// packages/worker-contracts/src/hash.ts
export async function sha256(input: string): Promise<string> {
  const buf = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}
```

### 10.2. Retry with Backoff

```typescript
// packages/worker-contracts/src/retry.ts
export async function retry<T>(
  fn: () => Promise<T>,
  opts: { max_retries: number; base_delay_ms: number; retryable?: (err: any) => boolean }
): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (err) {
      attempt++;
      if (attempt > opts.max_retries) throw err;
      if (opts.retryable && !opts.retryable(err)) throw err;
      const delay = opts.base_delay_ms * Math.pow(2, attempt - 1);
      await new Promise(res => setTimeout(res, delay));
    }
  }
}
```

### 10.3. Idempotency via KV

```typescript
// For each request, check if same request_id already processed
export async function getCachedResponse(
  request_id: string,
  env: Env
): Promise<WorkerResponse | null> {
  const cached = await env.LANE_ECO_KV_PROXY.get(`worker_response:${request_id}`, 'json');
  return cached as WorkerResponse | null;
}

export async function setCachedResponse(
  request_id: string,
  response: WorkerResponse,
  env: Env
): Promise<void> {
  await env.LANE_ECO_KV_PROXY.put(
    `worker_response:${request_id}`,
    JSON.stringify(response),
    { expirationTtl: 3600 }  // 1 hour
  );
}
```

---

**Dokumen ini:** 🟡 DRAFT v1.0 · 24 April 2026 · Baseline design untuk Sprint A2+
**Review next:** End of Sprint A2 (W1 MVP live) untuk refine pattern.

> *"Design sekali, reuse 7 kali. Canon di setiap layer."*
