# 🚀 DOC 26 — DEPLOYMENT PIPELINE GUIDE · 7 AI EMPLOYEE WORKERS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 26 April 2026 · Session 6
**Basis:** DOC 12 Canon #12 · DOC 15 §14 · DOC 22 §9 · Sovereign-ecosystem real structure

> *CI/CD pipeline terpadu: GitHub Actions workflow, branch strategy, deployment per worker, rollback procedure, secret management, production verification — untuk 7 AI Employee repos + Sovereign-ecosystem.*

---

## 📑 DAFTAR ISI

1. Deployment Philosophy
2. Branch Strategy
3. GitHub Actions Workflow (Per Worker)
4. Cloudflare Deployment Config
5. Secret Management
6. Database Migration Pipeline
7. Rollback Procedure
8. Production Verification Checklist
9. Sovereign-ecosystem Integration
10. Per-Worker Deployment Matrix

---

## 1. DEPLOYMENT PHILOSOPHY

### 1.1. Principles

1. **Canon #12 Strict:** `main` branch = production. No exceptions.
2. **Trunk-based development:** Short-lived feature branches, merge to `main` ASAP.
3. **Green before merge:** All CI checks must pass before PR merge.
4. **Atomic deploys:** Cloudflare Workers atomic deployment — zero downtime.
5. **Evidence-based:** Every deploy creates governance event in Layer D.

### 1.2. Deploy Flow

```
Feature Branch → PR → CI Checks → Review → Merge to main → Auto-Deploy → Verify
                        │                                        │
                   ┌────┤                                   ┌────┤
                   │ Lint       │                           │ Wrangler deploy
                   │ Type check │                           │ Health check
                   │ Unit tests │                           │ Smoke test
                   │ Canon test │                           │ Governance emit
                   └────────────┘                           └────────────────┘
```

---

## 2. BRANCH STRATEGY

| Branch | Purpose | Deploy To | Protection |
|---|---|---|---|
| `main` | Production code | **Cloudflare Workers (production)** | Required reviews, CI pass |
| `feat/*` | Feature development | — (PR only) | — |
| `fix/*` | Bug fixes | — (PR only) | — |
| `hotfix/*` | Emergency fixes | Main via fast PR | Founder approval |

### 2.1. Naming Convention

```
feat/a2-llm-router           ← Sprint A2, task: LLM router
feat/a2-budget-enforcement    ← Sprint A2, task: budget
fix/canon-19-bypass           ← Fix: Canon #19 bypass issue
hotfix/budget-overflow        ← Emergency: budget overflow
```

---

## 3. GITHUB ACTIONS WORKFLOW (PER WORKER)

### 3.1. CI Workflow (`.github/workflows/ci.yml`)

```yaml
name: CI — Worker Tests & Lint
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies
        run: npm ci

      - name: Type check
        run: npx tsc --noEmit

      - name: Lint
        run: npx eslint src/ --ext .ts

      - name: Unit tests
        run: npx vitest run --coverage
        env:
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY_TEST }}

      - name: Canon compliance tests
        run: npx vitest run tests/canon.test.ts

      - name: Coverage threshold check
        run: |
          COVERAGE=$(npx vitest run --coverage 2>&1 | grep "All files" | awk '{print $4}')
          if (( $(echo "$COVERAGE < 70" | bc -l) )); then
            echo "Coverage $COVERAGE% < 70% threshold"
            exit 1
          fi
```

### 3.2. Deploy Workflow (`.github/workflows/deploy.yml`)

```yaml
name: Deploy to Cloudflare Workers
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to Cloudflare
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          command: deploy

      - name: Health check
        run: |
          sleep 10
          STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://${{ vars.WORKER_DOMAIN }}/health)
          if [ "$STATUS" != "200" ]; then
            echo "Health check failed: $STATUS"
            exit 1
          fi

      - name: Smoke test
        run: |
          RESPONSE=$(curl -s https://${{ vars.WORKER_DOMAIN }}/health)
          echo "Health response: $RESPONSE"
          echo "$RESPONSE" | jq -e '.status == "ok"'

      - name: Emit governance event
        run: |
          curl -X POST https://sovereign-os-platform.pages.dev/api/v1/events \
            -H "Authorization: Bearer ${{ secrets.SOP_DEPLOY_JWT }}" \
            -H "Content-Type: application/json" \
            -d '{
              "event_type": "deployment",
              "actor": "ci:github-actions",
              "payload_summary": {
                "worker": "${{ github.event.repository.name }}",
                "commit": "${{ github.sha }}",
                "branch": "main",
                "status": "deployed"
              }
            }'
```

