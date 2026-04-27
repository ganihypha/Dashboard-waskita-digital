# 🔒 BOUNDARIES — `AI-Support-Docs-Operator` (W3 · Layer C-W · Worker)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 3.0 · 26 April 2026 (Session 8 — Deep Enhanced from v2.0)
**Dokumen induk:** ADR-016 · DOC 15 §5.3 · DOC 11 §3.3 · DOC 17 §W3 · DOC 22 §5 · DOC 23 §6

> *Kontrak boundary W3: FAQ answering, ticket triage, docs draft, onboarding checklist. Tertinggi volume request — perlu confidence gating ketat + PII sanitization + integration map detail.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `AI-Support-Docs-Operator` ⚠️ (GitHub: `AI-Support-Docs-Opetator` — **typo pending rename**) |
| URL GitHub | `github.com/ganihypha/AI-Support-Docs-Opetator` |
| Owner | `ganihypha` |
| Worker Role ID | `ai-support-op-v1` |
| Domain worker | `ai-support-docs-operator.<zone>.workers.dev` |
| Layer dominan | **L2.5-W** (Worker sub-layer under L3 Execution Graph) |
| Ring attachment | Payload Ring 3 (+Rp 1,5 jt/mo), Ring 4 (include), Ring 5 (suite) |
| Status | 🔴 Empty (typo rename FIRST, then Sprint A5 scaffold) |
| Deploy mode | **Cloudflare Workers** (no UI) |
| KV binding | `KV` — response cache + JWT replay prevention (TTL 5 min) + confidence cache |
| Queue binding | `GOVERNANCE_QUEUE` (producer) |
| Local dev port | `3003` |

---

## 2. WORKER MISSION

**Mission:** Customer support triage, FAQ auto-reply (confidence ≥ 95%), knowledge base drafting, onboarding checklist generation, CSAT monitoring — **tertinggi volume** dari semua worker.

**Output format:**
- Ticket triage result (priority P0-P3 + routing suggestion + reason)
- Auto-reply draft (if confidence ≥ 95% for T1/T2)
- Manual reply draft (for T3+ or low confidence, 2 variants)
- KB article drafts (from repeated queries, markdown + frontmatter)
- Onboarding checklist per new tenant (template-based)
- Weekly CSAT summary report (aggregated scores + trends)
- Repeat-query pattern report (monthly, identify KB gaps)

---

## 3. CALLER REPOS

| Caller | JWT `iss` | Mode | Use Case |
|---|---|---|---|
| Lane-eco (R3) | `lane-eco` | Standard | Ticket dispatch, FAQ query |
| webapp (R4) | `webapp` | Standard | Support widget, KB search |
| SOP (R5) | `sop` | Standard | Full suite support |
| Tower (R4) | `tower` | Standard | Orchestrated support flows |

**FORBIDDEN:** pre-barber, marketplace, direct user, other workers.

---

## 4. PRICING (Canon #19)

| Ring | Pricing | Invoice Line |
|---|---|---|
| Ring 3 | +**Rp 1,5 jt/mo** (add-on) | "Lane + AI Support Add-on" |
| Ring 4 | Included | "Founder Command Center" |
| Ring 5 | Included | "Enterprise Suite" |

**NEVER standalone. Invoice NEVER writes "AI-Support-Docs-Operator" as line item.**

---

## 5. TASK TYPES

| Task Type | Output | Approval | Confidence Required |
|---|---|---|---|
| `ticket_triage` | Priority P0-P3 + routing | `auto_ok` | N/A (classification) |
| `faq_auto_reply` (T1/T2) | Reply text + confidence score | `auto_ok` if ≥ 95% | **≥ 95%** |
| `faq_auto_reply` (T1/T2) | Reply text + confidence score | `require_human` if < 95% | **< 95%** |
| `reply_draft` (T3+) | 2 reply variants | **`require_human` always** | N/A |
| `kb_article_draft` | Markdown KB article | `require_human` (public) | N/A |
| `onboarding_checklist` | Checklist per tenant | `auto_ok` | N/A (template) |
| `csat_report` | Weekly summary | `auto_ok` | N/A (read-only) |
| `repeat_query_report` | Monthly pattern report | `auto_ok` | N/A (read-only) |

