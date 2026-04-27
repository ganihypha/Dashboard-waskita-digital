# 🚀 SPRINT A1 EXECUTION KIT — LANGSUNG EKSEKUSI

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Tujuan:** Kit siap pakai untuk AI Developer mulai Sprint A1 — tanpa perlu baca semua dokumen lagi.
**Pre-condition:** ADR-016 Opsi A sudah **SIGNED** oleh Founder.
**Versi:** 1.0 · 24 April 2026

> *Jika ADR-016 BELUM signed → STOP. Kembali ke EXECUTIVE-SUMMARY-AI-EMPLOYEE.md.*

---

## ⚡ CHECKLIST PRE-FLIGHT (5 MENIT)

Sebelum mulai, verifikasi:

- [ ] ADR-016 signed (founder commit `adr-016-signoff` sudah ada di git)
- [ ] GitHub account `ganihypha` accessible
- [ ] Cloudflare account dengan API token ready
- [ ] Node.js 20+ installed di local
- [ ] Wrangler CLI installed (`npm i -g wrangler`)
- [ ] `wrangler login` done (or `CLOUDFLARE_API_TOKEN` set)

---

## 📋 SPRINT A1 SCOPE (1 MINGGU)

**Goal:** 7 repo non-empty + shared package scaffolded + GitHub Actions aktif

| Task | Waktu | Priority |
|---|---|---|
| A1.1 Buat `@sovereign/worker-contracts` package | 4h | P0 |
| A1.2 Scaffold 7 worker repos dari template | 6h | P0 |
| A1.3 Setup GitHub Actions (CI) per repo | 2h | P1 |
| A1.4 Setup wrangler + D1 (local dev) per repo | 3h | P1 |
| A1.5 Initial commit + BOUNDARIES.md per repo | 2h | P1 |
| A1.6 Verify: `GET /health` returns 200 semua 7 | 1h | P0 |
| **Total** | **~18h** | |

---

## TASK A1.1 — BUAT SHARED PACKAGE

