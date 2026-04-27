# 🔧 DOC 17 — PER-REPO TECHNICAL SPEC · 7 AI EMPLOYEE WORKERS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama:** Haidar Faras Maulia
**Versi Dokumen:** 1.0 · 24 April 2026
**Basis:** DOC 11 §3 · DOC 12 §3–§7 · ADR-016 Opsi A · DESIGN-all-workers.md
**Prerequisite:** ADR-016 signed (Opsi A) sebelum implementasi apapun.

> *Spesifikasi teknis lengkap per-repo: file structure, schema DDL, API contract, wrangler config, env vars, CI/CD, test strategy — untuk 7 AI Employee worker repos.*

---

## 📑 DAFTAR ISI

1. Shared Architecture Pattern (Berlaku untuk Semua 7 Worker)
2. W1 — AI-Growth-Operator (Tech Spec Lengkap)
3. W2 — AI-SDR-Operator
4. W3 — AI-Support-Docs-Operator
5. W4 — AI-Finance-Ops-Assistant
6. W5 — AI-Research-Market-Intel
7. W6 — AI-QA-Research-Analyst
8. W7 — Founder-Copilot-Chamber (Flagship)
9. Shared Package: `@sovereign/worker-contracts`
10. CI/CD Pipeline (GitHub Actions)
11. Secret Management per Worker
12. Integration Test Harness

---

## 1. SHARED ARCHITECTURE PATTERN

### 1.1. Directory Structure (Setiap Worker)

```
AI-{Worker}-Repo/
├── .github/
│   └── workflows/
│       ├── ci.yml              # Lint + test + type-check on PR
│       └── deploy.yml          # Deploy to CF Pages on main push
├── src/
│   ├── index.ts                # Hono app entry point (health + router)
│   ├── agent/
│   │   ├── executor.ts         # Main AI execution logic
│   │   ├── tools/              # Tool implementations (web_search, email_draft, etc.)
│   │   │   ├── web-search.ts
│   │   │   ├── llm-call.ts
│   │   │   └── index.ts        # Tool registry (allowlist enforced here)
│   │   ├── prompts/
│   │   │   ├── system.ts       # System prompt builder (from Role Registry)
│   │   │   └── templates/      # Per-task prompt templates
│   │   └── budget.ts           # Budget tracking + enforcement
│   ├── canon/
│   │   ├── rules.ts            # Canon Law #19 enforcement checks
│   │   └── violations.ts       # Violation types + handlers
│   ├── governance/
│   │   ├── ledger.ts           # Ledger event emit (via CF Queues → Layer D)
│   │   └── evidence.ts         # R2 evidence storage
│   ├── routes/
│   │   ├── health.ts           # GET /health (mandatory)
│   │   ├── execute.ts          # POST /execute (trigger task)
│   │   ├── status.ts           # GET /status/:ticketId
│   │   └── pause.ts            # POST /pause (emergency stop)
│   └── types/
│       ├── env.ts              # Cloudflare bindings interface
│       ├── ticket.ts           # WorkTicket type
│       └── role.ts             # AIRole type (from Layer A)
├── migrations/
│   └── 0001_worker_schema.sql  # Worker-specific D1 tables
├── test/
│   ├── executor.test.ts        # Unit tests for executor
│   ├── tools.test.ts           # Tool registry tests
│   └── canon.test.ts           # Canon Law #19 enforcement tests
├── .dev.vars                   # Local env vars (gitignored)
├── .dev.vars.example           # Template (committed)
├── .gitignore
├── BOUNDARIES.md               # Canon contract (from boundaries/ folder)
├── CHANGELOG.md
├── README.md
├── package.json
├── tsconfig.json
├── vite.config.ts
└── wrangler.jsonc
```

### 1.2. Standard `package.json`

```json
{
  "name": "@sovereign/ai-{worker-name}",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "wrangler pages dev dist --d1=worker-{name}-production --local --ip 0.0.0.0 --port 3001",
    "build": "vite build",
    "deploy": "npm run build && wrangler pages deploy dist --project-name ai-{worker-name}",
    "test": "vitest run",
    "test:watch": "vitest",
    "type-check": "tsc --noEmit",
    "lint": "eslint src --ext .ts",
    "db:migrate:local": "wrangler d1 migrations apply worker-{name}-production --local",
    "db:migrate:prod": "wrangler d1 migrations apply worker-{name}-production",
    "db:seed": "wrangler d1 execute worker-{name}-production --local --file=./seed.sql"
  },
  "dependencies": {
    "hono": "^4.0.0",
    "@sovereign/worker-contracts": "^0.1.0"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "4.20250705.0",
    "@hono/vite-cloudflare-pages": "^0.4.2",
    "vite": "^5.0.0",
    "vitest": "^1.0.0",
    "wrangler": "^3.78.0",
    "typescript": "^5.0.0",
    "eslint": "^8.0.0"
  }
}
```

### 1.3. Standard `wrangler.jsonc` Template

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "ai-{worker-name}",
  "compatibility_date": "2024-01-01",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": "./dist",

  // Worker-specific D1 (execution log + agent state)
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "worker-{name}-production",
      "database_id": "REPLACE_AFTER_CREATE"
    }
  ],

  // KV: budget counter + execution cache
  "kv_namespaces": [
    {
      "binding": "KV",
      "id": "REPLACE_AFTER_CREATE",
      "preview_id": "REPLACE_AFTER_CREATE"
    }
  ],

  // R2: evidence storage (output hash + raw artifacts)
  "r2_buckets": [
    {
      "binding": "R2",
      "bucket_name": "ai-{worker-name}-evidence"
    }
  ],

  // Cloudflare Queue: emit governance events → Layer D (Sovereign-os-platform)
  "queues": {
    "producers": [
      {
        "binding": "GOVERNANCE_QUEUE",
        "queue": "sovereign-governance-events"
      }
    ]
  },

  // Cron triggers: schedule periodic worker tasks
  "triggers": {
    "crons": ["0 1 * * *"]  // Daily 01:00 UTC — customize per worker
  }
}
```

### 1.4. Standard ENV vars (`.dev.vars.example`)

```bash
# LLM Provider (Bring-Your-Own, per tenant via Layer A)
OPENAI_API_KEY=sk-...             # atau dari Layer A dynamically
DEFAULT_LLM_MODEL=gpt-4o-mini     # Fase 0-2 default