---

## 6. TOOLS

### Allowed
| Tool | Cost/call | Limit/day | Severity |
|---|---|---|---|
| `intercom_read` | $0 | 500 | 🟢 READ |
| `docs_read` | $0 | No limit | 🟢 READ |
| `docs_write` (draft KB article) | $0 | 20 | 🟡 WRITE-DRAFT |
| `kb_search` (vector search KB) | ~$0.001 | 200 | 🟢 READ |
| `llm_call` | ~$0.01-0.05 | Budget-gated | 🟡 COMPUTE |
| `ticket_classify` | $0 | No limit | 🟢 READ |
| `pii_sanitizer` | $0 | No limit | 🟢 UTILITY |
| `template_engine` | $0 | No limit | 🟢 UTILITY |

### Forbidden
| Tool | Reason | Severity |
|---|---|---|
| `direct_reply_send` | Must go through approval gate | 🔴 CRITICAL |
| `refund_or_credit` | Financial action → W4 or human | 🔴 CRITICAL |
| `delete_customer_data` | PDP compliance → human gate | 🔴 CRITICAL |
| `escalate_to_engineering` | Routing only, human decides | 🟡 POLICY |
| `social_media_reply` | Not support scope → W1 | 🟡 SCOPE |
| `modify_pricing` | Financial → human only | 🔴 CRITICAL |
| `access_other_tenant_data` | Canon #8 violation | 🔴 CRITICAL |

---

## 7. BUDGET

| Period | Limit | Note |
|---|---|---|
| Daily | **$1.50** | Highest volume worker, but small per-request cost |
| Monthly | **$45.00** | |
| Per-request max | **$0.05** | Simple triage/FAQ tasks are cheap |

---

## 8. APPROVAL GATES

| Action | Gate | Rationale |
|---|---|---|
| Auto-reply T1/T2, confidence ≥ 95% | `auto_ok` | Low risk, high confidence |
| Auto-reply T1/T2, confidence < 95% | `require_human` | Quality assurance |
| Any reply T3+ | **`require_human`** | High-value client |
| KB article publish | `require_human` | Public-facing content |
| Onboarding checklist | `auto_ok` | Template-based, low risk |
| CSAT report | `auto_ok` | Read-only aggregation |
| Repeat-query report | `auto_ok` | Read-only analytics |

---

## 9. CONFIDENCE SCORING ALGORITHM

### 9.1. Architecture

```
Customer Query
     │
     ▼
┌─────────────────────┐
│  1. KB Vector Search │  ← Cari KB articles yang relevan
│     (kb_search tool)  │
└──────────┬──────────┘
           │ top_k results + similarity_scores
           ▼
┌─────────────────────┐
│  2. LLM Evaluation  │  ← Evaluate apakah KB cukup menjawab
│     (gpt-4o-mini)    │
└──────────┬──────────┘
           │ { answer, confidence: 0-100, reasoning }
           ▼
┌─────────────────────┐
│  3. Confidence Gate  │
│     threshold = 95    │
└──────────┬──────────┘
     ┌─────┴──────┐
     ▼            ▼
  ≥ 95%        < 95%
  auto_ok    require_human
```

### 9.2. Confidence Calculation

```typescript
// src/confidence/scorer.ts
interface ConfidenceResult {
  score: number;      // 0-100
  reasoning: string;  // Why this score
  kb_hits: number;    // How many KB articles matched
  top_similarity: number; // Highest similarity score
  answer: string;     // Generated answer
}

async function calculateConfidence(
  query: string,
  kbResults: KBResult[],
  env: Env
): Promise<ConfidenceResult> {
  // Factor 1: KB similarity score (0-40 points)
  const similarityScore = Math.min(
    (kbResults[0]?.similarity ?? 0) * 40,
    40
  );

  // Factor 2: KB coverage (0-20 points)
  const coverageScore = Math.min(kbResults.length * 5, 20);

  // Factor 3: LLM self-assessment (0-40 points)
  const llmAssessment = await llm.generate({
    system: `You are a confidence evaluator for customer support.