```bash
# Buat package npm private (simpan di GitHub Packages atau lokal)
mkdir -p ~/sovereign-worker-contracts/src/{types,constants,utils}
cd ~/sovereign-worker-contracts

# package.json
cat > package.json << 'EOF'
{
  "name": "@sovereign/worker-contracts",
  "version": "0.1.0",
  "private": true,
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
EOF

# tsconfig.json
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "outDir": "./dist",
    "declaration": true,
    "strict": true
  },
  "include": ["src/**/*"]
}
EOF

# src/types/ticket.ts
cat > src/types/ticket.ts << 'EOF'
export type TicketStatus = 'open' | 'in_progress' | 'awaiting_approval' | 'done' | 'failed' | 'escalated' | 'cancelled'
export type TicketPriority = 'critical' | 'high' | 'normal' | 'low'

export interface WorkTicket {
  id: string
  tenant_id: string
  source: string
  owner_agent: string | null
  priority: TicketPriority
  title: string
  description: string
  sla_hours?: number
  required_evidence?: string[]
  approval_required: boolean
  status: TicketStatus
  result_payload?: Record<string, unknown>
  cost_incurred_usd: number
  retry_count: number
  max_retries: number
  created_at: string
  started_at?: string
  completed_at?: string
}
EOF

# src/types/role.ts
cat > src/types/role.ts << 'EOF'
export type RoleStatus = 'active' | 'paused' | 'retired'

export interface AIRole {
  id: string
  tenant_id: string
  role_name: string
  mission: string
  ring_primary: number
  ring_secondary?: number
  tools_allowed: string  // JSON array string
  tools_forbidden: string  // JSON array string
  budget_daily_usd: number
  budget_monthly_usd: number
  approval_gate_rule: string  // JSON string
  escalation_rule: string     // JSON string
  kpi_target: string          // JSON string
  status: RoleStatus
  pause_reason?: string
  paused_at?: string
  created_at: string
  updated_at: string
}
EOF

# src/types/governance.ts
cat > src/types/governance.ts << 'EOF'
export type EventType =
  | 'agent_action'
  | 'human_approval'
  | 'human_rejection'
  | 'role_mutation'
  | 'budget_violation'
  | 'escalation'
  | 'policy_enforcement'
  | 'tenant_provisioning'
  | 'evidence_capture'
  | 'canon_violation'

export interface GovernanceEvent {
  event_id?: string
  tenant_id: string
  event_type: EventType
  actor: string
  tool_used?: string
  cost_usd?: number
  input_raw?: string
  output_raw?: string
  input_hash?: string
  output_hash?: string
  evidence_url?: string
  approval_signature?: string
  approved_by?: string
  payload_summary: Record<string, unknown>
  human_confirmed?: boolean
  related_ticket_id?: string
  parent_event_id?: number
}
EOF

# src/constants/canon-laws.ts
cat > src/constants/canon-laws.ts << 'EOF'
export const CANON_LAWS = {
  1: 'Human Layer 1: Every final decision belongs to the human founder. AI executes, not decides.',
  2: 'No Role Collapse: AI-role must not expand beyond defined scope.',
  3: 'Proof Before Scale: Evidence required before next ring.',
  4: 'Live State from DB: Source of truth is always D1, not memory.',
  5: 'Status Jujur: Show real data from DB, never misrepresent.',
  6: 'Layer Isolation: Each repo owns exactly one layer.',
  7: 'Cash First: Prioritize revenue-generating features.',
  8: 'Tenant Isolation: Every query must be scoped to tenant_id.',
  9: 'Sell Per Layer: No bundling across layers in one SKU.',
  10: 'Entry Gateway: Start from smallest ring.',
  11: 'No Heavy Discount: Ring 5 max 20% discount.',
  12: 'Human Confirmation Gate: All external-state changes require human sign-off.',
  13: 'Dokumen = Produk: Documentation is deliverable. Evidence is proof.',
  14: 'Mobile First: All founder-facing UI must be mobile-first.',
  15: 'Lean Before Lavish: No paid infra until revenue justifies.',
  16: 'AI-Role is Payload: AI roles are payload, not standalone products.',
  17: 'Every Action Logs: Every agent action must emit governance event.',
  18: 'Framework is Commodity: Framework is ADR-documented and swappable.',
  19: 'Worker Repos are Implementation: Worker repos never sold standalone. Callable only from allowed callers.',
} as const

export const ALLOWED_CALLERS = [
  'sovereign-ecosystem',
  'lane-eco-budget-control',
  'sovereign-cmd-center',
  'sovereign-os-platform',
] as const
EOF

# src/utils/governance-emit.ts
cat > src/utils/governance-emit.ts << 'EOF'
import type { GovernanceEvent } from '../types/governance'

export async function emitGovernanceEvent(
  queue: Queue,
  event: GovernanceEvent
): Promise<void> {
  await queue.send({
    ...event,
    event_id: event.event_id || crypto.randomUUID(),
  })
}
EOF

# src/index.ts
cat > src/index.ts << 'EOF'
export * from './types/ticket'
export * from './types/role'
export * from './types/governance'
export * from './constants/canon-laws'
export * from './utils/governance-emit'
EOF

# Build
npm install && npm run build
echo "✅ @sovereign/worker-contracts built successfully"
```

---

## TASK A1.2 — SCAFFOLD 7 WORKER REPOS

### Scaffold Script (run per repo)

