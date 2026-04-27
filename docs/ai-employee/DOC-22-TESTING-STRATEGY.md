# 🧪 DOC 22 — TESTING STRATEGY · 7 AI EMPLOYEE WORKERS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 25 April 2026
**Basis:** DOC 15 §11 (extracted + expanded) · DOC 17 §5 · DOC 18 §12

> *Strategi testing terpadu: unit test per worker, integration test cross-layer, Canon compliance test, chaos testing, security testing, performance benchmarks — coverage target ≥ 70% F2, ≥ 85% F3+.*

---

## 📑 DAFTAR ISI

1. Testing Philosophy
2. Test Pyramid
3. Unit Testing (Per-Worker)
4. Integration Testing (Cross-Layer)
5. Canon Compliance Testing
6. Security Testing
7. Chaos Testing (Resilience)
8. Performance Benchmarks
9. CI/CD Pipeline Testing
10. Testing Tools & Infrastructure
11. Coverage Targets per Sprint
12. Test Data Management

---

## 1. TESTING PHILOSOPHY

### 1.1. Prinsip

1. **Canon-first testing:** Setiap Canon Law harus punya minimal 1 automated test.
2. **Fail-fast:** Tests run di CI sebelum merge — no merge tanpa green.
3. **Production-like:** Miniflare untuk Workers emulation, local D1 untuk data.
4. **Deterministic:** Mock LLM responses untuk unit tests, real calls hanya di integration.
5. **Evidence-based:** Test results = governance events (Canon #17 applied ke tests juga).

### 1.2. Testing Manifesto

> *"Jika tidak ada test, tidak ada deploy. Jika test gagal, tidak ada merge. Jika Canon tidak di-test, Canon tidak di-enforce."*

---

## 2. TEST PYRAMID

```
           ╱╲
          ╱  ╲          E2E Tests (Sprint A7)
         ╱ 5% ╲         Full 5-Layer × 7-Worker flow
        ╱──────╲
       ╱  15%   ╲       Integration Tests (Sprint A2+)
      ╱ Cross-   ╲      Worker → Ledger, Tower → Worker
     ╱  Layer     ╲
    ╱──────────────╲
   ╱     80%        ╲   Unit Tests (Sprint A2+)
  ╱  Per-Worker      ╲  Handlers, LLM mock, Canon checks
 ╱____________________╲
```

---

## 3. UNIT TESTING (PER-WORKER)

### 3.1. Framework: Vitest + Miniflare

```typescript
// vitest.config.ts (per worker repo)
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'miniflare',
    environmentOptions: {
      modules: true,
      kvNamespaces: ['KV'],
      d1Databases: ['DB'],
      queueProducers: { GOVERNANCE_QUEUE: 'governance-events' },
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        branches: 70,
        functions: 70,
        lines: 70,
        statements: 70,
      },
    },
  },
})
```

### 3.2. Standard Test Categories per Worker

| Category | File | Tests | Priority |
|---|---|---|---|
| Auth & JWT | `tests/auth.test.ts` | Reject unsigned, expired, wrong iss, replay | P0 |
| Canon Compliance | `tests/canon.test.ts` | #8 tenant isolation, #17 ledger, #19 caller | P0 |
| Execute Handler | `tests/execute.test.ts` | Happy path, error handling, budget check | P0 |
| Tool Registry | `tests/tools.test.ts` | Allowed tools work, forbidden tools blocked | P0 |
| Budget Enforcement | `tests/budget.test.ts` | Daily/monthly limits, overshoot prevention | P0 |
| Approval Flow | `tests/approval.test.ts` | Human gate triggers, auto-ok conditions | P1 |
| Ledger Emission | `tests/ledger.test.ts` | Events emitted before/after, abort on fail | P0 |
| Error Handling | `tests/errors.test.ts` | All 14 error codes, retry logic | P1 |
| Health Check | `tests/health.test.ts` | /health returns correct status | P2 |

### 3.3. Example: Canon #8 Tenant Isolation Test

```typescript
// tests/canon.test.ts
import { describe, it, expect } from 'vitest'
import app from '../src/index'

describe('Canon #8 — Tenant Isolation', () => {
  it('rejects request when JWT tenant_id != request tenant_id', async () => {
    const jwt = signJWT({ tenant_id: 'tenant-A', iss: 'lane-eco' })
    const res = await app.request('/v1/execute', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + jwt,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        request_id: 'req-001',
        tenant_id: 'tenant-B',  // MISMATCH!
        ticket_id: 'tkt-001',
        role_id: 'ai-growth-op-v1',
        action: 'execute',
        payload: { task_type: 'blog_draft' },
        budget_context: { daily_remaining_usd: 3.0, monthly_remaining_usd: 90.0 },
      }),
    })
    
    expect(res.status).toBe(403)
    const body = await res.json()
    expect(body.error.code).toBe('WORKER_TENANT_MISMATCH')
  })

  it('allows request when JWT tenant_id matches request tenant_id', async () => {
    const jwt = signJWT({ tenant_id: 'tenant-A', iss: 'lane-eco' })
    const res = await app.request('/v1/execute', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + jwt,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        request_id: 'req-002',
        tenant_id: 'tenant-A',  // MATCH!
        // ... rest of valid request
      }),
    })
    
    expect(res.status).not.toBe(403)
  })
})
```

### 3.4. Example: Canon #17 Ledger Abort Test

```typescript
describe('Canon #17 — Ledger Must Succeed', () => {
  it('aborts execution when ledger emit fails permanently', async () => {
    // Mock ledger endpoint to always fail
    mockFetch('sovereign-os-platform.pages.dev/api/v1/ledger/ingest', {
      status: 500, body: { error: 'down' }
    })
    
    const res = await executeWorker(validRequest)
    
    expect(res.status).toBe(500)
    const body = await res.json()
    expect(body.error.code).toBe('WORKER_LEDGER_FAILED')
    // Verify NO LLM call was made (abort before execution)
    expect(llmCallCount).toBe(0)
  })
})
```

### 3.5. Example: Canon #19 Caller Validation

```typescript
describe('Canon #19 — Worker Not Standalone', () => {
  it('rejects direct browser access (no JWT)', async () => {
    const res = await app.request('/v1/execute', { method: 'POST' })
    expect(res.status).toBe(401)
  })

  it('rejects JWT from unauthorized issuer', async () => {
    const jwt = signJWT({ iss: 'marketplace' })  // NOT allowed!
    const res = await app.request('/v1/execute', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + jwt },
    })
    expect(res.status).toBe(403)
    expect((await res.json()).error.code).toBe('WORKER_UNAUTHORIZED_CALLER')
  })

  it('rejects JWT from other worker', async () => {
    const jwt = signJWT({ iss: 'ai-sdr-operator' })
    const res = await app.request('/v1/execute', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + jwt },
    })
    expect(res.status).toBe(403)
  })
})
```

---

## 4. INTEGRATION TESTING (CROSS-LAYER)

### 4.1. Integration Test Scope (Sprint A7)

```typescript
// tests/integration/full-flow.test.ts
test('Lane-eco ticket → Tower dispatch → W1 Growth → Ledger → Approval → Done', async () => {
  // Setup
  const tenant = await seedTenant('test-T3', 'T3')
  const role = await createAiRole('ai-growth-op-v1-test-T3', { budget_daily: 3.0 })
  
  // 1. Create ticket via webapp API
  const ticket = await post('webapp/api/v1/tickets', {
    tenant_id: tenant.id, task_type: 'blog_draft',
    brief: 'Test blog about AI governance',
  })
  expect(ticket.id).toBeDefined()
  
  // 2. Tower picks up ticket and dispatches to W1
  const dispatch = await post('sovereign-ecosystem/api/v1/dispatch', {
    ticket_id: ticket.id, role_id: 'ai-growth-op-v1',
  })
  expect(dispatch.worker_response.status).toBe('awaiting_approval')
  
  // 3. Verify ledger has events
  const events = await get('sovereign-os-platform/api/v1/ledger/by-ticket/' + ticket.id)
  expect(events.length).toBeGreaterThanOrEqual(2)
  expect(events[0].event_type).toBe('agent_action')
  
  // 4. Founder approves
  await post('webapp/api/v1/console/approve/' + ticket.id, {
    output_hash: dispatch.worker_response.result.output_hash,
  })
  
  // 5. Verify ticket done
  const final = await get('lane-eco/api/v1/tickets/' + ticket.id)
  expect(final.status).toBe('done')
  
  // 6. WORM verification: cannot DELETE ledger event
  const deleteAttempt = await fetch('sovereign-os-platform/api/v1/ledger/' + events[0].id, {
    method: 'DELETE',
  })
  expect(deleteAttempt.status).toBe(403)  // WORM protected
})
```

### 4.2. Cross-Worker Handoff Test

```typescript
test('W2 SDR → Tower handoff → W1 Growth follow-up content', async () => {
  // W2 SDR returns with handoff suggestion
  const sdrResult = await dispatchToWorker('ai-sdr-op-v1', {
    task_type: 'outreach_first_message',
    prospect: { name: 'Jane Doe', company: 'Acme' },
  })
  
  expect(sdrResult.result.suggest_handoff).toBe(true)
  expect(sdrResult.result.target_role).toBe('ai-growth-op-v1')
  
  // Tower creates follow-up ticket
  const followup = await towerHandoff(sdrResult)
  expect(followup.ticket.parent_ticket_id).toBe(sdrResult.ticket_id)
  
  // W1 Growth executes follow-up
  const growthResult = await dispatchToWorker('ai-growth-op-v1', followup.ticket)
  expect(growthResult.status).toBe('awaiting_approval')
  
  // Verify handoff depth (max 3)
  expect(growthResult.handoff_depth).toBe(1)
})
```

---

## 5. CANON COMPLIANCE TESTING

### 5.1. Automated Canon Test Suite

| Canon | Test Description | Type | Frequency |
|---|---|---|---|
| #1 | Human gate enforcement on all gated actions | Unit | Every CI |
| #2 | Worker does not call tools outside its registry | Unit | Every CI |
| #6 | No direct worker-to-worker HTTP calls | Integration | Sprint A7 |
| #8 | Tenant isolation in all database queries | Unit + Integration | Every CI |
| #9 | Not sold standalone (no public endpoint) | Security | Monthly |
| #10 | No secrets in git diff | CI hook | Every commit |
| #12 | External actions require approval signature | Unit | Every CI |
| #16 | Worker not listed as SKU | Manual audit | Per sprint |
| #17 | Every action logs to ledger, abort on failure | Unit + Integration | Every CI |
| #18 | Framework swap test (mock different LLM) | Unit | Quarterly |
| #19 | JWT caller validation, no direct access | Unit + Security | Every CI |

---

## 6. SECURITY TESTING

### 6.1. OWASP-style Tests for Workers

| Test | Tool | Target | Frequency |
|---|---|---|---|
| JWT bypass attempts | Custom test suite | All workers | Every CI |
| Prompt injection | Curated attack corpus | W1, W2, W7 | Monthly |
| SQL injection (D1) | Custom suite | W7 Copilot | Every CI |
| Cross-tenant data leak | Integration test | All workers | Sprint A7 |
| Secret exposure scan | `trufflehog` / `gitleaks` | All repos | Every commit |
| Dependency audit | `npm audit` | All repos | Weekly |

---

## 7. CHAOS TESTING (RESILIENCE — Fase 3+)

### 7.1. Chaos Scenarios

| Scenario | Injection | Expected Behavior | Canon |
|---|---|---|---|
| LLM provider 60s timeout | Delay middleware | Retry 2×, then fail gracefully | — |
| Ledger permanently down | Kill SOP | Worker ABORTS execution | #17 |
| JWT expired mid-execution | Time manipulation | Reject, no partial execution | — |
| Budget race condition | 2 concurrent requests at limit | Only 1 succeeds, other gets 429 | #16 |
| Worker process crash | SIGKILL | Request retried by Tower, idempotent | — |
| KV cache unavailable | Remove KV binding | Fallback to no-cache, still functional | — |

---

## 8. PERFORMANCE BENCHMARKS

### 8.1. Targets per Worker

| Worker | p50 | p95 | p99 | Max |
|---|---|---|---|---|
| W1 Growth | < 5s | < 15s | < 30s | 60s |
| W2 SDR | < 3s | < 10s | < 20s | 45s |
| W3 Support | < 2s | < 5s | < 10s | 30s |
| W4 Finance | < 3s | < 10s | < 20s | 45s |
| W5 Research | < 5s | < 15s | < 30s | 60s |
| W6 QA | < 5s | < 15s | < 30s | 60s |
| W7 Copilot | < 8s | < 20s | < 45s | 90s |

---

## 9. CI/CD PIPELINE TESTING

### 9.1. GitHub Actions Workflow

```yaml
# .github/workflows/test.yml
name: Test & Deploy
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test -- --coverage
      - run: npm audit --audit-level=critical
      
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci
      - run: npm run build
      - run: npx wrangler deploy
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
```

---

## 10. COVERAGE TARGETS PER SPRINT

| Sprint | Coverage Target | Focus |
|---|---|---|
| A2 (W1 MVP) | ≥ 70% | Unit tests: auth, canon, execute |
| A3 (W2 MVP) | ≥ 70% | Reuse W1 patterns + spam tests |
| A4 (W7 MVP) | ≥ 60% | UI harder to test, focus on API |
| A5 (W3+W4) | ≥ 70% | Confidence scoring, financial tests |
| A6 (W5+W6) | ≥ 70% | Read-only verification |
| A7 (Integration) | ≥ 80% overall | Cross-layer E2E |
| A8 (Hardening) | ≥ 85% overall | Chaos + security + performance |

---

## 11. TEST DATA MANAGEMENT

### 11.1. Seed Data Strategy

```typescript
// tests/fixtures/tenants.ts
export const TEST_TENANTS = {
  'tenant-T3-free': { tier: 'T3', budget_daily: 3.0, workers: ['W1'] },
  'tenant-T3-growth': { tier: 'T3', budget_daily: 5.5, workers: ['W1','W2'] },
  'tenant-T4-founder': { tier: 'T4', budget_daily: 19.5, workers: ['W1','W2','W3','W5','W7'] },
  'tenant-T5-enterprise': { tier: 'T5', budget_daily: 19.5, workers: ['W1','W2','W3','W4','W5','W6','W7'] },
}
```

### 11.2. LLM Response Mocks

```typescript
// tests/mocks/llm.ts
export const MOCK_BLOG_DRAFT = {
  content: '---\ntitle: Test Blog\n---\n# Test Content...',
  tokens_in: 500,
  tokens_out: 2000,
  cost_usd: 0.035,
}
```

---

**Status:** 🆕 v1.0 · 25 April 2026 · Session 4
**Dokumen ini:** `docs/ai-employee/DOC-22-TESTING-STRATEGY.md`

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Jika tidak di-test, tidak di-deploy. Jika Canon tidak di-test, Canon hanya kata-kata.*