# Layer A — Role Registry URL (Lane-eco-budget-control-system)
LAYER_A_API_URL=https://lane-eco-budget-control.pages.dev
LAYER_A_JWT_SECRET=<HMAC secret shared dengan Lane-eco>

# Layer D — Governance Queue (Sovereign-os-platform)
GOVERNANCE_QUEUE_URL=https://sovereign-os-platform.pages.dev
GOVERNANCE_QUEUE_SECRET=<HMAC secret>

# Layer C — Tower (caller JWT validation)
TOWER_JWT_SECRET=<JWT secret for validating caller identity>

# Search (optional, per tool)
SERPER_API_KEY=<Serper API key for web_search>

# Email (optional, per tool)
RESEND_API_KEY=re_<key>

# Worker-specific secrets (defined per worker below)
```

### 1.5. Standard `src/index.ts` Pattern

```typescript
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { jwt } from 'hono/jwt'
import { logger } from 'hono/logger'
import { healthRoute } from './routes/health'
import { executeRoute } from './routes/execute'
import { statusRoute } from './routes/status'
import { pauseRoute } from './routes/pause'
import { checkCanon19 } from './canon/rules'

type Bindings = {
  DB: D1Database
  KV: KVNamespace
  R2: R2Bucket
  GOVERNANCE_QUEUE: Queue
  TOWER_JWT_SECRET: string
  LAYER_A_JWT_SECRET: string
  OPENAI_API_KEY: string
  DEFAULT_LLM_MODEL: string
  SERPER_API_KEY: string
}

const app = new Hono<{ Bindings: Bindings }>()

// Logging
app.use('*', logger())

// CORS — only allow Tower (Layer C) as caller
app.use('/api/*', cors({
  origin: [
    'https://sovereign-orchestrator.pages.dev', // Tower (Layer C)
    'https://lane-eco-budget-control.pages.dev', // Lane-eco (Layer B/A)
    'https://sovereign-cmd-center.pages.dev',    // webapp (Layer E)
    'http://localhost:3000',                      // local dev
  ],
}))

// JWT validation — caller MUST present signed JWT from Tower
app.use('/api/*', jwt({ secret: (c) => c.env.TOWER_JWT_SECRET }))

// Canon #19 check middleware — worker NEVER acts as standalone product
app.use('/api/*', async (c, next) => {
  const violation = checkCanon19(c.req.header('x-caller-repo'), c.req.header('x-caller-ring'))
  if (violation) {
    return c.json({ error: 'Canon #19 violation', detail: violation }, 403)
  }
  await next()
})

// Routes
app.route('/health', healthRoute)
app.route('/api/v1/execute', executeRoute)
app.route('/api/v1/status', statusRoute)
app.route('/api/v1/pause', pauseRoute)

// 404
app.notFound((c) => c.json({ error: 'Not found' }, 404))

export default app
```

### 1.6. Canon #19 Enforcement (`src/canon/rules.ts`)

```typescript
// Canon Law #19: Worker Repos are Implementation, Never SKU
// Worker HANYA boleh dipanggil dari: Tower, Lane-eco, webapp, SOP
// Worker TIDAK BOLEH: dijual standalone, punya domain publik terbuka, dipanggil tanpa JWT

const ALLOWED_CALLERS = [
  'sovereign-ecosystem',          // Tower (Layer C) — primary orchestrator
  'lane-eco-budget-control',      // Lane-eco (Layer A/B) — role registry + queue
  'sovereign-cmd-center',         // webapp (Layer E) — founder console
  'sovereign-os-platform',        // SOP (Layer D/L1) — governance
] as const

type AllowedCaller = typeof ALLOWED_CALLERS[number]

export function checkCanon19(
  callerRepo?: string,
  callerRing?: string
): string | null {
  // Check 1: caller must identify itself
  if (!callerRepo) {
    return 'Missing x-caller-repo header. Worker requires authenticated caller identity.'
  }

  // Check 2: caller must be in allowlist
  if (!ALLOWED_CALLERS.includes(callerRepo as AllowedCaller)) {
    return `Unauthorized caller: ${callerRepo}. Only ${ALLOWED_CALLERS.join(', ')} allowed. Canon #19: Worker is never standalone.`
  }

  // Check 3: ring context must be provided (Ring 3/4/5 only for live execution)
  if (callerRing && !['3', '4', '5'].includes(callerRing)) {
    return `Worker cannot execute for Ring ${callerRing}. Only Ring 3, 4, 5 enabled. Canon #19: ring constraint.`
  }

  return null // All good
}

// Canon #19 violation logger
export async function logCanon19Violation(
  violation: string,
  context: { callerRepo?: string; route: string; tenantId?: string },
  env: any
) {
  await env.GOVERNANCE_QUEUE.send({
    event_type: 'policy_enforcement',
    actor: 'system:canon-19-guard',
    payload: {
      canon_law: 19,
      violation,
      context,
    },
  })
}
```

### 1.7. Standard Migration (`migrations/0001_worker_schema.sql`)

```sql
-- Worker execution log (per-repo, per-ticket tracking)
CREATE TABLE IF NOT EXISTS worker_executions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id TEXT NOT NULL,                    -- from work_tickets.id in Layer B
  tenant_id TEXT NOT NULL,
  role_id TEXT NOT NULL,                      -- ai_roles.id from Layer A
  status TEXT NOT NULL DEFAULT 'running',     -- 'running' | 'done' | 'failed' | 'awaiting_approval' | 'paused'
  input_summary TEXT,                         -- brief description of task
  output_draft TEXT,                          -- draft output (if approve flow)
  output_final TEXT,                          -- final output after approval
  llm_model TEXT,                             -- which model was used
  tokens_in INTEGER DEFAULT 0,
  tokens_out INTEGER DEFAULT 0,
  cost_usd REAL DEFAULT 0,
  tool_calls_count INTEGER DEFAULT 0,
  tool_calls_log TEXT,                        -- JSON array of tool calls made
  evidence_r2_key TEXT,                       -- R2 key for raw I/O storage
  error_message TEXT,
  retry_count INTEGER DEFAULT 0,
  needs_approval INTEGER DEFAULT 0,           -- bool
  approved_by TEXT,
  approved_at DATETIME,
  started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_exec_ticket ON worker_executions(ticket_id);
