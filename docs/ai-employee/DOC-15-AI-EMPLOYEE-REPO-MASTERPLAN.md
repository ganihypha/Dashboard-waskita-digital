# 🤖 DOC 15 — AI EMPLOYEE REPO MASTERPLAN · 7 WORKER × 5-LAYER × 3D ARCHITECTURE

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama / Founder:** Haidar Faras Maulia
**Versi Dokumen:** 1.0 · 24 April 2026
**Dokumen induk:** DOC 11 §3, §4 · DOC 12 §3–7 · ADR-016
**Precondition:** ADR-016 **OPSI A signed** (jika belum, dokumen ini adalah pre-approval draft)
**Audiens:** Founder, AI Developer Genspark, Product Engineer (future hire)

> *Masterplan lengkap untuk 7 repo AI Employee sebagai Layer C-W (Workers) — eksekutor fisik dari 7 AI-Role yang didefinisikan di DOC 11 §3.*

---

## 📑 DAFTAR ISI

1. Preamble — Kenapa DOC 15 Ada
2. Overview 7 Worker Repos (Identity Card)
3. Arsitektur Topologi (15-Repo, 7-Worker Integration)
4. Shared Contract Package (`@sovereign/worker-contracts`)
5. Per-Worker Repository Design (Spec 7 × 4 halaman)
6. Canon Law #19 — Worker Repos are Implementation
7. Communication Protocol (HTTP + JWT + Ledger)
8. Deployment Topology (Cloudflare Workers vs Pages)
9. Dependency Matrix (who calls whom)
10. Build Order (Sprint Sequence)
11. Testing Strategy Cross-Worker
12. Observability per Worker
13. Security Model (JWT, Budget, Approval)
14. Migration Plan (Fase 2 → Fase 3 → Fase 4)
15. Open Questions → Founder Review
16. Appendix: Worker Template Structure

---

## 1. PREAMBLE — KENAPA DOC 15 ADA

DOC 11 (§3) memberi JD 7 AI-Role. DOC 12 (§3–7) memberi spec teknis 5-Layer. **Tapi tidak ada dokumen yang menjawab:**