---

## 4. CLOUDFLARE DEPLOYMENT CONFIG

### 4.1. wrangler.jsonc Template (per worker)

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "ai-growth-operator",  // Worker-specific
  "main": "src/index.ts",
  "compatibility_date": "2026-01-01",
  "compatibility_flags": ["nodejs_compat"],

  // D1 Database (per-worker execution log)
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "worker-growth-production",
      "database_id": "REPLACE_WITH_ACTUAL_ID"
    }
  ],

  // KV for response cache + JWT replay
  "kv_namespaces": [
    {
      "binding": "CACHE",
      "id": "REPLACE_WITH_KV_ID"
    }
  ],

  // Queue for governance events
  "queues": {
    "producers": [
      {
        "binding": "GOVERNANCE_QUEUE",
        "queue": "sovereign-governance-events"
      }
    ]
  },

  // Environment variables (non-secret)
  "vars": {
    "WORKER_ROLE_ID": "ai-growth-op-v1",
    "DEFAULT_LLM_MODEL": "gpt-4o-mini",
    "ENVIRONMENT": "production"
  }
}
```

---

## 5. SECRET MANAGEMENT

### 5.1. Required Secrets per Worker

| Secret | Purpose | Set via |
|---|---|---|
| `OPENAI_API_KEY` | LLM calls | `wrangler secret put OPENAI_API_KEY` |
| `ANTHROPIC_API_KEY` | LLM fallback | `wrangler secret put ANTHROPIC_API_KEY` |
| `SERPER_API_KEY` | Web search | `wrangler secret put SERPER_API_KEY` |
| `JWT_SECRET` | JWT verification | `wrangler secret put JWT_SECRET` |
| `SOP_JWT_SECRET` | Governance event emission | `wrangler secret put SOP_JWT_SECRET` |

### 5.2. GitHub Actions Secrets

| Secret | Scope | Purpose |
|---|---|---|
| `CLOUDFLARE_API_TOKEN` | Per-repo | Wrangler deploy token |
| `OPENAI_API_KEY_TEST` | Per-repo | Test-only API key (rate-limited) |
| `SOP_DEPLOY_JWT` | Org-wide | Governance event emission from CI |

### 5.3. Local Development

```bash
# .dev.vars (NEVER commit — in .gitignore)
OPENAI_API_KEY=sk-test-...
ANTHROPIC_API_KEY=sk-ant-test-...
SERPER_API_KEY=test-...
JWT_SECRET=local-dev-secret-32-chars
SOP_JWT_SECRET=local-sop-secret-32-chars
```

---

## 6. DATABASE MIGRATION PIPELINE

```bash
# Local development
npx wrangler d1 migrations apply worker-growth-production --local

# Production (run BEFORE deploy)
npx wrangler d1 migrations apply worker-growth-production

# Verify migration
npx wrangler d1 execute worker-growth-production --command="SELECT name FROM sqlite_master WHERE type='table'"
```

### 6.1. Migration Best Practices

1. **Forward-only:** Never edit existing migrations.
2. **Idempotent:** Always use `CREATE TABLE IF NOT EXISTS`.
3. **Small & atomic:** One logical change per migration file.
4. **Test locally first:** Run against local D1 before production.

---

## 7. ROLLBACK PROCEDURE

### 7.1. Fast Rollback (< 5 min)

```bash
# 1. Identify last good commit
git log --oneline -5

# 2. Revert to last good commit
git revert HEAD --no-edit
git push origin main