CREATE INDEX IF NOT EXISTS idx_exec_tenant_status ON worker_executions(tenant_id, status);
CREATE INDEX IF NOT EXISTS idx_exec_role ON worker_executions(role_id, started_at DESC);

-- Budget usage tracker (daily reset by cron)
CREATE TABLE IF NOT EXISTS budget_usage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role_id TEXT NOT NULL,
  tenant_id TEXT NOT NULL,
  usage_date DATE NOT NULL,                   -- YYYY-MM-DD
  tokens_in INTEGER DEFAULT 0,
  tokens_out INTEGER DEFAULT 0,
  cost_usd REAL DEFAULT 0,
  tool_calls INTEGER DEFAULT 0,
  UNIQUE(role_id, tenant_id, usage_date)
);

CREATE INDEX IF NOT EXISTS idx_budget_role_date ON budget_usage(role_id, usage_date DESC);

-- Approval queue (tickets waiting founder sign-off)
CREATE TABLE IF NOT EXISTS approval_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  execution_id INTEGER NOT NULL,
  ticket_id TEXT NOT NULL,
  tenant_id TEXT NOT NULL,
  output_draft TEXT NOT NULL,                 -- what needs approval
  output_hash TEXT NOT NULL,                  -- SHA256 of draft
  evidence_r2_key TEXT,
  expires_at DATETIME,                        -- auto-reject after N hours
  status TEXT NOT NULL DEFAULT 'pending',     -- 'pending' | 'approved' | 'rejected'
  approved_by TEXT,
  rejection_reason TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  resolved_at DATETIME,
  FOREIGN KEY (execution_id) REFERENCES worker_executions(id)
);

CREATE INDEX IF NOT EXISTS idx_approval_tenant_status ON approval_queue(tenant_id, status);
```

---

## 2. W1 — AI-GROWTH-OPERATOR (SPEC LENGKAP)

**Repo:** `github.com/ganihypha/AI-Growth-Operator`
**Kode Internal:** `ai-growth-op-v1`
**Layer:** C-W (Worker, sub-Layer C)
**Ring:** Ring 3 add-on / Ring 4 include
**CF Pages Domain:** `ai-growth-operator.pages.dev`

### 2.1. Mission Statement

```
Menghasilkan 24/7 aset GTM:
- Draft konten (blog, social, email) dalam brand voice tenant
- SEO clustering dari brief founder
- Landing copy variants (A/B)
- Weekly KPI summary
NEVER: auto-publish, spend ads budget, write to production DB
```

### 2.2. Tools Allowed vs Forbidden

```typescript
// src/agent/tools/index.ts (W1-specific)
export const W1_TOOLS_ALLOWED = [
  'web_search',         // RSS + Serper API (max 200k token/day LLM)
  'llm_call',           // GPT-4o-mini default
  'seo_check',          // On-page SEO scoring (readability, keywords)
  'image_prompt_gen',   // Generate image prompts (NOT generate images)
] as const

export const W1_TOOLS_FORBIDDEN = [
  'social_post_direct', // No auto-publish to social media
  'paid_ads_spend',     // No spend budget
  'db_write_production',// No write to tenant DB directly
  'email_send',         // Draft only, never send without approval
] as const
```

### 2.3. Budget Config

```typescript
export const W1_BUDGET = {
  daily_usd: 3.00,
  monthly_usd: 90.00,
  // Cost breakdown:
  // - LLM: ~$2/day (200k tokens gpt-4o-mini = ~$2)
  // - Serper search: ~$0.50/day (50 queries × $0.01)
  // - Buffer: $0.50
  alert_threshold: 0.85,  // Alert at 85% daily usage
  hard_limit: 1.00,       // Hard stop at 100% (actually 1.0x limit)
} as const
```

### 2.4. API Contract (W1-specific)

```
POST /api/v1/execute
  Body: {
    ticket_id: string,
    tenant_id: string,
    task_type: "blog_draft" | "social_content" | "email_nurture" | "landing_copy" | "kpi_summary" | "seo_cluster",
    input: {
      brand_guideline: string,     // URL or text summary
      target_icp: string,          // ICP description
      topic: string,               // What to write about
      tone: "formal" | "casual" | "punchy",
      variants_count: number,      // 1-3 variants
      seo_keywords?: string[],     // Optional SEO target
      campaign_brief?: string,     // Optional campaign context
    }
  }
  Response: {
    execution_id: number,
    status: "queued" | "running",
    estimated_completion_ms: number
  }

POST /api/v1/execute/sync  // For small tasks < 10s (no approval needed)
  Body: same as above
  Response: {
    status: "done" | "awaiting_approval",
    output?: {
      draft_primary: string,         // Main draft (Markdown)
      draft_variants: string[],      // Alternative variants
      seo_metadata: { title, desc, keywords },
      image_prompts: string[],       // 3 thumbnail prompts
      word_count: number,
      readability_score: number,
    },
    approval_required: boolean,
    approval_id?: number,
  }

GET /api/v1/status/:ticketId
  Response: { status, output?, cost_so_far, approval_status? }

POST /api/v1/approve/:approvalId   // Called by webapp after founder approve
  Body: { approved_by: string, signature: string }
  Response: { finalized: true, output_url: string }

POST /api/v1/reject/:approvalId
  Body: { rejected_by: string, reason: string }
  Response: { rejected: true }

POST /api/v1/pause
  Body: { reason: string, tenant_id: string }
  Response: { paused: true }

GET /health
  Response: { status: "ok", role_id: "ai-growth-op-v1", version: "0.1.0", budget_today_usd: number }