Given a customer query and knowledge base articles, assess:
1. Does the KB fully answer the question? (0-20)
2. Is the answer unambiguous? (0-10)
3. Is there risk of misunderstanding? (penalty 0-10)
Return JSON: { answer_score, ambiguity_score, risk_penalty, final_score, reasoning }`,
    user: JSON.stringify({ query, kb_articles: kbResults.map(r => r.content) }),
    response_format: 'json_object'
  });

  const llmScore = Math.max(0, llmAssessment.final_score);

  return {
    score: Math.round(similarityScore + coverageScore + llmScore),
    reasoning: llmAssessment.reasoning,
    kb_hits: kbResults.length,
    top_similarity: kbResults[0]?.similarity ?? 0,
    answer: llmAssessment.answer
  };
}
```

### 9.3. Confidence Thresholds

| Score Range | Action | Note |
|---|---|---|
| 95-100 | `auto_ok` (T1/T2 only) | High confidence, KB answers directly |
| 80-94 | `require_human` + show draft | Good but not certain |
| 50-79 | `require_human` + flag "low confidence" | Likely needs human rewrite |
| 0-49 | `require_human` + flag "KB gap" | Suggest KB article creation |

---

## 10. PII SANITIZATION FLOW

### 10.1. PII Classification (UU PDP Indonesia Compliance)

| PII Type | Action Before LLM | Storage |
|---|---|---|
| Email | Hash (SHA256) → `[EMAIL_HASH_abc123]` | Never in LLM prompt |
| Phone | Hash → `[PHONE_HASH_xyz789]` | Never in LLM prompt |
| NIK (ID Number) | Hash → `[NIK_HASH_***]` | **NEVER stored, NEVER in prompt** |
| NPWP (Tax ID) | Hash → `[NPWP_HASH_***]` | Never in LLM prompt |
| Bank Account | **REJECT** — escalate to human | Not processed by W3 |
| Address (T3+) | Hash → `[ADDR_HASH_***]` | Never in LLM prompt |
| Name (T1/T2) | Pass through (needed for response) | Stored in execution log |
| Name (T3+) | Hash first initial only | Stored hashed |

### 10.2. PII Flow Diagram

```
Customer Ticket (raw)
     │
     ▼
┌─────────────────────────┐
│  PII Scanner & Sanitizer │
│  (src/pii/sanitizer.ts)  │
│                           │
│  1. Regex detect: email,  │
│     phone, NIK, NPWP      │
│  2. SHA256 hash each PII  │
│  3. Replace in prompt      │
│  4. Store mapping in KV    │
│     (TTL: execution only)  │
└───────────┬─────────────┘
            │ sanitized_query
            ▼
┌─────────────────────┐
│  LLM Processing     │  ← Sees only [HASH] tokens, not real PII
│  (Confidence + Reply) │
└───────────┬─────────┘
            │ sanitized_response
            ▼
┌─────────────────────────┐
│  PII Re-hydrator         │
│  (restore from KV map)   │
│  Only for final display  │
│  to human reviewer       │
└───────────┬─────────────┘
            │ full_response (with PII)
            ▼
        Human Review
        (if required)
```

### 10.3. PII Sanitizer Implementation

```typescript
// src/pii/sanitizer.ts
const PII_PATTERNS = {
  email: /[\w.-]+@[\w.-]+\.\w+/g,
  phone_id: /(\+62|62|0)\d{8,12}/g,
  nik: /\b\d{16}\b/g,
  npwp: /\b\d{2}\.\d{3}\.\d{3}\.\d{1}-\d{3}\.\d{3}\b/g,
};

interface SanitizeResult {
  sanitized: string;
  mappings: Map<string, string>; // hash → original
  pii_types_found: string[];
}

function sanitize(text: string): SanitizeResult {
  const mappings = new Map<string, string>();
  let sanitized = text;
  const typesFound: string[] = [];

  for (const [type, pattern] of Object.entries(PII_PATTERNS)) {
    sanitized = sanitized.replace(pattern, (match) => {
      typesFound.push(type);
      const hash = sha256(match).substring(0, 8);
      const token = `[${type.toUpperCase()}_HASH_${hash}]`;
      mappings.set(token, match);
      return token;
    });
  }

  return { sanitized, mappings, pii_types_found: typesFound };
}
```