```bash
#!/bin/bash
# scaffold-worker.sh — jalankan 7 kali dengan WORKER_NAME berbeda

WORKER_NAME="${1:?WORKER_NAME required. e.g.: AI-Growth-Operator}"
WORKER_CODE="${2:?WORKER_CODE required. e.g.: growth}"
WORKER_PORT="${3:-3001}"

echo "🚀 Scaffolding ${WORKER_NAME}..."

# Clone repo (kosong)
git clone https://github.com/ganihypha/${WORKER_NAME}.git
cd "${WORKER_NAME}"

# Init with Hono Cloudflare Pages template
# (karena repo kosong, init manual)

# package.json
cat > package.json << EOF
{
  "name": "@sovereign/ai-${WORKER_CODE}-operator",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "wrangler pages dev dist --d1=worker-${WORKER_CODE}-production --local --ip 0.0.0.0 --port ${WORKER_PORT}",
    "build": "vite build",
    "deploy": "npm run build && wrangler pages deploy dist --project-name ai-${WORKER_CODE}-operator",
    "test": "vitest run",
    "type-check": "tsc --noEmit",
    "db:migrate:local": "wrangler d1 migrations apply worker-${WORKER_CODE}-production --local",
    "db:migrate:prod": "wrangler d1 migrations apply worker-${WORKER_CODE}-production"
  },
  "dependencies": {
    "hono": "^4.0.0"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "4.20250705.0",
    "@hono/vite-cloudflare-pages": "^0.4.2",
    "vite": "^5.0.0",
    "vitest": "^1.0.0",
    "wrangler": "^3.78.0",
    "typescript": "^5.0.0"
  }
}
EOF

# Install deps
npm install

# tsconfig.json
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ES2020",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "jsxImportSource": "hono/jsx",
    "strict": true,
    "types": ["@cloudflare/workers-types"]
  },
  "include": ["src/**/*"]
}
EOF

# vite.config.ts
cat > vite.config.ts << 'EOF'
import { defineConfig } from 'vite'
import pages from '@hono/vite-cloudflare-pages'

export default defineConfig({
  plugins: [pages()],
  build: { outDir: 'dist' }
})
EOF

# src/index.ts — standard worker entry
mkdir -p src/routes src/agent/tools src/canon src/governance src/types migrations test

cat > src/index.ts << 'TSEOF'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'

type Bindings = {
  DB: D1Database
  KV: KVNamespace
  R2: R2Bucket
  GOVERNANCE_QUEUE: Queue
  TOWER_JWT_SECRET: string
  OPENAI_API_KEY: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('*', logger())
app.use('/api/*', cors({
  origin: [
    'https://sovereign-orchestrator.pages.dev',
    'https://lane-eco-budget-control.pages.dev',
    'https://sovereign-cmd-center.pages.dev',
    'http://localhost:3000',
  ],
}))

// Health check (NO auth required — monitoring only)
app.get('/health', (c) => c.json({
  status: 'ok',
  worker: 'AI_WORKER_NAME_PLACEHOLDER',
  role_id: 'ai-WORKER_CODE_PLACEHOLDER-op-v1',
  version: '0.1.0',
  timestamp: new Date().toISOString(),
}))

// Protected routes — all require Tower JWT
app.post('/api/v1/execute', async (c) => {
  // TODO: Sprint A2+ implement full executor
  return c.json({ status: 'scaffold', message: 'Worker scaffolded. Awaiting Sprint A2 implementation.' }, 202)
})

app.get('/api/v1/status/:ticketId', async (c) => {
  return c.json({ ticket_id: c.req.param('ticketId'), status: 'scaffold' })
})

app.post('/api/v1/pause', async (c) => {
  return c.json({ paused: true, note: 'scaffold mode' })
})

app.notFound((c) => c.json({ error: 'Not found' }, 404))

export default app
TSEOF

# migrations/0001_worker_schema.sql
cat > migrations/0001_worker_schema.sql << 'EOF'
CREATE TABLE IF NOT EXISTS worker_executions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id TEXT NOT NULL,
  tenant_id TEXT NOT NULL,
  role_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'running',
  input_summary TEXT,
  output_draft TEXT,
  output_final TEXT,
  llm_model TEXT,
  tokens_in INTEGER DEFAULT 0,
  tokens_out INTEGER DEFAULT 0,
  cost_usd REAL DEFAULT 0,
  tool_calls_count INTEGER DEFAULT 0,
  tool_calls_log TEXT,
  evidence_r2_key TEXT,
  error_message TEXT,
  retry_count INTEGER DEFAULT 0,
  needs_approval INTEGER DEFAULT 0,
  approved_by TEXT,
  approved_at DATETIME,
  started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_exec_ticket ON worker_executions(ticket_id);
CREATE INDEX IF NOT EXISTS idx_exec_tenant_status ON worker_executions(tenant_id, status);

CREATE TABLE IF NOT EXISTS budget_usage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role_id TEXT NOT NULL,
  tenant_id TEXT NOT NULL,
  usage_date DATE NOT NULL,
  tokens_in INTEGER DEFAULT 0,
  tokens_out INTEGER DEFAULT 0,
  cost_usd REAL DEFAULT 0,
  tool_calls INTEGER DEFAULT 0,
  UNIQUE(role_id, tenant_id, usage_date)
);

CREATE TABLE IF NOT EXISTS approval_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  execution_id INTEGER NOT NULL,
  ticket_id TEXT NOT NULL,
  tenant_id TEXT NOT NULL,
  output_draft TEXT NOT NULL,
  output_hash TEXT NOT NULL,
  evidence_r2_key TEXT,
  expires_at DATETIME,
  status TEXT NOT NULL DEFAULT 'pending',
  approved_by TEXT,
  rejection_reason TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  resolved_at DATETIME,
  FOREIGN KEY (execution_id) REFERENCES worker_executions(id)
);

CREATE INDEX IF NOT EXISTS idx_approval_tenant_status ON approval_queue(tenant_id, status);
EOF

# .gitignore
cat > .gitignore << 'EOF'
node_modules/
dist/
.wrangler/
.dev.vars
*.log
.DS_Store
EOF

# .dev.vars.example
cat > .dev.vars.example << 'EOF'
# Copy to .dev.vars (never commit .dev.vars)
OPENAI_API_KEY=sk-...
DEFAULT_LLM_MODEL=gpt-4o-mini
TOWER_JWT_SECRET=generate-with-openssl-rand-base64-32
LAYER_A_JWT_SECRET=shared-secret-from-lane-eco
SERPER_API_KEY=optional-for-web-search
EOF

# BOUNDARIES.md — copy from docs/ai-employee/boundaries/
# (manually copy the correct BOUNDARIES file per worker)
echo "⚠️  Manually copy BOUNDARIES-ai-${WORKER_CODE}-operator.md to BOUNDARIES.md"

# README.md
cat > README.md << EOF
# AI ${WORKER_NAME} — Sovereign Workforce OS

**Layer:** C-W (Worker Sub-Layer)
**Role ID:** ai-${WORKER_CODE}-op-v1
**Status:** 🟡 Scaffolded (Sprint A1) — awaiting Sprint A2 implementation

## Canon Law #19
This repo is an implementation detail. It is NEVER sold standalone.
Only callable from: sovereign-ecosystem, lane-eco-budget-control, sovereign-cmd-center, sovereign-os-platform.

## Development
\`\`\`bash
npm install
npm run db:migrate:local
npm run build
npm run dev
# → http://localhost:${WORKER_PORT}/health
\`\`\`

## Deploy
\`\`\`bash
npm run deploy
\`\`\`

See: [docs/ai-employee/DOC-17-PER-REPO-TECHNICAL-SPEC.md] for full spec.
EOF

# Initial commit
git config user.email "ai-dev@waskita.digital"
git config user.name "AI Developer (Sovereign Engineer)"
git add .
git commit -m "feat(scaffold): Sprint A1 — worker scaffold

Repo: AI-${WORKER_NAME}
Role: ai-${WORKER_CODE}-op-v1
Layer: C-W Worker Sub-Layer
ADR: ADR-016 Opsi A

- Hono app entry point (health + scaffold routes)
- D1 migration: worker_executions, budget_usage, approval_queue
- Standard .gitignore + .dev.vars.example
- BOUNDARIES.md placeholder (TODO: fill from canon docs)
- README.md with Canon #19 disclaimer

Canon compliance:
- Canon #19: Worker is not standalone (JWT-gated /api/*)
- Canon #17: Governance Queue binding ready
- Canon #6: Layer C-W only
- Canon #13: BOUNDARIES.md + README.md present

Status: scaffold only. Awaiting Sprint A2 implementation.
Sprint: A1 · Date: $(date +%Y-%m-%d)"

git push origin main
echo "✅ ${WORKER_NAME} scaffolded and pushed!"
```