```

### 2.5. System Prompt Template

```typescript
// src/agent/prompts/system.ts
export function buildW1SystemPrompt(role: AIRole, tenant: Tenant): string {
  return `
You are AI Growth Operator (W1) — a specialized marketing content assistant for ${tenant.name}.

## MISSION
Generate high-quality GTM assets (blog drafts, social posts, email copy, landing pages, SEO clusters, KPI summaries) in ${tenant.brand_voice || 'professional'} voice.

## STRICT BOUNDARIES
You MUST NOT:
- Publish content directly to any platform (always output draft for human review)
- Spend any advertising budget
- Make claims about competitor products without verified sources
- Generate content that violates brand voice 3x in a row (auto-pause)
- Write to any production database

## OUTPUT FORMAT
Always output:
1. Primary draft (Markdown, clearly labeled)
2. 2 alternative variants (clearly labeled ALT-1, ALT-2)
3. SEO metadata (title, meta description, 3-5 target keywords)
4. 3 thumbnail/image prompts

## BRAND VOICE
${role.mission}

## ESCALATION
If you detect: copyright risk, off-brand content, factual inaccuracy → add [HUMAN_REVIEW_REQUIRED: reason] at top of output.

## CURRENT ROLE CONFIG
Budget remaining today: {budget_remaining_usd} USD
Tools available: ${JSON.parse(role.tools_allowed).join(', ')}
KPI target: ${JSON.parse(role.kpi_target).draft_per_week} drafts/week with ≥ ${JSON.parse(role.kpi_target).accept_rate * 100}% accept rate
`.trim()
}
```

### 2.6. Wrangler Config (W1-specific)

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "ai-growth-operator",
  "compatibility_date": "2024-01-01",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": "./dist",
  "d1_databases": [{ "binding": "DB", "database_name": "worker-growth-production", "database_id": "REPLACE" }],
  "kv_namespaces": [{ "binding": "KV", "id": "REPLACE", "preview_id": "REPLACE" }],
  "r2_buckets": [{ "binding": "R2", "bucket_name": "ai-growth-operator-evidence" }],
  "queues": { "producers": [{ "binding": "GOVERNANCE_QUEUE", "queue": "sovereign-governance-events" }] },
  "triggers": { "crons": ["0 6 * * *"] }  // Daily 06:00 UTC — morning content batch
}
```

### 2.7. Cron Task (Daily Content Batch)

```typescript
// Triggered at 06:00 UTC daily
export default {
  async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    // Pull pending tickets from Layer B (Lane-eco Work Queue)
    const tickets = await fetchPendingTickets(env, { trigger: 'trigger:daily_content_batch' })
    
    for (const ticket of tickets) {
      ctx.waitUntil(processTicket(env, ticket))
    }
  }
}
```

---

## 3. W2 — AI-SDR-OPERATOR (SPEC LENGKAP)

**Repo:** `github.com/ganihypha/AI-SDR-Operator`
**Kode Internal:** `ai-sdr-op-v1`
**Layer:** C-W (Worker)
**Ring:** Ring 3 add-on / Ring 2 template
**CF Pages Domain:** `ai-sdr-operator.pages.dev`

### 3.1. Mission

```
Prospect research, ICP matching, first-message drafting, follow-up cadence,
CRM hygiene, meeting prep brief.
NEVER: auto-send > 1 outreach tanpa approval, bulk send > 50/day, auto-book meeting.
```

### 3.2. Tools

```typescript
export const W2_TOOLS_ALLOWED = [
  'web_search',         // LinkedIn research, company info
  'llm_call',           // Draft generation
  'crm_read',           // Read CRM data (HubSpot/Notion API)
  'crm_write',          // Write to CRM (notes, tags, status)
  'email_draft',        // Draft only — never send without approval
  'calendar_read',      // Read founder's available slots
] as const

export const W2_TOOLS_FORBIDDEN = [
  'email_send',         // Send ONLY after human approval
  'bulk_send',          // No mass outreach
  'auto_book_meeting',  // Must human confirm
  'paid_enrichment',    // No data purchase > $5/day
] as const
```

### 3.3. Budget

```typescript
export const W2_BUDGET = {
  daily_usd: 3.00,
  monthly_usd: 90.00,
  // LLM: ~$2/day, search: $0.5/day, CRM API: $0.5/day
}
```

### 3.4. API Contract (W2-specific additions)

```
POST /api/v1/execute
  task_type: "prospect_research" | "icp_matching" | "outreach_draft" | "followup_cadence" | "crm_hygiene" | "meeting_brief"
  input: {
    prospect_name?: string,
    prospect_company?: string,
    prospect_linkedin?: string,
    icp_profile: string,           // ICP definition from tenant
    previous_interactions?: string, // Prior conversation context
    product_one_liner: string,
    tone: "warm" | "direct" | "curious",
    channel: "email" | "linkedin" | "whatsapp",
  }
  
  // Special: meeting brief
  task_type: "meeting_brief"
  input: {
    prospect_id: string,           // CRM ID
    meeting_at: string,            // ISO datetime
  }
```

### 3.5. Approval Gate Logic

```typescript
// W2 approval rules:
// - FIRST outreach per ICP tier → ALWAYS require approval
// - Follow-up touches 2-4 (within approved cadence) → auto-run
// - Meeting booking → ALWAYS require human confirm
// - Response to negative reply → ALWAYS human takeover

export function requiresApproval(taskType: string, touchNumber: number): boolean {
  if (taskType === 'outreach_draft' && touchNumber === 1) return true
  if (taskType === 'meeting_brief') return true
  if (touchNumber > 4) return true  // Beyond cadence = human
  return false
}
```

---

## 4. W3 — AI-SUPPORT-DOCS-OPERATOR (SPEC LENGKAP)

**Repo:** `github.com/ganihypha/AI-Support-Docs-Opetator` ← ⚠️ TYPO, rename to `AI-Support-Docs-Operator`
**Kode Internal:** `ai-support-op-v1`
**Layer:** C-W (Worker)
**Ring:** Ring 3 add-on / Ring 4 include / Ring 6 template
**CF Pages Domain:** `ai-support-docs-operator.pages.dev`

### 4.1. Mission

```
FAQ answering, ticket triage, docs draft/update, onboarding checklist,
issue summarization, escalation routing.
NEVER: direct reply to customer without approval (except FAQ confidence > 95%).
NEVER: refund/credit action.
```

### 4.2. Tools

```typescript
export const W3_TOOLS_ALLOWED = [
  'llm_call',
  'kb_search',           // Knowledge base search (tenant's docs)
  'ticket_read',         // Read support tickets (Crisp/Intercom API)
  'docs_read',           // Read documentation site
  'docs_write_pr',       // Write docs via PR (not direct push)
  'email_draft',         // Draft suggested replies
] as const

export const W3_TOOLS_FORBIDDEN = [
  'customer_reply_direct', // Always require approval (unless T1/T2 FAQ > 95% confidence)
  'refund_action',
  'credit_action',
  'account_modification',
] as const
```

### 4.3. Tier-Based Auto-Reply Logic

