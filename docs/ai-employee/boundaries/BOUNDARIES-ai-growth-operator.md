# 🔒 BOUNDARIES — `AI-Growth-Operator` (W1 · Layer C-W · Worker)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 2.0 · 26 April 2026 (Session 6 — Deep Enhanced from v1.0)
**Dokumen induk:** ADR-016 · DOC 15 §5.1 · DOC 11 §3.1 · DOC 12 §3 · DOC 17 §W1 · DOC 22 §3 · DOC 23 §4

> *W1 Growth = reference implementation. Jika W1 benar, 6 lainnya ikut. GTM asset factory: blog draft, SEO, email nurture, landing copy — semua draft-first, bukan publish.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `AI-Growth-Operator` |
| URL GitHub | `github.com/ganihypha/AI-Growth-Operator` |
| Owner | `ganihypha` |
| Worker Role ID | `ai-growth-op-v1` |
| Domain worker | `ai-growth-operator.<zone>.workers.dev` |
| Layer dominan | **L2.5-W** (Worker sub-layer under L3 Execution Graph) |
| Ring attachment | **Payload** for Ring 3 (add-on Rp 2 jt/mo), Ring 4 (include), Ring 5 (suite) |
| Status | 🔴 Empty (init pending Sprint A1) |
| Deploy mode | **Cloudflare Workers** (no UI) |
| D1 binding | `worker-growth-production` (execution log + budget tracking) |
| KV binding | Worker-local KV for response cache + JWT replay prevention (TTL 5 min) |
| R2 binding | Write evidence to SOP R2 via API (raw prompt + output + SEO metadata) |
| Queue binding | `GOVERNANCE_QUEUE` (producer) |
| Local dev port | `3001` |

---

## 2. WORKER MISSION (PRIMARY FUNCTION)

**Mission:** Menghasilkan 24/7 aset GTM: draft konten, repurposing, SEO clustering, email nurture, landing copy variants, KPI summary mingguan — **semua draft**, bukan publish.

**Output format:** Markdown dengan frontmatter + 2 variant alternatif + SEO metadata + 3 thumbnail prompt.

**Task Types (from DOC 23 §4.1):**
| Task Type | Output | Approval |
|---|---|---|
| `blog_draft` | 500-2000 word blog + SEO score | `awaiting_approval` |
| `email_nurture` | 3 email variants + subject lines | `awaiting_approval` |
| `seo_cluster` | Topic cluster map + 10 keyword targets | `awaiting_approval` |
| `landing_copy` | Hero + features + CTA (3 variants) | `awaiting_approval` |
| `social_draft` | 5 social post variants (no publish!) | `awaiting_approval` |
| `weekly_kpi_summary` | Read-only aggregation report | `auto_ok` |