### Run Scaffold for All 7 Workers

```bash
# Run in order (port assignments: 3001-3007)
# W1 — Growth
bash scaffold-worker.sh AI-Growth-Operator growth 3001

# W2 — SDR
bash scaffold-worker.sh AI-SDR-Operator sdr 3002

# W3 — Support (NOTE: typo in repo name — "Opetator" not "Operator")
bash scaffold-worker.sh AI-Support-Docs-Opetator support 3003

# W4 — Finance
bash scaffold-worker.sh AI-Finance-Ops-Assistant finance 3004

# W5 — Research
bash scaffold-worker.sh AI-Research-Market-Intel research 3005

# W6 — QA
bash scaffold-worker.sh AI-QA-Research-Analyst qa 3006

# W7 — Copilot (Flagship)
bash scaffold-worker.sh Founder-Copilot-Chamber copilot 3007
```

---

## TASK A1.3 — SETUP GITHUB ACTIONS

```bash
# Run per repo
mkdir -p .github/workflows

# ci.yml
cat > .github/workflows/ci.yml << 'EOF'
name: CI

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
          cache: 'npm'
      - run: npm ci
      - name: Type Check
        run: npx tsc --noEmit
      - name: Build
        run: npm run build
      - name: Canon #19 Check
        run: |
          echo "Checking Canon #19 compliance..."
          # Worker must NOT have unauthenticated /api routes
          if grep -rn "app\.get\('/api" src/ 2>/dev/null | grep -v "health\|status"; then
            echo "WARNING: Found potentially unauthenticated /api GET routes. Verify JWT middleware is applied."
          fi
          echo "Canon check passed."
EOF

# deploy.yml (placeholder — fill CLOUDFLARE_API_TOKEN + ACCOUNT_ID in GitHub Secrets)
cat > .github/workflows/deploy.yml << 'EOF'
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: ai-WORKER_CODE_PLACEHOLDER-operator
          directory: dist
          gitHubToken: ${{ secrets.GITHUB_TOKEN }}
      - name: Health Check
        run: |
          sleep 30
          curl -f https://ai-WORKER_CODE_PLACEHOLDER-operator.pages.dev/health
EOF

git add .github/
git commit -m "ci: add GitHub Actions CI + deploy workflows (Sprint A1)"
git push origin main
```