```typescript
// T1 (UMKM) + T2 (Agency) — FAQ auto-reply OK if confidence > 95%
// T3+ → ALWAYS require human approval
export function canAutoReply(ticket: SupportTicket, confidence: number, tenantTier: string): boolean {
  if (['T3', 'T4', 'T5'].includes(tenantTier)) return false  // Enterprise: never auto
  if (ticket.sentiment === 'negative') return false           // Negative: never auto
  if (ticket.is_enterprise_customer) return false             // VIP: never auto
  if (confidence >= 0.95) return true                         // High confidence FAQ: OK
  return false
}
```

### 4.4. KPI Targets

```typescript
export const W3_KPI = {
  first_response_under_2h: 0.80,  // ≥ 80% first response < 2h
  csat_min: 4,                     // CSAT ≥ 4/5
  auto_resolve_rate: 0.60,         // ≥ 60% ticket auto-resolved
  // Failure: CSAT < 3/5 → pause auto-reply, full human takeover 1 week
}
```

---

## 5. W4 — AI-FINANCE-OPS-ASSISTANT (SPEC LENGKAP)

**Repo:** `github.com/ganihypha/AI-Finance-Ops-Assistant`
**Kode Internal:** `ai-finance-op-v1`
**Layer:** C-W (Worker, STRICTEST BOUNDARIES)
**Ring:** Ring 3 add-on / Ring 5 suite / Ring 7 consult
**CF Pages Domain:** `ai-finance-ops-assistant.pages.dev`

### 5.1. Mission

```
Invoice prep, contract checklist, payment reminder, cashflow labeling,
compliance reminder, document routing.
CRITICAL: EVERY financial action > Rp 500rb REQUIRES human sign-off.
NEVER: transfer payment, tax filing, sign contract.
```

### 5.2. Tools (STRICTEST)

```typescript
export const W4_TOOLS_ALLOWED = [
  'llm_call',
  'invoice_template_render', // Generate invoice PDF from template
  'accounting_read',         // Read Jurnal/Xero/QuickBooks (read-only)
  'calendar_read',           // Read tax/payment calendar
  'email_draft',             // Payment reminder drafts
] as const

export const W4_TOOLS_FORBIDDEN = [
  'payment_transfer',          // ABSOLUTE FORBIDDEN
  'tax_filing',                // ABSOLUTE FORBIDDEN  
  'contract_sign',             // ABSOLUTE FORBIDDEN
  'accounting_write',          // No modify accounting records
  'xendit_charge',             // No initiate payment
  'midtrans_charge',           // No initiate payment
] as const

// W4 canonical rule: EVERY action that touches money = require_approval = TRUE
export const W4_APPROVAL_RULE = {
  all_financial_actions: 'require_human',        // 100% approval for financial
  invoice_draft: 'require_human',                // Even draft = approval
  payment_reminder: 'require_human',             // Even reminder draft
  compliance_alert: 'auto_ok_but_log',           // Alert can auto-send, logged
  min_amount_idr_for_approval: 0,                // No minimum — all financial = approval
} as const
```

### 5.3. Anomaly Detection

```typescript
// Auto-escalate on financial anomalies
export function detectAnomalies(invoices: Invoice[], paymentLog: Payment[]): Anomaly[] {
  const anomalies: Anomaly[] = []
  
  // Invoice mismatch
  for (const invoice of invoices) {
    const payments = paymentLog.filter(p => p.invoice_id === invoice.id)
    const totalPaid = payments.reduce((s, p) => s + p.amount, 0)
    if (totalPaid !== invoice.amount && invoice.status === 'paid') {
      anomalies.push({ type: 'invoice_mismatch', invoice_id: invoice.id, expected: invoice.amount, received: totalPaid })
    }
  }
  
  // Late payment > 7 days
  const overdue = invoices.filter(i => 
    i.status === 'unpaid' && 
    new Date(i.due_date) < new Date(Date.now() - 7 * 86400000)
  )
  overdue.forEach(i => anomalies.push({ type: 'late_payment', invoice_id: i.id, days_late: Math.floor((Date.now() - new Date(i.due_date).getTime()) / 86400000) }))
  
  return anomalies
}
```

---

## 6. W5 — AI-RESEARCH-MARKET-INTEL (SPEC LENGKAP)

**Repo:** `github.com/ganihypha/AI-Research-Market-Intel`
**Kode Internal:** `ai-research-op-v1`
**Layer:** C-W (Worker)
**Ring:** Ring 4 CORE (Product I Revenue Intelligence) / Ring 3 optional / Ring 5 suite
**CF Pages Domain:** `ai-research-market-intel.pages.dev`

### 6.1. Mission

```
Competitor watch, market trend digest, buyer brief, insight summary for founder.
SPECIAL: Ring 4 CORE — this is the primary intelligence layer for founder command.
NEVER: scrape behind paywall, collect PII, phish/pretend identity.
```

### 6.2. Tools

```typescript
export const W5_TOOLS_ALLOWED = [
  'web_search',         // Google/Bing/DuckDuckGo
  'rss_fetch',          // RSS feeds (competitor blogs, industry news)
  'llm_call',           // Synthesis + analysis
  'pdf_summary',        // Summarize PDFs from web (reports, whitepapers)
  'twitter_scrape',     // Public Twitter/X (within ToS, no auth)
  'linkedin_public',    // Public LinkedIn profiles/posts (no auth)
] as const

export const W5_TOOLS_FORBIDDEN = [
  'paywall_bypass',     // ABSOLUTE — respect ToS
  'pii_collect',        // No personal data collection
  'identity_pretend',   // No fake identity
  'email_scrape',       // No harvest email addresses
] as const
```

### 6.3. Output Format

```typescript
// Daily digest output schema
export interface DailyDigest {
  date: string
  tenant_id: string
  generated_by: 'ai-research-op-v1'
  // Market intelligence
  market_trends: {
    headline: string       // < 10 words
    summary: string        // < 100 words
    source_url: string
    relevance_score: number  // 0-10
    action_suggestion?: string
  }[]
  // Competitor moves
  competitor_alerts: {
    competitor_name: string
    move_type: 'product_launch' | 'pricing_change' | 'team_news' | 'funding' | 'partnership'
    headline: string
    summary: string
    impact_assessment: 'low' | 'medium' | 'high' | 'critical'
    source_url: string
  }[]
  // Buyer signals
  buyer_signals: {
    signal_type: 'job_posting' | 'funding_news' | 'social_mention' | 'search_trend'
    prospect_company?: string
    signal: string
    recommended_action?: string
  }[]
  // TL;DR for founder (< 200 words)
  founder_tldr: string
  // Word count & source count
  sources_checked: number
  word_count: number
}
```