---

## 11. INTEGRATION MAP

### 11.1. Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│  Sovereign-ecosystem (packages/ that W3 uses)                │
│                                                               │
│  @sovereign/worker-contracts  → WorkerRequest/Response types  │
│  packages/types               → shared TypeScript types       │
│  packages/auth                → JWT validation utilities      │
│  packages/db                  → D1 helper (if W3 uses D1)    │
└──────────────────────────────────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────────────┐
│  AI-Support-Docs-Operator (W3)                                │
│                                                               │
│  ┌─────────┐    ┌──────────┐    ┌─────────────┐             │
│  │ Receive  │───▶│ Sanitize │───▶│ KB Search   │             │
│  │ Ticket   │    │ PII      │    │ (vector)    │             │
│  └─────────┘    └──────────┘    └──────┬──────┘             │
│                                         │                    │
│                                    ┌────▼────┐               │
│                                    │ LLM Call│               │
│                                    │ + Conf  │               │
│                                    └────┬────┘               │
│                                         │                    │
│                              ┌──────────┴──────────┐         │
│                              ▼                     ▼         │
│                         ≥ 95%                  < 95%         │
│                         auto_ok             require_human    │
│                              │                     │         │
│                              └──────────┬──────────┘         │
│                                         ▼                    │
│                                   Emit Ledger                │
│                                   (governance)               │
└──────────────────────────────────────────────────────────────┘
         │                                    │
         ▼                                    ▼