# 3. Auto-deploy will trigger via GitHub Actions
# 4. Verify health
curl https://ai-growth-operator.<zone>.workers.dev/health
```

### 7.2. Emergency Rollback (manual)

```bash
# Direct wrangler rollback to previous version
npx wrangler rollback --version <previous-version-id>
```

### 7.3. Database Rollback

```sql
-- CAUTION: D1 has no auto-rollback. Create compensating migration.
-- migrations/0003_rollback_0002.sql
DROP TABLE IF EXISTS new_table_from_0002;
-- Restore data from R2 backup if needed
```

---

## 8. PRODUCTION VERIFICATION CHECKLIST

After every deploy, verify:

- [ ] **Health check:** `curl /health` → 200 + `{"status":"ok"}`
- [ ] **Canon #19:** `curl /` (no JWT) → 401 or Canon #19 reminder
- [ ] **JWT validation:** Invalid JWT → 401
- [ ] **Tenant isolation:** Mismatched tenant_id → 403
- [ ] **Budget tracking:** Execute → budget_usage updated
- [ ] **Governance event:** Execute → event emitted to Layer D
- [ ] **Response format:** Matches `WorkerResponse` schema
- [ ] **Error codes:** Invalid input → proper error code (DOC 23 §9)

---

## 9. SOVEREIGN-ECOSYSTEM INTEGRATION

### 9.1. Real State of Sovereign-ecosystem (Session 6 Deep Research)

```
Sovereign-ecosystem/
├── apps/sovereign-tower/     ← Tower app (Layer C orchestrator)
│   ├── src/routes/           ← 11 route modules (agents, bridge, chamber, etc.)
│   └── wrangler.jsonc        ← Cloudflare Workers config
├── packages/
│   ├── auth/                 ← JWT + middleware (REUSE for workers!)
│   ├── db/                   ← D1 client + helpers (REUSE!)
│   ├── types/                ← Shared types (REUSE!)
│   ├── prompt-contracts/     ← Prompt templates (REUSE!)
│   ├── integrations/         ← LLM + WA adapters (REUSE!)
│   ├── analytics/            ← Analytics package
│   └── ui/                   ← UI components
├── migration/sql/            ← 7 SQL migration files
└── governance/               ← 15+ governance docs
```

### 9.2. What Workers Should Reuse

| Package | Worker Usage | Sprint |
|---|---|---|
| `@sovereign/auth` | JWT validation, middleware | A1 (import) |
| `@sovereign/types` | Shared TypeScript types | A1 (import) |
| `@sovereign/db` | D1 client pattern | A2 (reference) |
| `@sovereign/prompt-contracts` | Prompt template system | A2 (extend) |
| `@sovereign/integrations` | LLM client adapter | A2 (extend) |

### 9.3. New Package: `@sovereign/worker-contracts` (Sprint A1)

```
packages/worker-contracts/
├── src/
│   ├── types.ts              ← WorkerRequest, WorkerResponse
│   ├── errors.ts             ← 14 error codes
│   ├── canon-rules.ts        ← Canon #8, #17, #19 check functions
│   ├── tool-registry.ts      ← Base tool allowlist/blocklist
│   └── index.ts
├── package.json
└── tsconfig.json
```

---

## 10. PER-WORKER DEPLOYMENT MATRIX

| Worker | Domain | D1 Database | Sprint | CI Status |
|---|---|---|---|---|
| W1 Growth | `ai-growth-operator.*.workers.dev` | `worker-growth-production` | A2 | 🔴 Not started |
| W2 SDR | `ai-sdr-operator.*.workers.dev` | `worker-sdr-production` | A3 | 🔴 Not started |
| W3 Support | `ai-support-docs-operator.*.workers.dev` | `worker-support-production` | A5 | 🔴 Not started |
| W4 Finance | `ai-finance-ops-assistant.*.workers.dev` | `worker-finance-production` | A5 | 🔴 Not started |
| W5 Research | `ai-research-market-intel.*.workers.dev` | `worker-research-production` | A6 | 🔴 Not started |
| W6 QA | `ai-qa-research-analyst.*.workers.dev` | `worker-qa-production` | A6 | 🔴 Not started |
| W7 Copilot | `founder-copilot-chamber.pages.dev` | `copilot-production` | A4 | 🔴 Not started |

---

**Status:** 🆕 v1.0 · 26 April 2026 · Session 6
**Dokumen ini:** `docs/ai-employee/DOC-26-DEPLOYMENT-PIPELINE-GUIDE.md`

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— `main` = production. Green before merge. Evidence every deploy. No exceptions.*