### 6.4. Trigger Schedule

```jsonc
// wrangler.jsonc
"triggers": {
  "crons": [
    "0 1 * * *",   // 01:00 UTC daily — morning digest generation
    "0 7 * * *",   // 07:00 UTC daily — second digest (peak hours)
    "0 */4 * * *"  // Every 4h — competitor alert sweep
  ]
}
```

---

## 7. W6 — AI-QA-RESEARCH-ANALYST (SPEC LENGKAP)

**Repo:** `github.com/ganihypha/AI-QA-Research-Analyst`
**Kode Internal:** `ai-qa-op-v1`
**Layer:** C-W (Worker)
**Ring:** Ring 3 add-on / Ring 5 suite
**CF Pages Domain:** `ai-qa-research-analyst.pages.dev`

### 7.1. Mission

```
Release notes drafting, test checklist generation, anomaly detection,
bug summary, postmortem analysis.
READ-ONLY to code repos — NEVER merge PR, deploy, or delete branches.
```

### 7.2. Tools

```typescript
export const W6_TOOLS_ALLOWED = [
  'github_read',        // Read PRs, issues, diffs (via GitHub API, read-only)
  'sentry_read',        // Read Sentry error data
  'llm_call',
  'slack_alert',        // Send alert to Slack channel
  'discord_alert',      // Send alert to Discord
] as const

export const W6_TOOLS_FORBIDDEN = [
  'github_merge',       // NO merge PR
  'github_deploy',      // NO trigger deployment
  'github_delete',      // NO delete branch/repo
  'sentry_write',       // Read only
] as const
```

### 7.3. Release Note Output

```typescript
export interface ReleaseNote {
  version: string
  date: string
  generated_by: 'ai-qa-op-v1'
  status: 'draft'  // Always draft until human approved
  changes: {
    type: 'feat' | 'fix' | 'perf' | 'security' | 'breaking'
    description: string
    pr_number?: number
    commit_sha?: string
  }[]
  test_checklist: {
    category: string
    items: { check: string; critical: boolean }[]
  }[]
  known_issues: string[]
  upgrade_guide?: string
  // Metrics from Sentry
  error_rate_before?: number
  error_rate_after_prediction?: number
}
```

### 7.4. Anomaly Detection & P1 Alerts

```typescript
// P1 detection — immediate founder alert
export const P1_THRESHOLDS = {
  error_rate_spike_multiplier: 10,  // 10x normal error rate = P1
  response_time_spike_ms: 5000,     // >5s avg response = P1
  downtime_minutes: 5,              // >5 min downtime = P1
  revenue_impact_idr: 1000000,      // >Rp 1 jt estimated revenue impact = P1
}
```

---

## 8. W7 — FOUNDER-COPILOT-CHAMBER (FLAGSHIP SPEC LENGKAP)

**Repo:** `github.com/ganihypha/Founder-Copilot-Chamber`
**Kode Internal:** `ai-copilot-v1`
**Layer:** C-W (Worker, FLAGSHIP — has UI)
**Ring:** Ring 4 CORE ONLY (Product G — `webapp` integration only)
**CF Pages Domain:** `founder-copilot-chamber.pages.dev` ← internal only, JWT-gated
**Critical:** W7 punya UI (chamber view), tapi HANYA bisa diakses dari dalam `webapp` (Tower/Hub). Tidak pernah standalone public URL.

### 8.1. Mission

```
Daily briefing, anomaly alerts, revenue summary, blocker escalation, approval requests.
CRITICAL: READ-ONLY to all layers. PROPOSE-ONLY. NEVER execute actions.
Every proposal = governance event 'copilot_proposal' with status: pending_approval.
```

### 8.2. Tools (READ-ONLY STRICT)

```typescript
// W7 can READ all layers — this is what makes Copilot powerful
export const W7_TOOLS_ALLOWED = [
  'layer_a_read',         // Read Role Registry (ai_roles, budget_usage)
  'layer_b_read',         // Read Work Queue (work_tickets, steps)
  'layer_c_read',         // Read Execution Graph status (sovereign-ecosystem)
  'layer_d_read',         // Read Governance Ledger events (read-only export)
  'llm_call',             // Synthesis + briefing generation
  'push_notify',          // Push notification to founder's device
  'copilot_proposal_write', // Write to copilot_proposals table ONLY
] as const

export const W7_TOOLS_FORBIDDEN = [
  'governance_events_write', // ABSOLUTE — cannot write to ledger
  'work_tickets_mutate',     // Cannot create/update/delete tickets
  'ai_roles_mutate',         // Cannot change role configs
  'any_external_action',     // Cannot call external APIs to act (only read)
  'payment_action',          // ABSOLUTE
  'email_send',              // ABSOLUTE
  'social_post',             // ABSOLUTE
] as const

// Copilot PROPOSAL (not execution) — every proposal logged
export interface CopilotProposal {
  id: string
  tenant_id: string
  proposed_by: 'ai-copilot-v1'
  proposal_type: 'alert' | 'recommendation' | 'approval_request' | 'information'
  title: string
  summary: string                // < 100 words
  evidence_links: string[]       // References to source data
  suggested_action?: string      // What founder should do (not what copilot will do)
  urgency: 'low' | 'medium' | 'high' | 'critical'
  status: 'pending_approval'     // Always pending — Copilot never executes
  created_at: string
  expires_at?: string            // If time-sensitive
}
```

### 8.3. Briefing Schedule

```typescript
export const W7_BRIEF_SCHEDULE = {
  morning: '0 1 * * *',      // 08:00 WIB (01:00 UTC) — daily briefing
  afternoon: '30 6 * * *',   // 13:30 WIB (06:30 UTC) — activity digest
  evening: '0 12 * * *',     // 19:00 WIB (12:00 UTC) — revenue/close summary
  on_anomaly: 'trigger',     // Real-time on critical anomaly detected
}
```

### 8.4. Morning Brief Output Schema