┌────────────────┐                  ┌─────────────────┐
│ Layer D (SOP)  │                  │ Layer B (Lane)  │
│ governance_evt │                  │ ticket update   │
└────────────────┘                  └─────────────────┘
```

### 11.2. External Integrations

| Integration | Direction | Purpose | Auth |
|---|---|---|---|
| Intercom API | READ only | Pull tickets, customer data | API Key (secret) |
| Algolia/Typesense | READ/WRITE | KB vector search + indexing | API Key (secret) |
| Lane-eco `/api/v1/tickets` | READ/WRITE (status only) | Update ticket status | JWT signed |
| SOP `/api/v1/governance` | WRITE | Emit governance events | JWT signed |
| webapp `/api/v1/approve` | READ | Check approval status | JWT signed |

---

## 12. ESCALATION

| Trigger | Action | Channel |
|---|---|---|
| CSAT < 3/5 sustained 1 week | Pause auto-reply, full human takeover | Push + Email |
| Confidence < 70% on 5 consecutive | Alert founder, review KB quality | Slack + Email |
| Ticket volume spike (3× average) | Alert founder, throttle auto-reply | Push + Slack |
| Customer threatens legal/cancel | Immediate human escalation | Push + SMS |
| PII leak detected | P0: pause ALL, rotate secrets | Push + SMS + Email |
| KB article quality flagged by customer | `require_human` for ALL replies 24h | Slack |

---

## 13. KPI

| KPI | Target | Failure Action |
|---|---|---|
| Auto-resolve rate | ≥ 60% | Review KB + prompts |
| First response < 2h | ≥ 80% | Increase dispatch priority |
| CSAT score | ≥ 4.0/5.0 | Pause auto, human review |
| KB articles generated/week | ≥ 3 | Review frequent queries |
| PII incident count | **0** (zero tolerance) | P0 response |
| False-positive auto-reply rate | < 5% | Raise confidence threshold |

---

## 14. FORBIDDEN ACTIONS

1. ❌ Direct user access (JWT-only from authorized callers)
2. ❌ Financial actions (refund, credit, invoice)
3. ❌ Delete customer data without human gate
4. ❌ Auto-reply with confidence < 95% for T1/T2
5. ❌ Any auto-reply for T3+ without human approval
6. ❌ Cross-tenant data access (Canon #8)
7. ❌ Skip ledger write (Canon #17)
8. ❌ Standalone SKU (Canon #19)
9. ❌ Node.js APIs (Cloudflare Workers runtime)
10. ❌ Direct worker-to-worker calls (Canon #6)
11. ❌ Store raw PII in LLM prompts (UU PDP compliance)
12. ❌ Send reply without going through approval gate
13. ❌ Access bank/financial data (scope → W4)

---

## 15. FILE STRUCTURE (Sprint A5)

```
AI-Support-Docs-Operator/
├── src/
│   ├── index.ts                          # Hono app entry
│   ├── handlers/
│   │   ├── execute.ts                    # POST /v1/execute
│   │   └── status.ts                     # GET /v1/status/:id
│   ├── llm/
│   │   ├── router.ts                     # Model-agnostic router
│   │   └── prompts/
│   │       ├── triage.ts                 # Ticket classification prompt
│   │       ├── reply.ts                  # FAQ reply generation prompt
│   │       └── kb-draft.ts              # KB article draft prompt
│   ├── tools/
│   │   ├── registry.ts                   # Tool allowlist enforcement
│   │   ├── intercom_read.ts             # Intercom API read
│   │   ├── docs_read.ts                 # Internal docs read
│   │   ├── docs_write.ts               # KB article draft write
│   │   └── kb_search.ts                # Vector search KB
│   ├── confidence/
│   │   ├── scorer.ts                     # Confidence scoring engine
│   │   └── thresholds.ts               # Threshold configuration
│   ├── pii/
│   │   ├── sanitizer.ts                 # PII detection + SHA256 hash
│   │   ├── patterns.ts                  # Regex patterns (email, phone, NIK, NPWP)
│   │   └── rehydrator.ts              # Restore PII for human display
│   ├── auth/
│   │   └── jwt.ts                        # JWT validation
│   ├── ledger/
│   │   └── emit.ts                       # Governance event emission
│   └── canon/
│       └── rules.ts                      # Canon check helpers
├── tests/
│   ├── execute.test.ts
│   ├── confidence.test.ts               # Confidence scoring tests
│   ├── pii.test.ts                       # PII sanitization tests
│   ├── canon.test.ts
│   └── integration/
│       └── support-flow.test.ts         # E2E: ticket → triage → reply → approve
├── migrations/
│   └── 0001_support_core.sql           # Execution log + cache tables
├── BOUNDARIES.md
├── wrangler.jsonc
├── package.json
└── tsconfig.json
```

---

## 16. CANON COMPLIANCE

- [ ] Canon #1 — Human approval for confidence < 95% and all T3+
- [ ] Canon #2 — No role collapse (W3 = support only, not growth/sales)
- [ ] Canon #6 — Layer isolation (no cross-layer logic)
- [ ] Canon #8 — Tenant isolation (strict per-tenant KB + data)
- [ ] Canon #9 — Not sold standalone
- [ ] Canon #10 — Framework-agnostic tool integration
- [ ] Canon #12 — `main` = production, no exceptions
- [ ] Canon #16 — Payload, not SKU
- [ ] Canon #17 — Every execution logs to governance ledger
- [ ] Canon #18 — Framework swappable
- [ ] Canon #19 — Worker never on invoice as line-item
- [ ] **UU PDP Indonesia** — PII sanitized before LLM, hashed in transit
- [ ] **Typo rename** completed before first commit

---

**Status:** 🔴 PLANNED v3.0 · Rename typo FIRST · Sprint A5 scaffold
**Note:** GitHub repo name `AI-Support-Docs-Opetator` must be renamed to `AI-Support-Docs-Operator`
**Dokumen ini:** `docs/ai-employee/boundaries/BOUNDARIES-ai-support-docs-operator.md` v3.0

> *"Worker W3 jaga customer. Confidence 95% = auto. Sisanya = manusia. PII = sacred. Tidak ada kompromi."*