**Not a product.** Ini implementasi teknis dari AI-role yang **dijual sebagai payload** di Ring 3/4/5 (Canon #16 + #19).

---

## 3. CALLER REPOS (WHO CAN INVOKE)

| Caller | Context | JWT `iss` | Mode |
|---|---|---|---|
| `Lane-eco-budget-control-system` | Ring 3 client dispatches Growth ticket | `lane-eco` | Standard |
| `webapp` | Ring 4 founder via Hub orchestration | `webapp` | Standard |
| `Sovereign-os-platform` | Ring 5 enterprise suite orchestration | `sop` | Standard |
| `Sovereign-ecosystem` (Tower) | Ring 4 Tower deployment | `tower` | Standard |

**Forbidden callers:**
- ❌ `pre-barber-and-coffee` (L4 tidak pernah attach AI-role — Canon #16)
- ❌ Direct user (no frontend allowed; must proxy via caller above)
- ❌ `sovereign-marketplace` (Canon #19 — worker bukan produk marketplace)
- ❌ Other workers (W2-W7 tidak boleh call W1 langsung)

---

## 4. ICP (END-BUYER SEGMENTS)

**Indirect (via caller Ring):**
- **Ring 3:** Operator multi-brand (5–50 brand), AI-heavy team, agency ops lead.
- **Ring 4:** Founder, Venture Builder (via Copilot proposal).
- **Ring 5:** Enterprise, Holding (via workforce suite).

**Not ICP:**
- UMKM Ring 1 (Canon #16 — AI-role tidak attach ke Ring 1).
- Hobbyist developer (Canon #19 — bukan marketplace product).

---

## 5. PRICING (via Caller Ring — Canon #19 STRICT)

**AI-Growth-Operator TIDAK PERNAH dijual standalone.**

| Ring | Pricing | Invoice Line Item |
|---|---|---|
| Ring 3 add-on | +**Rp 2 jt/mo** | "Lane Control Pack + AI Growth add-on" |
| Ring 4 include | **Sudah termasuk** | "Founder Command Center T4" |
| Ring 5 suite | **Bagian dari** Rp 30 jt/mo | "Enterprise AI Workforce Suite" |

---

## 6. TOOLS ALLOWED (per DOC 11 §3.1 + DOC 12 §5.6)

### 6.1. Tool Allowlist (WHITELIST)

| Tool | Purpose | Cost/Call (USD) | Daily Limit | Budget Impact |
|---|---|---|---|---|
| `web_search` | Serper API keyword research | $0.005-0.01 | 50/day | Daily budget |
| `llm_call` | OpenAI/Anthropic content gen | Variable (token) | Budget-gated | Primary cost |
| `image_prompt_gen` | Generate image prompt (no actual gen) | $0 | 20/day | — |
| `seo_check` | Local SEO algorithm | $0 (local) | No limit | — |
| `news_api` | Trend research for blog topics | $0.001 | 30/day | Daily budget |

### 6.2. Tool Forbidden (BLACKLIST)

| Tool | Reason | Severity |
|---|---|---|
| `social_post_direct` | Canon #12: publish requires human approval | 🔴 CRITICAL |
| `paid_ads_spend` | Canon #1: financial decisions human Layer 1 | 🔴 CRITICAL |
| `db_write_production` | Canon #6 Layer Isolation: worker stateless | 🔴 HIGH |
| `email_send` | Available only with human approval signature | 🟡 MEDIUM |
| `shopify_api_write` | No e-commerce mutation | 🔴 HIGH |
| `facebook_ads_api` | Paid spend forbidden | 🔴 CRITICAL |
| `cms_publish_direct` | Auto-publish forbidden | 🔴 HIGH |
| `domain_dns_change` | Infrastructure mutation forbidden | 🔴 CRITICAL |

### 6.3. Enforcement

`src/tools/registry.ts` WAJIB check: `if (tool in FORBIDDEN) → throw WORKER_TOOL_FORBIDDEN`.
Tool registry pattern defined in `@sovereign/worker-contracts` (Sprint A1).

---

## 7. BUDGET LIMITS (per DOC 11 §3.1)

| Field | Value |
|---|---|
| Daily USD cap | **$3.00** |
| Monthly USD cap | **$90.00** |
| Token rate limit | 200k tokens/day per tenant role |
| Per-request max | **$0.10** (reject if estimate exceeds) |
| Pre-call check | By caller (Lane-eco queries `ai_role_budget_usage`) |
| In-flight check | Worker estimate cost before LLM call |
| Post-call update | Worker writes to budget_usage table |
| Over-budget action | Return `status: paused_budget`; Lane-eco pauses role |

---

## 8. APPROVAL GATES (per DOC 11 §3.1)

| Action Type | Gate | Rationale |
|---|---|---|
| `draft_action` (content draft) | `auto_ok` → `awaiting_approval` | Content quality assurance |
| `publish_action` (to social/blog) | `require_human` | Canon #12 |
| `external_api_call` (if any) | `require_human` | External mutation gate |
| `weekly_kpi_summary` | `auto_ok` | Read-only aggregation |

**Mechanism:** Worker returns payload with `output_hash`; Founder Console (Layer E) approves with JWT signature; downstream action (caller) verifies signature before publish.

---

## 9. ESCALATION RULES

| Trigger | Action |
|---|---|
| `brand_voice_violation_x3` (3 rejected drafts) | Pause role + alert founder |
| LLM timeout > 3× consecutive | Return `WORKER_LLM_TIMEOUT` → retry with backoff |
| Budget exceed before action completes | Return `paused_budget` immediately |
| Ledger write failure (Canon #17) | **ABORT ACTION** — do not return result; escalate |
| SEO score < 50 on 5 consecutive drafts | Alert founder, review prompt quality |
| 0 drafts generated in 48h | Alert founder — possible config issue |

---

## 10. KPI TARGETS (per DOC 11 §3.1)

| Metric | Target | Failure Action |
|---|---|---|
| Drafts per week per tenant | ≥ 20 | Review prompts, increase budget |
| Human-accept rate | ≥ 70% | Retune brand voice brief |
| Canon violation count | **0** | Immediate pause + investigation |
| Monthly budget variance | ≤ 10% over | Optimize prompts |
| p95 latency | < 10s | Check LLM provider status |
| Ledger emission success rate | **100%** | P0 if < 100% |
| SEO score average | ≥ 65 | Improve SEO check algorithm |

---

## 11. INTEGRATION MAP

```
                  ┌─────────────┐
                  │  Lane-eco   │ ← JWT iss: lane-eco (R3)
                  │  (Layer A+B)│
                  └──────┬──────┘
                         │ POST /v1/execute
                         ▼
              ┌──────────────────────┐
              │  AI-Growth-Operator  │ ← THIS WORKER
              │  (W1 · Layer C-W)   │
              │  Port 3001           │
              └───┬──────┬──────┬───┘
                  │      │      │
    ┌─────────────┤      │      ├─────────────┐
    ▼             ▼      ▼      ▼             ▼
┌────────┐  ┌────────┐  ┌───────┐  ┌──────────────┐
│ OpenAI │  │ Serper │  │  KV   │  │  SOP (R2+D1) │
│  API   │  │  API   │  │ Cache │  │  Layer D     │
└────────┘  └────────┘  └───────┘  └──────────────┘
                                        │
                                   GOVERNANCE_QUEUE
```

---

## 12. FILE STRUCTURE (Sprint A2)

```
AI-Growth-Operator/
├── src/
│   ├── index.ts                    ← Hono entry point
│   ├── routes/
│   │   ├── execute.ts              ← Main execute handler
│   │   ├── health.ts               ← /health endpoint
│   │   ├── status.ts               ← /status per-tenant
│   │   └── approve.ts              ← POST /approve flow
│   ├── llm/
│   │   ├── router.ts               ← OpenAI + Anthropic adapter
│   │   └── prompts/
│   │       ├── system.ts           ← W1 system prompt
│   │       ├── blog-draft.ts       ← Blog task prompt
│   │       ├── email-nurture.ts    ← Email task prompt
│   │       └── seo-cluster.ts      ← SEO task prompt
│   ├── agent/tools/
│   │   ├── registry.ts             ← Allowlist/blocklist enforcement
│   │   ├── web-search.ts           ← Serper integration
│   │   ├── seo-check.ts            ← Local SEO algorithm
│   │   └── image-prompt-gen.ts     ← Image prompt generator
│   ├── auth/
│   │   ├── jwt.ts                  ← JWT validation middleware
│   │   └── canon-check.ts          ← Canon #8/#19 enforcement
│   ├── budget/
│   │   ├── check.ts                ← Pre-call budget verification
│   │   └── update.ts               ← Post-call budget tracking
│   ├── ledger/
│   │   └── emit.ts                 ← Governance event emission
│   └── canon/
│       └── rules.ts                ← Canon compliance checks
├── tests/
│   ├── execute.test.ts
│   ├── canon.test.ts
│   ├── budget.test.ts
│   └── tools.test.ts
├── migrations/
│   └── 0001_initial.sql            ← D1 tables: executions, budget_usage
├── BOUNDARIES.md                    ← Symlink to this doc
├── wrangler.jsonc
├── package.json
├── tsconfig.json
├── vitest.config.ts
└── .dev.vars.example
```

---

## 13. FORBIDDEN ACTIONS (BLACKLIST)

1. ❌ **No direct user access** — JWT-only via caller
2. ❌ **No public marketing page** (Canon #19)
3. ❌ **No standalone pricing** — not on any price sheet
4. ❌ **No SKU in invoice** — "AI-Growth-Operator" never a line-item
5. ❌ **No cross-tenant data** — JWT tenant_id validated
6. ❌ **No auto-publish** — every output returns `awaiting_approval`
7. ❌ **No paid ads spend** — hardcoded in tool registry
8. ❌ **No Node.js API** (`fs`, `child_process`, `net`)
9. ❌ **No secret in code** — all secrets via `wrangler secret put`
10. ❌ **No skip ledger write** (Canon #17)
11. ❌ **No framework lock-in** (Canon #18)
12. ❌ **No direct worker-to-worker call** (must go via Tower)

---

## 14. ESCALATION PATH (STOP & ASK FOUNDER)

Wajib eskalasi bila PR/task menyentuh:
1. Worker API contract change (breaking `WorkerRequest` or `WorkerResponse`)
2. New tool added to allowlist (not in DOC 11 §3.1 original list)
3. Budget cap increase > $3/day
4. Framework swap (Canon #18 ADR required)
5. Custom domain binding
6. Direct tenant-specific customization
7. Multi-tenant shared state
8. Invoice/SKU structure change
9. Marketplace listing attempt (Canon #19 → auto-reject)

---

## 15. CANON COMPLIANCE QUICK-CHECK

**WAJIB lulus sebelum merge:**

- [ ] Canon #1 Human Confirmation — publish actions return `awaiting_approval`
- [ ] Canon #2 Weekly Founder Review — weekly KPI summary auto_ok
- [ ] Canon #6 Layer Isolation — tidak run L1/L2/L4 logic
- [ ] Canon #8 Tenant Isolation — JWT tenant_id validated
- [ ] Canon #9 Sell Per Layer — worker tidak line-item SKU
- [ ] Canon #10 No Secret Exposure — diff bersih
- [ ] Canon #12 Deployment Canon — Cloudflare Workers, `main` = production
- [ ] Canon #16 AI-Role Payload — not standalone product
- [ ] Canon #17 Ledger Every Action — every execute() emits ≥1 governance_event
- [ ] Canon #18 Framework Commodity — design allows swap
- [ ] Canon #19 Worker Implementation — JWT-only access, no public marketing

---

**Status:** 🔴 PLANNED v2.0 · Active after ADR-016 signed + Sprint A1 scaffold
**Primary Owner:** Haidar Faras Maulia
**Dokumen ini:** `docs/ai-employee/boundaries/BOUNDARIES-ai-growth-operator.md` v2.0

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— W1 adalah reference implementation. Dapatkan W1 benar, 6 lainnya ikut.*