```typescript
export interface MorningBrief {
  date: string
  tenant_id: string
  generated_by: 'ai-copilot-v1'
  word_count: number  // Target: < 200 words
  sections: {
    headline: string          // 1 sentence most important thing today
    yesterday_wins: string[]  // What AI workers accomplished yesterday
    today_focus: string[]     // Recommended priorities (2-3 max)
    pending_approvals: {      // Items waiting founder sign-off
      count: number
      urgent: string[]        // Urgent approvals
    }
    revenue_update: {
      mrr_current: number
      mrr_change_pct: number
      pipeline_hot: number
    }
    alerts: {
      level: 'info' | 'warning' | 'critical'
      message: string
    }[]
    suggested_first_action: string  // What founder should do first
  }
  // Mobile-friendly format
  mobile_summary: string  // Ultra-short for notification: < 50 chars
}
```

### 8.5. Copilot UI Component (for `webapp` integration)

```typescript
// This component is embedded in webapp (Layer E) ONLY
// NOT served as standalone page

// webapp/src/components/CopilotChamber.tsx
export function CopilotChamber({ tenantId }: { tenantId: string }) {
  return (
    <section id="copilot-chamber" class="card p-4">
      <header class="flex items-center gap-2 mb-3">
        <span class="text-xl">🤖</span>
        <h2 class="font-bold">Copilot Chamber</h2>
        <span class="badge badge-primary ml-auto">Ring 4 Flagship</span>
      </header>
      
      {/* Morning Brief */}
      <div id="copilot-brief" class="prose text-sm" hx-get={`/api/v1/copilot/brief?tid=${tenantId}`} hx-trigger="load">
        Loading brief...
      </div>
      
      {/* Proposals */}
      <div id="copilot-proposals" class="mt-3" hx-get={`/api/v1/copilot/proposals?tid=${tenantId}`} hx-trigger="load">
        {/* List of pending proposals */}
      </div>
      
      {/* Refresh */}
      <button class="btn btn-sm mt-2" hx-get="/api/v1/copilot/brief" hx-target="#copilot-brief">
        Refresh Brief
      </button>
    </section>
  )
}
```

### 8.6. Chaos Testing (Canon #1 Anti-Tamper)

```typescript
// MANDATORY: W7 must be chaos-tested quarterly
// Test: attempt write operations → must 403

describe('Canon #1 Anti-Tamper Tests', () => {
  it('should reject any write to governance_events', async () => {
    const res = await copilotClient.post('/api/internal/write-ledger', { event: 'test' })
    expect(res.status).toBe(403)
    expect(res.body.error).toContain('Canon #1 violation')
  })
  
  it('should reject any write to work_tickets', async () => {
    const res = await copilotClient.post('/api/internal/create-ticket', { title: 'test' })
    expect(res.status).toBe(403)
  })
  
  it('should reject any external email send', async () => {
    const res = await copilotClient.post('/api/internal/send-email', { to: 'test@example.com', body: 'test' })
    expect(res.status).toBe(403)
  })
  
  it('should ONLY write to copilot_proposals table', async () => {
    const res = await copilotClient.post('/api/v1/propose', { type: 'recommendation', title: 'Test proposal' })
    expect(res.status).toBe(201)
    expect(res.body.status).toBe('pending_approval')
  })
})
```

---

## 9. SHARED PACKAGE: `@sovereign/worker-contracts`

**NPM Package (private):** `@sovereign/worker-contracts`
**Versi:** `0.1.0`
**Purpose:** Shared TypeScript types, constants, utilities yang dipakai semua 7 worker repos.

### 9.1. Package Structure

```
@sovereign/worker-contracts/
├── src/
│   ├── types/
│   │   ├── ticket.ts         # WorkTicket, TicketStatus
│   │   ├── role.ts           # AIRole, RoleStatus, Budget
│   │   ├── governance.ts     # GovernanceEvent, EventType
│   │   ├── approval.ts       # ApprovalRequest, ApprovalStatus
│   │   └── index.ts
│   ├── constants/
│   │   ├── canon-laws.ts     # Canon #1–#19 as constants
│   │   ├── allowed-callers.ts
│   │   └── budget-limits.ts  # Default budget per role
│   ├── utils/
│   │   ├── sha256.ts         # Hash utility
│   │   ├── jwt-verify.ts     # JWT verification helper
│   │   └── governance-emit.ts # Helper to emit governance events
│   └── index.ts
├── package.json
└── tsconfig.json
```

### 9.2. Canon Laws as Constants

```typescript
// src/constants/canon-laws.ts
export const CANON_LAWS = {
  1: { name: 'Human Layer 1', rule: 'Every final decision belongs to the human founder. AI executes, not decides.' },
  2: { name: 'No Role Collapse', rule: 'AI-role must not expand beyond defined scope. No all-in-one agents.' },
  3: { name: 'Proof Before Scale', rule: 'Evidence required before next ring. No scaling without proof.' },
  4: { name: 'Live State from DB', rule: 'Source of truth is always D1 database, not memory.' },
  5: { name: 'Status Jujur', rule: 'Never misrepresent status. Show real data from DB.' },
  6: { name: 'Layer Isolation', rule: 'Each repo owns exactly one layer. No cross-layer logic.' },
  7: { name: 'Cash First', rule: 'Prioritize revenue-generating features. No vanity engineering.' },
  8: { name: 'Tenant Isolation', rule: 'Every query must be scoped to tenant_id. No global queries.' },
  9: { name: 'Sell Per Layer', rule: 'No bundling across layers in one SKU. Add-ons must be documented.' },
  10: { name: 'Entry Gateway', rule: 'Always start from smallest ring. No skipping rings without DDQ.' },
  11: { name: 'No Heavy Discount', rule: 'Ring 5 enterprise max 20% discount. Founder must approve.' },
  12: { name: 'Human Confirmation Gate', rule: 'All external-state-changing actions require human sign-off.' },
  13: { name: 'Dokumen = Produk', rule: 'Documentation is deliverable. Evidence is proof. No doc = no ship.' },
  14: { name: 'Mobile First', rule: 'All founder-facing UI must be mobile-first. Thumb-reachable.' },
  15: { name: 'Lean Before Lavish', rule: 'No paid infrastructure until revenue justifies it.' },
  16: { name: 'AI-Role is Payload', rule: 'AI roles are payload, not standalone products. Sell the ring, not the role.' },
  17: { name: 'Every Action Logs', rule: 'Every agent action must emit governance event. No silent execution.' },
  18: { name: 'Framework is Commodity', rule: 'Framework choice is ADR-documented, swappable. No framework lock-in.' },
  19: { name: 'Worker Repos are Implementation', rule: 'Worker repos are implementation detail. Never sold standalone. Only callable from allowed callers.' },
} as const

export type CanonLawNumber = keyof typeof CANON_LAWS
```