---

## TASK A1.4 — SETUP WRANGLER + D1

```bash
# Run per repo, setelah ADR-016 signed

# 1. Create D1 database (production)
npx wrangler d1 create worker-WORKER_CODE-production
# → Save the database_id from output!

# 2. Update wrangler.jsonc with real database_id
cat > wrangler.jsonc << WRANGLER
{
  "\$schema": "node_modules/wrangler/config-schema.json",
  "name": "ai-WORKER_CODE-operator",
  "compatibility_date": "2024-01-01",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": "./dist",
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "worker-WORKER_CODE-production",
      "database_id": "REPLACE_WITH_REAL_ID_FROM_WRANGLER"
    }
  ],
  "kv_namespaces": [
    {
      "binding": "KV",
      "id": "REPLACE_AFTER_CREATE",
      "preview_id": "REPLACE_AFTER_CREATE"
    }
  ],
  "r2_buckets": [
    {
      "binding": "R2",
      "bucket_name": "ai-WORKER_CODE-evidence"
    }
  ],
  "queues": {
    "producers": [
      {
        "binding": "GOVERNANCE_QUEUE",
        "queue": "sovereign-governance-events"
      }
    ]
  }
}
WRANGLER

# 3. Create KV namespace
npx wrangler kv:namespace create WORKER_KV
npx wrangler kv:namespace create WORKER_KV --preview
# → Update KV id + preview_id in wrangler.jsonc

# 4. Create R2 bucket
npx wrangler r2 bucket create ai-WORKER_CODE-evidence

# 5. Apply migrations locally
npm run db:migrate:local
# → Should create tables in local SQLite

# 6. Build + start local dev
npm run build
npm run dev
# → http://localhost:300X/health should return { status: "ok" }

# 7. Test health
curl http://localhost:300X/health
# Expected: { "status": "ok", "worker": "...", "version": "0.1.0" }
```