1. Kode 7 AI-role ini **tinggal di mana fisiknya**?
2. Bagaimana 7 worker ini **dipanggil dari Lane-eco / webapp / SOP**?
3. Apa **contract API** masing-masing worker?
4. Bagaimana **framework per worker** (LangGraph vs direct call vs smolagents)?
5. Bagaimana **canon compliance** (#16, #17, #18) dijaga di level worker?

DOC 15 adalah **implementation-grade masterplan** untuk 7 repo AI Employee yang founder sudah buat. Bukan konsep, tapi blueprint siap kode.

---

## 2. OVERVIEW 7 WORKER REPOS (IDENTITY CARD)

### 2.1. Worker Registry Table

| # | Repo (GitHub) | Role ID | Layer Primary | Framework | Deploy Mode | Caller (Ring) | SKU Price |
|---|---|---|---|---|---|---|---|
| W1 | `AI-Growth-Operator` | `ai-growth-op-v1` | L2.5-W (sub-L3) | Hono + direct LLM (F2) → LangGraph (F3) | CF Workers (no UI) | Lane-eco (R3), webapp (R4), SOP (R5) | +Rp 2 jt/mo |
| W2 | `AI-SDR-Operator` | `ai-sdr-op-v1` | L2.5-W | Hono + direct LLM | CF Workers | Lane-eco (R3), webapp (R4), SOP (R5) | +Rp 2,5 jt/mo |
| W3 | `AI-Support-Docs-Operator`⚠️ | `ai-support-op-v1` | L2.5-W | Hono + direct LLM | CF Workers | Lane-eco (R3), webapp (R4), SOP (R5) | +Rp 1,5 jt/mo |
| W4 | `AI-Finance-Ops-Assistant` | `ai-finance-op-v1` | L2.5-W | Hono + direct LLM | CF Workers | Lane-eco (R3), SOP (R5) | +Rp 2 jt/mo |
| W5 | `AI-Research-Market-Intel` | `ai-research-op-v1` | L2.5-W | Hono + smolagents (F3) | CF Workers | **webapp (R4 CORE)**, Tower, SOP (R5) | +Rp 3 jt/mo · core Produk I |
| W6 | `AI-QA-Research-Analyst` | `ai-qa-op-v1` | L2.5-W | Hono + direct LLM | CF Workers | Lane-eco (R3), SOP (R5) | +Rp 2 jt/mo |
| W7 | `Founder-Copilot-Chamber` | `ai-copilot-v1` | L3-W (shell L3) | Hono + JSX UI + LangGraph | **CF Pages** (has UI) | **webapp only (R4 CORE)** | Include T4 (NO standalone) |

⚠️ **Note:** Repo `AI-Support-Docs-Opetator` di GitHub punya typo ("Opetator"). Perlu keputusan founder: rename ke `AI-Support-Docs-Operator` (breaking URL) atau biarkan dan dokumen intern pakai nama benar. Rekomendasi AI: **rename** via `git remote` + GitHub setting sebelum commit pertama.

### 2.2. Quick Legend

- **L2.5-W:** Sub-layer Worker — di bawah Layer C orchestration, di atas Layer A/B data store. Bukan layer produk baru, murni implementation sub-layer.
- **L3-W (Copilot):** Karena Copilot punya UI (dashboard internal untuk founder), dia di-host sebagai CF Pages, tapi fungsinya masih "worker" (propose-only).
- **F2 / F3:** Fase adopsi framework. F2 = Hono + direct LLM call, F3 = tambah LangGraph / smolagents.

### 2.3. Status Sekarang (24 Apr 2026)

Semua 7 repo: **🔴 Empty (belum ada initial commit).**

Setelah ADR-016 signed + DOC 15 approved → jalankan **Sprint A1** (lihat §10).

---

## 3. ARSITEKTUR TOPOLOGI (15-REPO, 7-WORKER INTEGRATION)

### 3.1. Extended Topology Diagram

```
                            ┌─────────────────────────────────────┐
                            │     FOUNDER / HUMAN (Layer 1)       │
                            └────────────────┬────────────────────┘
                                             │
                                             ▼
    ┌────────────────────────────────────────────────────────────────┐
    │  LAYER E — FOUNDER CONSOLE · webapp (Hub + L3 shell)            │
    │  sovereign-cmd-center.pages.dev                                  │
    │  Calls: W7 Copilot (exclusive), W5 Research (via I)              │
    └────┬───────────────────────────────────────────────────────────┘
         │
         ▼
    ┌────────────────────────────────────────────────────────────────┐
    │  LAYER B — WORK QUEUE · Lane-eco + webapp                       │
    │  Table: work_tickets                                             │
    └────┬───────────────────────────────────────────────────────────┘
         │ pull ticket
         ▼
    ┌────────────────────────────────────────────────────────────────┐
    │  LAYER C — EXECUTION GRAPH · Sovereign-ecosystem (Tower)         │
    │  sovereign-orchestrator.pages.dev                                │
    │  ROLE: Router/Orchestrator — NOT executor                        │
    │                                                                   │
    │  dispatch(ticket, role_id) → HTTP call ke worker X              │
    └────┬───────────────────────────────────────────────────────────┘
         │
         ▼ HTTP JWT signed
    ┌────────────────────────────────────────────────────────────────┐
    │  LAYER C-W — WORKERS (NEW SUB-LAYER)                            │
    │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
    │  │ W1 Growth    │  │ W2 SDR       │  │ W3 Support   │           │
    │  │ ai-growth-op │  │ ai-sdr-op-   │  │ ai-support-  │           │
    │  │   workers.   │  │   workers.   │  │   workers.   │           │
    │  │   dev        │  │   dev        │  │   dev        │           │
    │  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘           │
    │         │                 │                 │                    │
    │  ┌──────▼───────┐  ┌──────▼───────┐  ┌──────▼───────┐           │
    │  │ W4 Finance   │  │ W5 Research  │  │ W6 QA        │           │
    │  │ ai-finance-  │  │ ai-research- │  │ ai-qa-op-    │           │
    │  │   workers.   │  │   workers.   │  │   workers.   │           │
    │  │   dev        │  │   dev        │  │   dev        │           │
    │  └──────────────┘  └──────────────┘  └──────────────┘           │
    │                                                                   │
    │  ┌─────────────────────────────────────┐                         │
    │  │ W7 Founder Copilot Chamber          │                         │
    │  │ founder-copilot-chamber.pages.dev   │ (has UI, CF Pages)      │
    │  │ READ-ONLY access ke A, B, C, D      │                         │
    │  └─────────────────────────────────────┘                         │
    └──────────┬──────────────────────────────────────────────────────┘
               │ every action → ledger write (Canon #17)
               ▼
    ┌────────────────────────────────────────────────────────────────┐
    │  LAYER D — GOVERNANCE LEDGER · Sovereign-os-platform            │
    │  sovereign-os-platform.pages.dev                                 │
    │  governance_events (WORM, append-only)                           │
    └────────────────────────────────────────────────────────────────┘
                      │ read-only export
                      ▼
               ┌──────────────────┐
               │ Compliance /     │
               │ DDQ / SOC2 audit │
               └──────────────────┘

  ═══════════════════════════════════════════════════════════════════
  Cloudflare Edge (Workers · Pages · D1 · KV · R2 · Durable Objects · Queues)
  ═══════════════════════════════════════════════════════════════════
```

### 3.2. 15-Repo Inventory (Extended from DOC 03 §3.2)

| # | Repo | Role | Layer | Ring | Status |
|---|---|---|---|---|---|
| **Existing (5)** | | | | | |
| 1 | `webapp` | Hub + Founder Console | Hub / L3 | 4,6,7 | ✅ LIVE v6 |
| 2 | `Sovereign-os-platform` | Governance Ledger + Platform | L1 | 5 | ✅ LIVE v2.2 |
| 3 | `Lane-eco-budget-control-system` | Lane + Work Queue + Role Registry | L2 | 3 | ✅ LIVE v1.6 |
| 4 | `Sovereign-ecosystem` (Tower) | Execution Graph / Orchestrator | L3 | 4 | 🟠 v0.0.1 |
| 5 | `pre-barber-and-coffee` | Vertical PoC | L4 | 1,2 | ✅ LIVE v1.0 |
| **Planned (3)** | | | | | |
| 6 | `sovereign-vertical-wl-builder` | WL Forge | L4 | 2,6 | 🔲 F2 |
| 7 | `sovereign-marketplace` | Marketplace | Hub | 6 | 🔲 F5 |
| 8 | `sovereign-advisory-crm` | Advisory CRM | Hub | 7 | 🔲 F3 |
| **Workers (7 — NEW)** | | | | | |
| 9 | `AI-Growth-Operator` | Worker W1 | L2.5-W | payload R3/4/5 | 🔴 Empty |
| 10 | `AI-SDR-Operator` | Worker W2 | L2.5-W | payload R3/4/5 | 🔴 Empty |
| 11 | `AI-Support-Docs-Operator` | Worker W3 | L2.5-W | payload R3/4/5 | 🔴 Empty |
| 12 | `AI-Finance-Ops-Assistant` | Worker W4 | L2.5-W | payload R3/5 | 🔴 Empty |
| 13 | `AI-Research-Market-Intel` | Worker W5 | L2.5-W | core R4, payload R5 | 🔴 Empty |
| 14 | `AI-QA-Research-Analyst` | Worker W6 | L2.5-W | payload R3/5 | 🔴 Empty |
| 15 | `Founder-Copilot-Chamber` | Worker W7 | L3-W | core R4 | 🔴 Empty |
| **Meta (1)** | | | | | |
| 16 | `sovereign-workforce-os-docs` | Documentation | Meta | — | 🔲 private |

**Total: 16 repositori** (15 produk + 1 meta).

---

## 4. SHARED CONTRACT PACKAGE — `@sovereign/worker-contracts`

### 4.1. Tujuan

Semua 7 worker berbagi **TypeScript types** dan **HTTP contract** untuk:
- Request payload (`WorkerRequest`)
- Response payload (`WorkerResponse`)
- Governance event emission (`GovernanceEvent`)
- JWT claims (`WorkerJWT`)
- Error handling (`WorkerError`)

### 4.2. Package Layout

```
sovereign-workforce-os-docs/
└── packages/
    └── worker-contracts/          ← NEW
        ├── package.json           ← "@sovereign/worker-contracts" v0.1.0
        ├── README.md
        ├── tsconfig.json
        ├── src/
        │   ├── index.ts           ← exports
        │   ├── request.ts         ← WorkerRequest interface
        │   ├── response.ts        ← WorkerResponse
        │   ├── ledger.ts          ← GovernanceEvent payload
        │   ├── auth.ts            ← WorkerJWT claims
        │   └── errors.ts          ← WorkerError enum
        └── dist/                  ← gitignored, published via npm registry
```

### 4.3. Core Contract (TypeScript)

```typescript
// packages/worker-contracts/src/request.ts
export interface WorkerRequest {
  /** Unique request ID for idempotency */
  request_id: string;
  /** Tenant ID (Canon #8) */
  tenant_id: string;
  /** Work ticket ID from Layer B */
  ticket_id: string;
  /** Role ID from Layer A (e.g., 'ai-growth-op-v1-tenant-abc') */
  role_id: string;
  /** Action type: 'execute' | 'dry_run' | 'status' */
  action: 'execute' | 'dry_run' | 'status';
  /** Payload specific to worker */
  payload: Record<string, unknown>;
  /** JWT from caller (Lane-eco / webapp / SOP) */
  caller_jwt: string;
  /** Optional approval signature (if action needs human gate) */
  approval_signature?: string;
  /** Budget context (pre-check done by caller) */
  budget_context: {
    daily_remaining_usd: number;
    monthly_remaining_usd: number;
  };
}

// packages/worker-contracts/src/response.ts
export interface WorkerResponse {
  request_id: string;
  status: 'done' | 'awaiting_approval' | 'failed' | 'paused_budget';
  result?: {
    output: string;           // main output (markdown/JSON/text)
    output_hash: string;      // SHA256 for ledger
    evidence_url?: string;    // R2 URL where raw output stored
    cost_usd: number;         // LLM + tool cost incurred
    tokens_in: number;
    tokens_out: number;
    tool_calls: Array<{
      tool: string;
      cost_usd: number;
      output_summary: string;
    }>;
  };
  error?: {
    code: string;
    message: string;
    retryable: boolean;
  };
  /** Ledger event IDs emitted during execution */
  ledger_event_ids: string[];
}

// packages/worker-contracts/src/ledger.ts
export interface GovernanceEventPayload {
  event_id: string;
  tenant_id: string;
  event_type: 'agent_action' | 'budget_violation' | 'escalation';
  actor: string;                // 'ai:ai-growth-op-v1-tenant-abc'
  tool_used?: string;
  cost_usd: number;
  input_hash?: string;
  output_hash?: string;
  evidence_url?: string;
  related_ticket_id?: string;
  payload_summary: Record<string, unknown>;
  created_at: string;
}

// packages/worker-contracts/src/auth.ts
export interface WorkerJWT {
  iss: string;                  // 'lane-eco' | 'webapp' | 'sop'
  aud: string;                  // 'ai-growth-op' | 'ai-sdr-op' | ...
  sub: string;                  // caller user_id
  tenant_id: string;
  ticket_id: string;
  role_id: string;
  iat: number;
  exp: number;                  // short TTL (5 min recommended)
  scope: string[];              // ['worker:execute']
}
```

### 4.4. Versioning

- **v0.1.0** (F2): draft contract, breaking changes allowed during alpha.
- **v1.0.0** (F3): frozen untuk 6 bulan. Breaking change butuh ADR.
- Semver strict: minor = additive, major = breaking.

---

## 5. PER-WORKER REPOSITORY DESIGN

*(Ringkasan — detail lengkap di `docs/ai-employee/design/design-<worker>.md`)*

### 5.1. W1 — AI Growth Operator

**Mission:** Generate 24/7 GTM assets (content draft, repurposing, SEO, email nurture).

**Endpoint:**
```
POST https://ai-growth-operator.<cloudflare-zone>.workers.dev/v1/execute
Body: WorkerRequest
```

**Input payload example:**
```json
{
  "payload": {
    "task_type": "blog_draft",
    "brief": "Tulis blog 800 kata tentang governance AI untuk SMB Indonesia",
    "brand_voice": "professional, sovereign, anti-hype",
    "target_keywords": ["governance AI", "AI workforce"],
    "output_format": "markdown_with_frontmatter"
  }
}
```

**Output:**
```json
{
  "result": {
    "output": "---\ntitle: Governance AI...\n---\n# ...",
    "output_hash": "sha256:...",
    "evidence_url": "r2://evidence/tenant-abc/req-xxx-output.md",
    "cost_usd": 0.0421,
    "tokens_in": 1250,
    "tokens_out": 4800,
    "tool_calls": [
      { "tool": "web_search", "cost_usd": 0.01, "output_summary": "5 competitor posts analyzed" },
      { "tool": "seo_check", "cost_usd": 0, "output_summary": "SEO score: 78/100" }
    ]
  },
  "status": "awaiting_approval"
}
```

**Canon binding:**
- Tools allowed: `web_search`, `llm_call`, `image_prompt_gen`, `seo_check`.
- Tools forbidden: `social_post_direct`, `paid_ads_spend`, `db_write_production`.
- Approval gate: publish_action=require_human, draft_action=auto_ok → returned with `status=awaiting_approval` for publish.
- Budget: $3/day, $90/month (enforced at caller Lane-eco pre-call).

**Framework:**
- F2: Hono + OpenAI/Anthropic SDK direct call + custom tool wrappers.
- F3: Optional LangGraph state graph untuk multi-step workflow (research → draft → SEO → approval).

---

### 5.2. W2 — AI SDR Operator

**Mission:** Prospect research, outreach draft, follow-up cadence, CRM hygiene.

**Endpoint:**
```
POST https://ai-sdr-operator.<zone>.workers.dev/v1/execute
```

**Input payload example:**
```json
{
  "payload": {
    "task_type": "outreach_first_message",
    "prospect": {
      "name": "Jane Doe",
      "company": "Acme Corp",
      "title": "VP Operations",
      "linkedin_url": "https://linkedin.com/in/janedoe"
    },
    "icp_tier": "T3",
    "channel": "email",
    "tone": "consultative",
    "pitch_anchor": "AI governance for multi-brand ops"
  }
}
```

**Canon binding:**
- Tools allowed: `web_search`, `linkedin_api` (if available), `llm_call`, `crm_read_write`, `email_draft`.
- Tools forbidden: `bulk_send_over_50_per_day`, `auto_book_meeting`.
- Approval gate: first_outreach_per_icp=require_human, follow_up_in_cadence=auto_ok_max_4_touches.
- Budget: $3/day, $90/month.

---

### 5.3. W3 — AI Support & Docs Operator

**Mission:** FAQ answering, ticket triage, docs draft, onboarding checklist.

**Endpoint:**
```
POST https://ai-support-docs-operator.<zone>.workers.dev/v1/execute
```

**Input payload example:**
```json
{
  "payload": {
    "task_type": "triage_ticket",
    "inbound_ticket": {
      "channel": "email",
      "from": "customer@example.com",
      "subject": "How to export data?",
      "body": "..."
    },
    "tenant_tier": "T3",
    "kb_scope": "lane_eco_docs_v1"
  }
}
```

**Canon binding:**
- Tools allowed: `intercom_read`, `docs_read_write`, `llm_call`, `kb_search`.
- Tools forbidden: `direct_reply_without_approve_unless_confidence_95`, `refund_or_credit`.
- Approval gate: reply_tier_T3_or_higher=require_human, faq_auto_reply_tier_T1_T2=auto_if_confidence_over_95.
- Budget: $1.5/day, $45/month.

---

### 5.4. W4 — AI Finance Ops Assistant

**Mission:** Invoice prep, contract checklist, payment reminder, cashflow labeling, compliance reminder.

**Endpoint:**
```
POST https://ai-finance-ops-assistant.<zone>.workers.dev/v1/execute
```

**Input payload example:**
```json
{
  "payload": {
    "task_type": "invoice_draft",
    "client_id": "client-xyz",
    "period": "2026-04",
    "line_items": [
      { "sku": "Ring3-Lane-D", "qty": 1, "unit_idr": 4000000 },
      { "sku": "AI-Growth-Op-AddOn", "qty": 1, "unit_idr": 2000000 }
    ],
    "tax_id": "01.234.567.8-900.000",
    "payment_terms": "net_30"
  }
}
```

**Canon binding:**
- Tools allowed: `jurnal_api_read`, `xendit_read`, `email_draft`, `calendar_read`.
- Tools forbidden: `actual_payment_transfer`, `tax_filing_submission`, `contract_digital_signature` — SEMUA butuh human gate.
- Approval gate: any_action_over_500k_idr=require_human, tax/compliance=always_human_final.
- Budget: $2/day, $60/month.

---

### 5.5. W5 — AI Research & Market Intel

**Mission:** Competitor watch, market trend digest, buyer brief, insight summary.

**Endpoint:**
```
POST https://ai-research-market-intel.<zone>.workers.dev/v1/execute
```

**Input payload example:**
```json
{
  "payload": {
    "task_type": "daily_digest",
    "watch_list": ["competitor-a.com", "competitor-b.com"],
    "keywords": ["governance AI", "AI compliance Indonesia"],
    "digest_format": "200_word_email",
    "recipient_email": "founder@waskita.digital"
  }
}
```

**Canon binding:**
- Tools allowed: `web_search`, `rss_feed`, `google_alerts_proxy`, `linkedin_scrape_limited`, `llm_call`.
- Tools forbidden: `paywall_scrape`, `personal_pii`, `phishing_pretend_identity`.
- Approval gate: daily_digest_readonly=no_gate (read-only), external_publish=require_human.
- Budget: $3/day, $90/month.

**Special:** Ring 4 CORE — embedded sebagai Produk I (Revenue Intelligence Chamber) di webapp + Tower.

---

### 5.6. W6 — AI QA / Release Analyst

**Mission:** Release notes, test checklist, anomaly detection, bug summary, postmortem.

**Endpoint:**
```
POST https://ai-qa-research-analyst.<zone>.workers.dev/v1/execute
```

**Input payload example:**
```json
{
  "payload": {
    "task_type": "release_notes_draft",
    "git_diff_url": "https://api.github.com/repos/ganihypha/webapp/compare/v6.0.0...v6.1.0",
    "target_audience": "internal_devs",
    "include_sections": ["features", "fixes", "canon_changes"]
  }
}
```

**Canon binding:**
- Tools allowed: `github_api_read`, `sentry_api_read`, `llm_call`, `slack_discord_alert`.
- Tools forbidden: `merge_pr`, `deploy_production`, `create_delete_production_branch`.
- Approval gate: release_note_publish=require_human.
- Budget: $2/day, $60/month.

---

### 5.7. W7 — Founder Copilot Chamber ⭐

**Mission:** Daily briefing, anomaly alerts, revenue summary, blocker escalation, **PROPOSE-ONLY actions**.

**Special characteristics:**
- **HAS UI** (dashboard internal untuk founder review proposal)
- Deployed as **Cloudflare Pages** (not Workers)
- **NEVER EXECUTE** any action — only propose (Canon #1 + #16 + #19)
- **READ-ONLY** access to all Layers A/B/C/D (cross-layer via API signed JWT)

**Endpoints:**
```
GET  https://founder-copilot-chamber.pages.dev/dashboard      (UI, founder JWT required)
POST https://founder-copilot-chamber.pages.dev/v1/propose     (generate proposal)
GET  https://founder-copilot-chamber.pages.dev/v1/brief/morning  (daily brief)
GET  https://founder-copilot-chamber.pages.dev/v1/brief/evening  (daily summary)
```

**Input payload example (POST /v1/propose):**
```json
{
  "payload": {
    "proposal_type": "resource_allocation",
    "context": "MRR dropped 15% this week, 3 stalled tickets in Growth",
    "founder_question": "Should I pause Ring 2 outreach and focus on Ring 3 pilots?"
  }
}
```

**Output:**
```json
{
  "result": {
    "proposal": {
      "summary": "Recommend: pause Ring 2 cold outreach, redirect AI SDR capacity to Ring 3 warm leads.",
      "evidence": [
        "Ring 2 LOI conversion: 12% (below 20% target)",
        "Ring 3 pipeline has 4 warm leads at discovery stage",
        "AI SDR daily budget only 45% utilized this week"
      ],
      "expected_impact": "Potential +Rp 5-8 jt MRR by end of month if 2 Ring 3 close",
      "execution_steps": [
        "1. Update AI SDR Layer A config: pause Ring 2 prospects list",
        "2. Reassign to Ring 3 warm list",
        "3. Create 3 follow-up tickets via Layer B"
      ],
      "requires_founder_approval": true,
      "suggested_action": "approve_and_execute / reject / defer"
    }
  }
}
```

**Canon binding:**
- Tools allowed: `read_all_layers_A_B_C_D` (read-only!), `write_founder_briefs` (own table), `write_copilot_suggestions` (own table), `push_notification`.
- Tools forbidden: `write_governance_events` (no!), `write_work_tickets` (no!), `write_ai_roles` (no!), `execute_any_action_without_approval`.
- Approval gate: any_action=never_execute_always_propose_and_wait.
- Budget: $5/day, $150/month (high context window).

**Special:** Canon #9 Sell Per Layer — Copilot NEMPEL webapp Hub (Produk G). Tidak ada pricing terpisah. Jika dijual standalone = Canon #19 violation (delete license + refund).

---

## 6. CANON LAW #19 — WORKER REPOS ARE IMPLEMENTATION

### 6.1. Text Canonik

> **Canon Law #19 — Worker Repos are Implementation, Never SKU.**
>
> *Setiap worker repo yang mengimplementasikan 1 AI-role adalah sub-layer teknis di bawah Layer C Execution Graph (disebut Layer C-W). Worker repo:*
>
> 1. *Tidak pernah menjadi line-item invoice — harga dikenakan pada Ring 3/4/5 yang memanggil worker.*
> 2. *Tidak pernah di-listing di marketplace sebagai standalone product.*
> 3. *Tidak pernah punya domain publik terbuka — semua endpoint WAJIB JWT-signed dari Lane-eco / webapp / SOP.*
> 4. *Tidak pernah dijual lisensi kodesumber; worker code = proprietary implementation.*
> 5. *Setiap action worker WAJIB emit governance event ke Layer D (Canon #17 diperkuat).*
>
> *Pelanggaran: (a) audit trail re-issue, (b) founder sign-off ulang kontrak, (c) PR revert dan delete deployment.*

### 6.2. Enforcement (Technical)

| Checkpoint | Implementation |
|---|---|
| Domain public access | CNAME worker subdomain tidak pernah di-point ke brand domain |
| Endpoint auth | Middleware JWT required, reject unsigned |
| Canon #16 check in code | Setiap `worker.execute()` wajib cek `caller_jwt.iss IN ['lane-eco','webapp','sop']` |
| Invoice line-item | Template invoice enforce: SKU code harus di [DOC 05 list], not worker repo name |
| Marketplace listing | Script validator untuk `sovereign-marketplace` — reject entry dengan keyword "ai-*-operator" |

### 6.3. Sales Training Script (untuk Founder saat demo)

> **Prospek:** "Kok ada repo 'AI Growth Operator' di GitHub Anda? Bisa saya beli langsung?"
>
> **Founder:** "Itu repo internal worker kami. Anda tidak beli worker — Anda beli 'Lane Control Pack Ring 3' yang include 'AI Growth add-on Rp 2 jt/mo'. Worker adalah mesin di belakangnya. Kami tidak jual mesin, kami jual akses. Sama seperti Anda tidak beli engine Toyota; Anda beli mobil Toyota."

---

## 7. COMMUNICATION PROTOCOL

### 7.1. Caller → Worker (HTTP + JWT)

```
1. Caller (Lane-eco / webapp / SOP) pull ticket dari Layer B
2. Caller resolve role dari Layer A (get config: tools_allowed, budget, approval_gate)
3. Caller check budget di Layer A (ai_role_budget_usage)
4. Caller generate JWT short-TTL (5 min):
     { iss: 'lane-eco', aud: 'ai-growth-op', sub: <user>, tenant_id, ticket_id, role_id, exp }
5. Caller POST to worker:
     POST https://<worker>.workers.dev/v1/execute
     Authorization: Bearer <jwt>
     Body: WorkerRequest
6. Worker validate JWT, tenant_id, role_id
7. Worker execute (LLM call, tools)
8. Worker emit governance_events to Layer D (Queues — ADR-011)
9. Worker return WorkerResponse
10. Caller update Layer B ticket status
11. Caller notify Layer E (SSE / push)
```

### 7.2. Worker → Layer D (Ledger Emission)

**Fase 2 (sync HTTP):**
```typescript
// Dari worker, panggil SOP secara langsung
await fetch('https://sovereign-os-platform.pages.dev/api/v1/ledger/ingest', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${env.WORKER_LEDGER_JWT}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ event: governanceEventPayload })
});
```

**Fase 3 (async via Queue — ADR-011):**
```typescript
// Cloudflare Queue binding
await env.GOVERNANCE_QUEUE.send(governanceEventPayload);
```

### 7.3. Retry + Idempotency

- `request_id` di WorkerRequest = UUID from caller.
- Worker stateless: bila sama `request_id` masuk 2x → return cached response from KV (`worker_response:<request_id>`, TTL 1h).
- Ledger idempotency via `event_id` UUID → INSERT OR IGNORE di Layer D.

### 7.4. Error Handling

| Error Code | Meaning | Retry? |
|---|---|---|
| `WORKER_BUDGET_EXCEEDED` | Daily/monthly cap hit | NO (caller pause role) |
| `WORKER_TOOL_FORBIDDEN` | LLM tried forbidden tool | NO (fix prompt) |
| `WORKER_LLM_TIMEOUT` | Upstream LLM timeout | YES (max 2 retries) |
| `WORKER_LEDGER_FAILED` | Cannot reach Layer D | YES (queue retry) — **CRITICAL**: if permanent fail → abort action (Canon #17) |
| `WORKER_INVALID_JWT` | Bad auth | NO (fix caller) |
| `WORKER_TENANT_MISMATCH` | Canon #8 violation | NO (alert security) |

---

## 8. DEPLOYMENT TOPOLOGY

### 8.1. Cloudflare Resource Mapping

| Worker | Resource | Domain | D1 | KV | R2 | Queues |
|---|---|---|---|---|---|---|
| W1 Growth | CF Workers | `ai-growth-op.<zone>.workers.dev` | — | shared (Lane-eco KV) via API | shared (SOP R2) via API | governance-queue |
| W2 SDR | CF Workers | `ai-sdr-op.<zone>.workers.dev` | — | shared | shared | governance-queue |
| W3 Support | CF Workers | `ai-support-op.<zone>.workers.dev` | — | shared | shared | governance-queue |
| W4 Finance | CF Workers | `ai-finance-op.<zone>.workers.dev` | — | shared | shared | governance-queue |
| W5 Research | CF Workers | `ai-research-op.<zone>.workers.dev` | — | shared | shared | governance-queue |
| W6 QA | CF Workers | `ai-qa-op.<zone>.workers.dev` | — | shared | shared | governance-queue |
| W7 Copilot | **CF Pages** | `founder-copilot-chamber.pages.dev` | **OWN** (`copilot-production`) | — | shared | governance-queue |

**Note:** W1–W6 use Cloudflare **Workers** (no UI), only W7 uses **Pages** (has UI). Workers free tier 100k req/day sufficient for 7 × 1k/day = 7k/day in F2.

### 8.2. `wrangler.jsonc` Template per Worker (W1 example)

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "ai-growth-operator",
  "main": "src/index.ts",
  "compatibility_date": "2026-04-24",
  "compatibility_flags": ["nodejs_compat"],
  "workers_dev": true,
  "vars": {
    "WORKER_ROLE_ID": "ai-growth-op-v1",
    "WORKER_VERSION": "0.1.0"
  },
  "queues": {
    "producers": [
      { "queue": "governance-events", "binding": "GOVERNANCE_QUEUE" }
    ]
  },
  "observability": {
    "enabled": true
  }
}
```

### 8.3. `wrangler.jsonc` untuk W7 Copilot (Pages)

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "founder-copilot-chamber",
  "compatibility_date": "2026-04-24",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": "./dist",
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "copilot-production",
      "database_id": "<id-after-wrangler-d1-create>"
    }
  ],
  "queues": {
    "producers": [
      { "queue": "governance-events", "binding": "GOVERNANCE_QUEUE" }
    ]
  }
}
```

---

## 9. DEPENDENCY MATRIX (WHO CALLS WHOM)

### 9.1. Inbound Dependencies per Worker

| Worker | Called By (Ring) | Frequency (F2) | Frequency (F4) |
|---|---|---|---|
| W1 Growth | Lane-eco (R3), webapp (R4 via Copilot proposal) | ~20 ticket/day per tenant | ~100/day |
| W2 SDR | Lane-eco (R3), webapp (R4) | ~30 ticket/day per tenant | ~200/day |
| W3 Support | Lane-eco (R3), webapp (R4 internal) | ~50 ticket/day per tenant | ~500/day |
| W4 Finance | Lane-eco (R3), SOP (R5 audit) | ~5 ticket/day per tenant | ~50/day |
| W5 Research | webapp (R4 CORE Produk I), Tower | ~3 digest/day per tenant | ~10/day |
| W6 QA | Lane-eco (R3), SOP (R5) | ~1 release/week + 3 alerts/day | ~1 release/day |
| W7 Copilot | **webapp only (R4)** | Continuous (morning brief + alerts) | Same |

### 9.2. Outbound Dependencies per Worker

| Worker | Calls | Purpose |
|---|---|---|
| All W1–W7 | SOP `/api/v1/ledger/ingest` (F2) or `GOVERNANCE_QUEUE` (F3) | Canon #17 ledger write |
| W7 Copilot | Lane-eco `/api/v1/roles/:id` (read), `/api/v1/tickets?status=awaiting_approval` (read), SOP `/api/v1/ledger/recent` (read) | Cross-layer read for briefs |
| W1 Growth | External: Serper API, OpenAI API | Web search, LLM |
| W2 SDR | External: LinkedIn API (if avail), Serper, OpenAI/Anthropic | Prospect research |
| W3 Support | External: Intercom API, docs repo (webapp?) | Ticket ingestion |
| W4 Finance | External: Xendit API, Jurnal.id, email via Resend | Invoice, payment |
| W5 Research | External: RSS, Google Alerts proxy, Serper, LinkedIn scrape | Intel gathering |
| W6 QA | External: GitHub API, Sentry API, Slack/Discord webhook | Code monitoring |

---

## 10. BUILD ORDER (SPRINT SEQUENCE)

### 10.1. Sprint Cascade

```
Sprint A0 (pre)   : ADR-016 signed + DOC 15 approved + Canon #19 added to DOC 11 §13
Sprint A1         : Shared package @sovereign/worker-contracts + template generator
Sprint A2         : W1 AI-Growth-Operator MVP end-to-end (reference implementation)
Sprint A3         : W2 AI-SDR-Operator MVP (copy template, customize)
Sprint A4         : W7 Founder-Copilot-Chamber MVP (hardest, has UI)
Sprint A5         : W3 AI-Support-Docs-Operator + W4 AI-Finance-Ops MVP
Sprint A6         : W5 AI-Research-Market-Intel + W6 AI-QA-Research-Analyst MVP
Sprint A7         : E2E integration test across 5-Layer × 7-Worker
Sprint A8         : Production hardening: budget enforcement, SLA monitoring, ledger verification
```

### 10.2. Rationale of Order

1. **W1 first:** Most straightforward (content draft, well-understood LLM pattern). Establishes reference implementation for other workers.
2. **W2 second:** Similar to W1 but with more tools (CRM write, email draft). Validates pattern for "action-taking" worker.
3. **W7 third:** Most complex (has UI, read-all-layers access, propose-only enforcement). Tackle early so UI patterns established for future workers.
4. **W3 + W4 parallel:** Support is similar to SDR (message-based), Finance is similar to QA (structured data). Both can copy from W1/W2.
5. **W5 + W6 parallel:** Research needs smolagents / advanced tool use, QA needs GitHub integration. Both specialized but lower frequency (less volume in F2).
6. **Sprint A7 + A8:** Integration + hardening — do NOT skip (Canon #5 status jujur, Canon #17 ledger).

### 10.3. Parallelization

Setelah Sprint A1 (template ready), **boleh parallel** jika ada 2+ engineer:
- Track A: W1 → W2 → W3 (sequential SDR/Support pattern)
- Track B: W4 (Finance, independent)
- Track C: W5 + W6 (Research + QA)
- Track D: W7 (Copilot, solo focus karena complex)

Tapi untuk **solo founder (Fase 2)**: **sequential**. Sprint A2–A8 = ~8-10 minggu.

### 10.4. Gate Criteria antar Sprint

| Sprint | Exit Criteria |
|---|---|
| A0 | Founder commit signed-off ADR-016 OPSI A |
| A1 | npm package published (internal), 7 scaffold repos non-empty |
| A2 | W1 deployed to `ai-growth-op.workers.dev`, 1 successful E2E test dari Lane-eco local, ledger event visible di SOP |
| A3 | W2 same criteria as A2 |
| A4 | W7 UI accessible at `founder-copilot-chamber.pages.dev`, morning brief generated, 1 founder proposal reviewed |
| A5 | W3 + W4 deployed, unit test passing |
| A6 | W5 + W6 deployed, unit test passing |
| A7 | Full 5-Layer × 7-Worker E2E test passing: Lane-eco create ticket → dispatch to W1 → ledger write → approve from webapp → mark done |
| A8 | Canon #17 verified: `verify_ledger_chain(tenant_id)` returns true. Budget enforcement tested: W1 paused on budget exceed. SLA monitoring: ticket breach escalated. |

---

## 11. TESTING STRATEGY CROSS-WORKER

### 11.1. Per-Worker Unit Tests (Vitest, Miniflare)

```typescript
// ai-growth-operator/tests/execute.test.ts
describe('AI Growth Operator — POST /v1/execute', () => {
  it('rejects unsigned request', async () => { /* ... */ });
  it('enforces tenant_id from JWT vs request', async () => { /* ... */ });
  it('emits governance_event before and after LLM call', async () => { /* ... */ });
  it('returns awaiting_approval when publish_action requested', async () => { /* ... */ });
  it('returns paused_budget when monthly limit exceeded', async () => { /* ... */ });
  it('does not use forbidden tool social_post_direct', async () => { /* ... */ });
});
```

### 11.2. Cross-Worker Integration Tests (Sprint A7)

```typescript
// tests/integration/lane-eco-to-growth-to-ledger.test.ts
test('Lane-eco ticket → AI Growth worker → Governance ledger full flow', async () => {
  // 1. Seed tenant in Lane-eco
  await seedTenant('test-T3', 'T3');
  
  // 2. Seed role config
  await createAiRole('ai-growth-op-v1-test-T3', { /* config */ });

  // 3. Founder creates ticket via webapp API
  const ticket = await post('/webapp/api/v1/tickets', { /* ... */ });
  
  // 4. Lane-eco executor pulls ticket, dispatches to worker
  const workerResponse = await dispatchToWorker(ticket);
  expect(workerResponse.status).toBe('awaiting_approval');
  
  // 5. Verify ledger has events
  const events = await fetch('/sop/api/v1/ledger/by-ticket/' + ticket.id);
  expect(events.length).toBeGreaterThanOrEqual(2);  // start + awaiting_approval
  
  // 6. Founder approves from webapp mobile UI
  await post('/webapp/api/v1/console/approve/' + ticket.id);
  
  // 7. Verify ticket status = done
  const finalTicket = await fetch('/lane-eco/api/v1/tickets/' + ticket.id);
  expect(finalTicket.status).toBe('done');
  
  // 8. WORM verification: cannot DELETE ledger
  await expect(
    fetch('/sop/api/v1/ledger/delete/' + events[0].id, { method: 'DELETE' })
  ).rejects.toThrow(/WORM/);
});
```

### 11.3. Chaos Testing (Fase 3+)

- Worker timeout simulation (60s delay) → does caller retry properly?
- Ledger down simulation → does worker ABORT action (Canon #17)?
- JWT expiry during execution → reject?
- Budget concurrent race condition (2 tickets hit limit simultaneously) → single enforcement?

---

## 12. OBSERVABILITY PER WORKER

### 12.1. Metrics per Worker

| Metric | Tool | Alert Threshold |
|---|---|---|
| `request_total` (counter) | Cloudflare Analytics | — |
| `request_duration_ms` (histogram) | Cloudflare Analytics | p95 > 10s |
| `llm_cost_per_request_usd` | Custom dashboard | > $0.50 per request |
| `ledger_emission_fail_rate` | Sentry | > 0% (Canon #17 critical) |
| `tool_forbidden_attempts` | Sentry | > 0 (security alert) |
| `budget_violation_count` | Custom | > 0 (pause role) |
| `tenant_mismatch_attempts` | Sentry | > 0 (security alert) |

### 12.2. Logs per Worker

```typescript
// Every worker execution emits structured log
console.log(JSON.stringify({
  timestamp: new Date().toISOString(),
  worker: 'ai-growth-op-v1',
  request_id: req.request_id,
  tenant_id: req.tenant_id,
  role_id: req.role_id,
  ticket_id: req.ticket_id,
  action: req.action,
  duration_ms: duration,
  cost_usd: cost,
  status: result.status,
  ledger_events_emitted: result.ledger_event_ids.length,
  tool_calls: result.tool_calls.map(t => t.tool),
}));
```

### 12.3. Dashboards (Cloudflare + Custom)

- **Cloudflare Workers Analytics:** request volume, duration, error rate per worker.
- **Custom dashboard (webapp admin):** per-worker budget burn rate (daily + monthly), per-worker success rate, ticket throughput.
- **Sentry:** error aggregation across 7 workers.

---

## 13. SECURITY MODEL

### 13.1. JWT (Short-TTL)

- Caller signs JWT with private key (stored in Cloudflare secret per repo).
- TTL: 5 menit (prevent replay attack).
- Worker verifies with caller public key (hardcoded in worker wrangler.jsonc vars).
- Renewal: caller re-sign untuk setiap request (stateless).

### 13.2. Budget Enforcement (Multi-Layer)

1. **Pre-call by caller (Lane-eco/webapp):** cek `ai_role_budget_usage` table, reject jika budget habis.
2. **In-flight by worker:** estimate cost before LLM call, reject jika estimate > remaining budget.
3. **Post-call ledger by SOP:** append cost ke ledger; cron job daily reconcile.

### 13.3. Tenant Isolation (Canon #8)

- JWT `tenant_id` mandatory.
- Worker validates: `req.tenant_id === jwt.tenant_id` (reject if mismatch).
- Worker never sees cross-tenant data (stateless, input-only).

### 13.4. Approval Signature (Canon #12)

- Worker returns `status: awaiting_approval` + payload hash.
- Founder approves from Layer E mobile UI.
- Approval = JWT signed by founder private key, includes `output_hash`.
- Downstream action (e.g., email send) validates: `jwt.output_hash === current_output_hash` (prevent tamper).

### 13.5. Ledger Integrity (Canon #17)

- Every worker action → governance_event (before + after + approval).
- WORM trigger at SOP prevents DELETE/UPDATE critical fields.
- Hash chain: parent_event_id links for audit trail reconstruction.
- Evidence (raw prompt/output) stored in R2 with SHA256 hash.

### 13.6. Secret Management

- `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `SERPER_API_KEY` → Cloudflare Workers secrets (wrangler secret put).
- `WORKER_JWT_PUBLIC_KEY_LANE_ECO`, `WORKER_JWT_PUBLIC_KEY_WEBAPP`, `WORKER_JWT_PUBLIC_KEY_SOP` → Workers vars (non-secret, hardcoded).
- Rotation: 90 hari (Fase 3+).

---

## 14. MIGRATION PLAN (FASE 2 → FASE 4)

### 14.1. Fase 2 (Jul–Sep 2026) — MVP

- Sprint A1–A8 delivered.
- 7 worker deployed, stable.
- Framework: Hono + direct LLM call only. No LangGraph yet.
- Canon compliance verified: #9, #16, #17, #19.

### 14.2. Fase 3 (Okt 2026–Jan 2027) — LangGraph + Queue

- Migrate W1 + W2 ke LangGraph state graph (multi-step workflow).
- Introduce Cloudflare Queues (governance, execution, approval) — ADR-011.
- Add Durable Objects untuk stateful agent session (W7 Copilot context memory).
- Policy Engine (DOC 12 §6.5) activated di SOP.

### 14.3. Fase 4 (Feb–Jun 2027) — Enterprise Ready

- smolagents integration for W5 Research (Python via Cloudflare Containers).
- W7 Copilot: push notification aktif (Service Worker).
- Audit export pipeline for T5 compliance.
- SLO enforcement (p95 latency target per worker).

### 14.4. Fase 5 (Jul–Okt 2027) — Marketplace

- Worker templates published ke Ring 6 marketplace (public template code, not running worker).
- Example: "AI Growth Op Template v1.0 — use as starter for your own workforce" (open-source-ish, but stripped of Canon enforcement).
- Canon #19 enforcement: template ≠ production worker. Clear separation.

---

## 15. OPEN QUESTIONS → FOUNDER REVIEW

### 15.1. Naming

1. **Repo `AI-Support-Docs-Opetator` typo fix?** 
   - Option A: Rename ke `AI-Support-Docs-Operator` (breaking URL, but cleaner).
   - Option B: Keep typo, documen internal pakai nama benar.
   - **Rekomendasi AI:** Rename sekarang mumpung empty repo. Typo akan haunt forever if kept.

### 15.2. Deployment

2. **W7 Copilot domain:** `founder-copilot-chamber.pages.dev` (generic) atau custom (`copilot.sovereign-workforce.com` Fase 3+)?
   - **Rekomendasi AI:** `founder-copilot-chamber.pages.dev` sampai custom domain ready Fase 3.

3. **D1 for W7 Copilot: single-tenant per founder (1 Tower = 1 D1)?** atau multi-tenant (semua founder share)?
   - **Rekomendasi AI:** Single-tenant (sesuai BOUNDARIES-sovereign-ecosystem §1). Setiap founder signing Ring 4 → dapat 1 Copilot deployment + D1 terpisah. Aman Canon #8.

### 15.3. Framework

4. **F2 LLM provider: OpenAI atau Anthropic default?**
   - **Rekomendasi AI:** OpenAI gpt-4o-mini untuk default (cheaper, faster). Anthropic Claude untuk W7 Copilot (better reasoning). Model-agnostic flag di role config.

5. **F3 LangGraph: TypeScript (langgraph-js) atau Python via Containers?**
   - **Rekomendasi AI:** Start TS (langgraph-js masih preview tapi cukup). Migrate Python Containers only if TS hit wall (Fase 4+).

### 15.4. Commercial

6. **Apa jika prospek Ring 3 minta "ganti" 1 AI-role (mis. pakai custom Growth worker mereka sendiri)?**
   - **Rekomendasi AI:** TIDAK DIIZINKAN di Ring 3 standard (Canon #11 moat governance). Opsi: Ring 3 Premium (Rp 40 jt) + Ring 7 custom sprint Rp 10-25 jt.

7. **Apa jika W7 Copilot dipandang "terlalu mahal" untuk founder early-stage (tidak siap Ring 4)?**
   - **Rekomendasi AI:** TIDAK ADA "Copilot Lite". Canon #16 keras. Arahkan ke Ring 7 Advisory (Rp 5 jt/mo) sebagai substitute.

### 15.5. Technical Debt

8. **Shared contract package (`@sovereign/worker-contracts`) — publish ke npm public atau internal registry?**
   - **Rekomendasi AI:** Internal (GitHub Packages) untuk F2. Public npm hanya jika open-source decision (Fase 5+ marketplace).

9. **Worker vs Durable Object untuk W7 Copilot state?**
   - **Rekomendasi AI:** Start stateless workers + D1 KV untuk F2. Durable Object untuk F3 session memory (chat history).

---

## 16. APPENDIX: WORKER TEMPLATE STRUCTURE

### 16.1. Directory Layout (applicable to W1–W6 workers)

```
ai-growth-operator/
├── .github/
│   └── workflows/
│       └── deploy.yml              ← GitHub Actions
├── src/
│   ├── index.ts                    ← Hono app entry
│   ├── handlers/
│   │   ├── execute.ts              ← POST /v1/execute
│   │   └── status.ts               ← GET /v1/status/:request_id
│   ├── llm/
│   │   ├── openai.ts               ← LLM provider abstraction
│   │   ├── anthropic.ts
│   │   └── router.ts               ← model-agnostic routing
│   ├── tools/
│   │   ├── web_search.ts
│   │   ├── seo_check.ts
│   │   ├── image_prompt_gen.ts
│   │   └── registry.ts             ← tool allowlist enforcement
│   ├── auth/
│   │   └── jwt.ts                  ← JWT validation
│   ├── ledger/
│   │   └── emit.ts                 ← governance event emission
│   ├── canon/
│   │   └── rules.ts                ← Canon #8, #12, #16, #17, #19 check
│   └── types.ts                    ← local types (import @sovereign/worker-contracts)
├── tests/
│   ├── execute.test.ts
│   ├── canon.test.ts
│   └── ledger.test.ts
├── BOUNDARIES.md                   ← per-repo canon contract
├── CHANGELOG.md
├── README.md
├── package.json
├── tsconfig.json
├── wrangler.jsonc
├── ecosystem.config.cjs            ← PM2 for local dev
├── .gitignore
└── .dev.vars                       ← local secrets (gitignored)
```

### 16.2. Minimum `src/index.ts` (Hono entry)

```typescript
import { Hono } from 'hono';
import { executeHandler } from './handlers/execute';
import { statusHandler } from './handlers/status';
import { jwtMiddleware } from './auth/jwt';

type Bindings = {
  OPENAI_API_KEY: string;
  ANTHROPIC_API_KEY: string;
  SERPER_API_KEY: string;
  WORKER_ROLE_ID: string;
  WORKER_VERSION: string;
  GOVERNANCE_QUEUE: Queue;
  WORKER_JWT_PUBLIC_KEY_LANE_ECO: string;
  WORKER_JWT_PUBLIC_KEY_WEBAPP: string;
  WORKER_JWT_PUBLIC_KEY_SOP: string;
  WORKER_LEDGER_JWT: string;   // for emitting to SOP
};

const app = new Hono<{ Bindings: Bindings }>();

// Health check (no auth required)
app.get('/health', (c) => c.json({
  ok: true,
  worker: c.env.WORKER_ROLE_ID,
  version: c.env.WORKER_VERSION,
  timestamp: new Date().toISOString(),
}));

// All v1 routes: require JWT
app.use('/v1/*', jwtMiddleware);

app.post('/v1/execute', executeHandler);
app.get('/v1/status/:request_id', statusHandler);

// Canon #19 reminder in response if someone tries to access root
app.get('/', (c) => c.json({
  worker: c.env.WORKER_ROLE_ID,
  canon_law_19: 'This worker is implementation, never a product. Access requires JWT from lane-eco, webapp, or sop.',
  public_endpoints: ['/health'],
}));

export default app;
```

### 16.3. `ecosystem.config.cjs` (PM2 untuk local dev)

```javascript
module.exports = {
  apps: [
    {
      name: 'ai-growth-operator',
      script: 'npx',
      args: 'wrangler dev --ip 0.0.0.0 --port 3001',
      env: {
        NODE_ENV: 'development',
        PORT: 3001
      },
      watch: false,
      instances: 1,
      exec_mode: 'fork'
    }
  ]
};
```

**Note:** port 3001–3007 untuk W1–W7 (avoid collision with main webapp at 3000).

---

## 📎 APPENDIX A — CROSS-REFERENCE

- `docs/ai-employee/adr/ADR-016-ai-employee-repo-canonization.md` (prerequisite)
- `docs/ai-employee/DOC-16-AI-EMPLOYEE-IMPLEMENTATION-ROADMAP.md` (sprint-by-sprint plan)
- `docs/ai-employee/boundaries/BOUNDARIES-<worker>.md` (×7, per-repo contract)
- `docs/ai-employee/design/design-<worker>.md` (×7, detailed technical spec)
- `docs/ai-employee/todo/TODO-<worker>.md` (×7, sprint-level checklist)
- DOC 00 Master Index v2.0 (akan update ke v2.1 setelah 15 repo canonik)
- DOC 03 Architecture v1.0 (akan extend ke v1.1: 8→15 repo)
- DOC 11 Master Deep-Crystal v1.0 (§3 JD, §13 Canon Laws akan v2.3 tambah #19)
- DOC 12 AI Workforce Tech Arch v1.0 (§5.2 akan tambah subsection worker integration)

---

**Haidar Faras Maulia** · Arsitek Utama / Founder
**PT Waskita Cakrawarti Digital**

**Dokumen ini:** 🟡 DRAFT v1.0 · 24 April 2026 · **Aktif setelah ADR-016 OPSI A signed**
**Canon classification:** FOUNDER LEVEL · CONFIDENTIAL · INTERNAL ONLY
**Implementasi start:** Sprint A0 (Juli 2026) jika approval signed Mei–Jun 2026.
**Review next:** End of Sprint A2 (pertama worker live) untuk validate pattern.

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— 7 worker. 1 komando. 18+1 Canon Laws. 0 kompromi.*