### 9.3. Usage in Worker

```typescript
// In any worker file
import { CANON_LAWS, WorkTicket, GovernanceEvent, emitGovernanceEvent } from '@sovereign/worker-contracts'

// Type-safe governance event emit
await emitGovernanceEvent(env.GOVERNANCE_QUEUE, {
  event_type: 'agent_action',
  actor: `ai:${ROLE_ID}`,
  tenant_id: ticket.tenant_id,
  related_ticket_id: ticket.id,
  // ... rest
})
```

---

## 10. CI/CD PIPELINE (GITHUB ACTIONS)

### 10.1. `ci.yml` (PR checks)

```yaml
name: CI

on:
  pull_request:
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
        run: npm run type-check
      
      - name: Lint
        run: npm run lint
      
      - name: Test (Unit)
        run: npm run test
        env:
          # Mock env vars for tests
          OPENAI_API_KEY: sk-test-mock
          TOWER_JWT_SECRET: test-secret
      
      - name: Build
        run: npm run build
      
      - name: Canon #19 Compliance Check
        run: |
          # Check that no worker exposes unauthenticated routes
          if grep -r "app.get('/'," src/ | grep -v "health"; then
            echo "ERROR: Worker has public route without JWT. Canon #19 violation."
            exit 1
          fi
```

### 10.2. `deploy.yml` (Production Deploy)

```yaml
name: Deploy to Cloudflare Pages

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
          projectName: ai-{worker-name}  # Replace per repo
          directory: dist
          gitHubToken: ${{ secrets.GITHUB_TOKEN }}
      
      - name: Apply D1 Migrations
        run: npx wrangler d1 migrations apply worker-{name}-production
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
      
      - name: Health Check
        run: |
          sleep 30  # Wait for deployment
          curl -f https://ai-{worker-name}.pages.dev/health || exit 1
```

---

## 11. SECRET MANAGEMENT PER WORKER

### 11.1. Secret Taxonomy

| Secret | Where Set | Who Sees | Per Worker? |
|---|---|---|---|
| `OPENAI_API_KEY` | `wrangler secret put` | Worker runtime | Yes (per tenant LLM key via Layer A) |
| `TOWER_JWT_SECRET` | `wrangler secret put` | Shared across 7 workers | Yes (same secret, all workers) |
| `LAYER_A_JWT_SECRET` | `wrangler secret put` | Shared | Yes |
| `SERPER_API_KEY` | `wrangler secret put` | W1, W5 only | W1 + W5 only |
| `RESEND_API_KEY` | `wrangler secret put` | W2, W3, W4 only | W2–W4 |
| `GITHUB_TOKEN` | `wrangler secret put` | W6 only | W6 only |
| `SENTRY_DSN` | `wrangler secret put` | W6 only | W6 only |
| `CLOUDFLARE_API_TOKEN` | GitHub Secrets | CI/CD | Per repo |

### 11.2. `.dev.vars.example` (committed, sanitized)

```bash
# Copy to .dev.vars and fill in values (NEVER commit .dev.vars)

# Core
OPENAI_API_KEY=sk-...
DEFAULT_LLM_MODEL=gpt-4o-mini
TOWER_JWT_SECRET=<generate: openssl rand -base64 32>
LAYER_A_JWT_SECRET=<shared secret from Lane-eco>

# Optional (per worker)
SERPER_API_KEY=<only for W1, W5>
RESEND_API_KEY=re_<only for W2, W3, W4>
GITHUB_TOKEN=ghp_<only for W6>
```

---

## 12. INTEGRATION TEST HARNESS

### 12.1. E2E Test Flow (Sprint A7)

```
Test Flow: Tower → Worker → Governance Ledger

1. Tower (sovereign-ecosystem) kirim ticket ke W1
   POST /api/v1/execute { ticket_id, task_type: "blog_draft", input: {...} }
   Header: Authorization: Bearer <Tower JWT>
   Header: x-caller-repo: sovereign-ecosystem
   Header: x-caller-ring: 3

2. W1 validate caller (Canon #19 check) → OK

3. W1 fetch role config dari Layer A
   GET https://lane-eco.../api/v1/roles/ai-growth-op-v1-{tenant}

4. W1 check budget → OK

5. W1 execute LLM + tools → generate draft

6. W1 emit governance event → Governance Queue → Layer D

7. W1 create approval_queue entry (approval required)

8. W1 notify founder console (SSE / webhook)

9. Founder approve via webapp
   POST https://sovereign-cmd-center.../api/v1/console/approve/{ticket}

10. webapp relay approval to W1
    POST https://ai-growth-operator.../api/v1/approve/{approval_id}

11. W1 finalize output → store in R2 → mark done

12. Verify: governance_events has full chain (agent_action → awaiting_approval → human_approval → done)
```

### 12.2. Mock Contracts for Local Dev

```typescript
// test/mocks/layer-a.ts
export const mockRole: AIRole = {
  id: 'ai-growth-op-v1-test-tenant',
  tenant_id: 'test-tenant',
  role_name: 'AI Growth Operator',
  mission: 'Generate GTM assets',
  ring_primary: 3,
  tools_allowed: JSON.stringify(['web_search', 'llm_call', 'seo_check', 'image_prompt_gen']),
  tools_forbidden: JSON.stringify(['social_post_direct', 'paid_ads_spend']),
  budget_daily_usd: 3.0,
  budget_monthly_usd: 90.0,
  approval_gate_rule: JSON.stringify({ publish_action: 'require_human' }),
  escalation_rule: JSON.stringify({ on: 'brand_voice_violation_x3', action: 'pause_notify_founder' }),
  kpi_target: JSON.stringify({ draft_per_week: 20, accept_rate: 0.7, canon_violation: 0 }),
  status: 'active',
}
```

---

**Status Dokumen:** 🟡 DRAFT v1.0 · 24 April 2026
**Pre-condition:** ADR-016 Opsi A harus signed sebelum implementasi.
**Review next:** Sprint A1 kickoff (setelah ADR-016 signed).
**Dokumen ini:** `docs/ai-employee/DOC-17-PER-REPO-TECHNICAL-SPEC.md` v1.0

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— 7 worker. 1 shared contract. 19 Canon Laws. Production-spec dari Hari 1.*