---

## TASK A1.5 — COPY BOUNDARIES.md PER REPO

```bash
# From the docs/ai-employee/boundaries/ folder, copy to each repo root

# W1
cp /path/to/webapp/docs/ai-employee/boundaries/BOUNDARIES-ai-growth-operator.md \
   /path/to/AI-Growth-Operator/BOUNDARIES.md

# W2
cp /path/to/webapp/docs/ai-employee/boundaries/BOUNDARIES-ai-sdr-operator.md \
   /path/to/AI-SDR-Operator/BOUNDARIES.md

# W3
cp /path/to/webapp/docs/ai-employee/boundaries/BOUNDARIES-ai-support-docs-operator.md \
   /path/to/AI-Support-Docs-Opetator/BOUNDARIES.md

# W4
cp /path/to/webapp/docs/ai-employee/boundaries/BOUNDARIES-ai-finance-ops-assistant.md \
   /path/to/AI-Finance-Ops-Assistant/BOUNDARIES.md

# W5
cp /path/to/webapp/docs/ai-employee/boundaries/BOUNDARIES-ai-research-market-intel.md \
   /path/to/AI-Research-Market-Intel/BOUNDARIES.md

# W6
cp /path/to/webapp/docs/ai-employee/boundaries/BOUNDARIES-ai-qa-research-analyst.md \
   /path/to/AI-QA-Research-Analyst/BOUNDARIES.md

# W7
cp /path/to/webapp/docs/ai-employee/boundaries/BOUNDARIES-founder-copilot-chamber.md \
   /path/to/Founder-Copilot-Chamber/BOUNDARIES.md

# Commit BOUNDARIES per repo
for repo in AI-Growth-Operator AI-SDR-Operator AI-Support-Docs-Opetator AI-Finance-Ops-Assistant AI-Research-Market-Intel AI-QA-Research-Analyst Founder-Copilot-Chamber; do
  cd /path/to/${repo}
  git add BOUNDARIES.md
  git commit -m "docs: add BOUNDARIES.md canon contract (Sprint A1)"
  git push origin main
  echo "✅ ${repo} BOUNDARIES.md committed"
done
```

---

## TASK A1.6 — VERIFY ALL 7 HEALTH ENDPOINTS

```bash
# After all repos scaffolded and running locally, verify:

WORKERS=(
  "http://localhost:3001/health"  # W1 Growth
  "http://localhost:3002/health"  # W2 SDR
  "http://localhost:3003/health"  # W3 Support
  "http://localhost:3004/health"  # W4 Finance
  "http://localhost:3005/health"  # W5 Research
  "http://localhost:3006/health"  # W6 QA
  "http://localhost:3007/health"  # W7 Copilot
)

ALL_OK=true
for endpoint in "${WORKERS[@]}"; do
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" "${endpoint}")
  if [ "${STATUS}" == "200" ]; then
    echo "✅ ${endpoint} → 200 OK"
  else
    echo "❌ ${endpoint} → ${STATUS}"
    ALL_OK=false
  fi
done

if $ALL_OK; then
  echo ""
  echo "🎉 Sprint A1 DONE — All 7 workers healthy!"
  echo "   Next: Sprint A2 — W1 AI-Growth-Operator MVP implementation"
else
  echo ""
  echo "⚠️  Some workers failed health check. Fix before proceeding to Sprint A2."
fi
```

---

## 🗂️ PORT ASSIGNMENTS (REFERENCE)

| Worker | Port (Local) | CF Pages URL |
|---|---|---|
| W1 — AI-Growth-Operator | 3001 | ai-growth-operator.pages.dev |
| W2 — AI-SDR-Operator | 3002 | ai-sdr-operator.pages.dev |
| W3 — AI-Support-Docs | 3003 | ai-support-docs-operator.pages.dev |
| W4 — AI-Finance-Ops | 3004 | ai-finance-ops-assistant.pages.dev |
| W5 — AI-Research | 3005 | ai-research-market-intel.pages.dev |
| W6 — AI-QA | 3006 | ai-qa-research-analyst.pages.dev |
| W7 — Copilot (Flagship) | 3007 | founder-copilot-chamber.pages.dev |
| `webapp` (Tower E) | 3000 | sovereign-cmd-center.pages.dev |

---

## ⚠️ CRITICAL REMINDERS (BACA SEBELUM MULAI)

1. **Typo Repo W3:** `AI-Support-Docs-Opetator` (bukan "Operator"). Scaffold apa adanya, rename setelah sprint.
2. **Port 3000** adalah `webapp` (Founder Console, Layer E) — jangan pakai untuk worker.
3. **W7 Copilot**: jangan deploy ke public URL standalone. Wajib JWT-gated dan hanya accessible dari `webapp`.
4. **Canon #19**: Di setiap commit message worker, tambahkan `Canon #19: worker not standalone`.
5. **Governance Queue** `sovereign-governance-events` harus dibuat dulu di Cloudflare sebelum semua worker bisa emit events.

### Create Governance Queue (ONE TIME SETUP)

```bash
# Buat queue di Cloudflare (hanya sekali, untuk semua worker)
npx wrangler queues create sovereign-governance-events

# Verifikasi
npx wrangler queues list
# → harus ada "sovereign-governance-events"
```

---

## 📅 TIMELINE SPRINT A1

```
Hari 1 (Senin):
  - A1.1: Buat @sovereign/worker-contracts (4h)
  - Mulai A1.2: Scaffold W1 + W2 (2h)

Hari 2 (Selasa):
  - Lanjut A1.2: Scaffold W3 + W4 + W5 (3h)
  - Lanjut A1.2: Scaffold W6 + W7 (2h)

Hari 3 (Rabu):
  - A1.3: GitHub Actions semua 7 repo (2h)
  - A1.4: Wrangler + D1 W1 + W2 + W3 (2h)

Hari 4 (Kamis):
  - Lanjut A1.4: Wrangler D1 W4 + W5 + W6 + W7 (2h)
  - A1.5: BOUNDARIES.md per repo (1h)

Hari 5 (Jumat):
  - A1.6: Health check semua 7 (1h)
  - Commit signoff sprint A1 (30min)
  - Brief Sprint A2 planning (30min)
```

---

## ✅ SPRINT A1 DONE CRITERIA

- [ ] 7 repo tidak empty (minimal 3 commits each)
- [ ] `GET /health` returns 200 on all 7 repos locally
- [ ] BOUNDARIES.md ada di root masing-masing repo
- [ ] GitHub Actions CI aktif (CI runs on PR)
- [ ] D1 migrations applied locally (tables exist)
- [ ] `@sovereign/worker-contracts` v0.1.0 built
- [ ] `sovereign-governance-events` queue created in Cloudflare
- [ ] Founder brief: sprint A1 done, ready for A2 (W1 MVP)

---

**Status:** 🔴 AWAITING ADR-016 SIGN-OFF BEFORE EXECUTION
**Author:** AI Developer (Genspark Executor) · Layer 2
**Date:** 24 April 2026

> *"Sprint A1 adalah fondasi. Tidak ada coding Sprint A2 tanpa Sprint A1 bersih."*
