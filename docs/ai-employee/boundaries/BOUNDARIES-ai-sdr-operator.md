# 🔒 BOUNDARIES — `AI-SDR-Operator` (W2 · Layer C-W · Worker)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 2.0 · 25 April 2026 (Enhanced from v1.0)
**Dokumen induk:** ADR-016 · DOC 15 §5.2 · DOC 11 §3.2 · DOC 12 §3 · DOC 17 §W2

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `AI-SDR-Operator` |
| URL GitHub | `github.com/ganihypha/AI-SDR-Operator` |
| Owner | `ganihypha` |
| Worker Role ID | `ai-sdr-op-v1` |
| Domain worker | `ai-sdr-operator.<zone>.workers.dev` |
| Layer dominan | **L2.5-W** (Worker sub-layer under L3 Execution Graph) |
| Ring attachment | **Payload** for Ring 3 (add-on Rp 2,5 jt/mo), Ring 4 (include), Ring 5 (suite) |
| Status | 🔴 Empty (init pending Sprint A3) |
| Deploy mode | **Cloudflare Workers** (no UI) |
| D1 binding | — (stateless, uses Lane-eco D1 via API) |
| KV binding | Worker-local KV for response cache + JWT replay prevention |
| R2 binding | — (writes evidence to SOP R2 via API) |
| Queue binding | `GOVERNANCE_QUEUE` (producer) |
| Local dev port | `3002` |

---

## 2. WORKER MISSION (PRIMARY FUNCTION)

**Mission:** Prospect research, ICP matching, first-message drafting, follow-up cadence management, CRM hygiene, meeting prep brief. **Semua draft-first, bukan send.**

**Output format:**
- Outreach email drafts (3 variants per prospect × personalized)
- LinkedIn connection message drafts (InMail / request)
- WhatsApp brief messages (jika WA channel aktif)
- Weekly pipeline report (markdown summary)
- Per-prospect research brief (PDF-ready markdown)
- CRM status update recommendations

**Not a product.** Ini implementasi teknis dari AI-role yang **dijual sebagai payload** di Ring 3/4/5 (Canon #16 + #19).

---

## 3. CALLER REPOS (WHO CAN INVOKE)

| Caller | Context | JWT `iss` | Mode |
|---|---|---|---|
| `Lane-eco-budget-control-system` | Ring 3 client dispatches SDR ticket | `lane-eco` | Standard |
| `webapp` | Ring 4 founder via Hub orchestration | `webapp` | Standard |
| `Sovereign-os-platform` | Ring 5 enterprise suite orchestration | `sop` | Standard |
| `Sovereign-ecosystem` (Tower) | Ring 4 Tower dispatch | `tower` | Standard |
| `sovereign-advisory-crm` | Ring 7 advisory (F3+) | `advisory-crm` | Limited |

**FORBIDDEN callers:** `pre-barber-and-coffee`, `sovereign-marketplace`, direct user browser, any worker (W1-W7).

---

## 4. PRICING (Canon #19 Enforcement)

| Ring | Pricing | Invoice Line Item |
|---|---|---|
| Ring 3 | +**Rp 2,5 jt/mo** (add-on) | "Lane Control Pack + AI SDR Add-on" |
| Ring 4 | **Included** in Rp 12 jt/mo | "Founder Command Center" (bundled) |
| Ring 5 | **Included** in Rp 40 jt/mo | "Enterprise Governance Suite" (bundled) |
| Ring 7 | **Included** in consulting fee | "Advisory Sprint" |

❌ **NEVER:** "AI-SDR-Operator standalone Rp X" — Canon #19 violation.

---

## 5. TOOLS (ALLOWED vs FORBIDDEN)

### 5.1. Allowed Tools

| Tool | Description | Cost/call | Rate Limit |
|---|---|---|---|
| `web_search` | Prospect research via Serper API | ~$0.005 | 50/day |
| `linkedin_api` | LinkedIn scrape (limited, if available) | ~$0.01 | 20/day |
| `llm_call` | OpenAI/Anthropic for message generation | ~$0.02-0.08 | No limit (budget-gated) |
| `crm_read` | Read prospect/deal data from CRM | $0 | 200/day |
| `crm_write` | Update prospect status/notes in CRM | $0 | 50/day |
| `email_draft` | Generate email draft (NOT send) | $0 | No limit |
| `wa_draft` | Generate WhatsApp message draft | $0 | No limit |

### 5.2. Forbidden Tools

| Tool | Reason | Canon Ref |
|---|---|---|
| `bulk_send_over_50_per_day` | Spam risk, reputation | CAN-SPAM + Canon #12 |
| `paid_enrichment_over_5usd` | Budget control | Canon #16 |
| `auto_book_meeting` | Requires human gate | Canon #1 |
| `linkedin_bulk_connect` | Platform TOS violation | Business ethics |
| `spam_distribution` | Legal + reputation risk | CAN-SPAM |
| `direct_email_send` | Draft only, human approves send | Canon #12 |
| `phone_auto_dial` | Not in scope, future maybe | Scope |
| `social_media_post` | Not SDR scope (→ W1 Growth) | Canon #2 |
| `payment_processing` | Not SDR scope (→ W4 Finance) | Canon #2 |

---

## 6. BUDGET

| Period | Limit | Enforcement |
|---|---|---|
| Daily | **$3.00** | Pre-call check by Lane-eco + in-flight check by worker |
| Monthly | **$90.00** | Lane-eco aggregate + monthly reconciliation |
| Per-request estimate max | **$0.15** | Worker rejects if estimate > remaining |

**Cost breakdown (typical):**
- LLM call (outreach draft): ~$0.04-0.08
- Web search (prospect research): ~$0.005-0.01
- CRM read/write: $0
- Average cost per outreach draft: ~$0.06

---

## 7. APPROVAL GATES

| Action | Gate | Rationale |
|---|---|---|
| First outreach per new ICP tier | `require_human` | Founder reviews tone/strategy |
| Follow-up in cadence (touch 2-4) | `auto_ok` | Pre-approved template |
| LinkedIn connection request | `require_human` | Reputation risk |
| CRM status → qualified | `auto_ok` + human CC | Low risk, founder informed |
| CRM status → disqualified | `auto_ok` + human CC | Low risk |
| Pipeline report (weekly) | `auto_ok` | Read-only summary |
| Meeting prep brief | `auto_ok` | Read-only research |
| Outreach to T5 enterprise | `require_human` | High-value, founder must review |

---

## 8. ESCALATION RULES

| Trigger | Action | Notify |
|---|---|---|
| Reply negative × 3 consecutive | `human_takeover` | Founder + CRM flag |
| Reply positive (buying signal) | `schedule_demo_suggest` + `human_notify` | Founder immediate |
| LinkedIn rate-limited | `pause_notify_founder` | Founder + Slack |
| Bounce rate > 15% | `pause_all_outreach` + `human_review_list` | Founder |
| Prospect replies "stop" / "unsubscribe" | `immediate_remove` + `crm_flag` | Auto |
| Budget > 85% daily | `slow_down_dispatch` | Founder dashboard |
| CRM sync failure | `retry_3x` → `alert_founder` | Sentry + Slack |

---

## 9. KPI TARGETS

| KPI | Target | Measurement | Failure Action |
|---|---|---|---|
| Outreach drafts per week | ≥ 30 per tenant | D1 execution_log count | Review prompt quality |
| Reply rate | ≥ 5% | CRM reply tracking | ICP rebrief + message calibration |
| Booked demos per week | ≥ 2 | CRM demo_booked count | Escalate to founder |
| Bounce rate | < 5% | Email provider data | Review list quality |
| Average cost per outreach | < $0.08 | Budget tracking | Optimize prompts |
| Draft approval rate | ≥ 75% | Approval queue data | Improve template |

---

## 10. FORBIDDEN ACTIONS (COMPREHENSIVE)

1. ❌ Direct user access (JWT-only, Canon #19).
2. ❌ Bulk send > 50/day per lane (spam risk).
3. ❌ Paid data enrichment > $5/day.
4. ❌ Auto-book meeting without human approval (Canon #1).
5. ❌ Marketing page / standalone SKU (Canon #19).
6. ❌ Appear as line-item in invoice (Canon #19).
7. ❌ Own D1 database (stateless worker).
8. ❌ Cross-tenant data access (Canon #8).
9. ❌ Skip ledger write (Canon #17 — abort if ledger fails).
10. ❌ Automated spam / unsolicited bulk (CAN-SPAM + ethics).
11. ❌ Impersonation / phishing / deceptive subject lines.
12. ❌ Use Node.js APIs (Cloudflare Workers restriction).
13. ❌ Call other workers directly (must go via Tower, Canon #6).
14. ❌ Store PII beyond execution scope (data minimization, PDP).
15. ❌ Scrape paywalled content (Copyright).

---

## 11. ANTI-SPAM COMPLIANCE

| Regulation | Requirement | Implementation |
|---|---|---|
| CAN-SPAM (US) | Reply opt-out, sender ID, no deceptive subject | System prompt enforced |
| PDPA analog (ID) | Legitimate interest basis, opt-out | Contract basis via Ring |
| LinkedIn TOS | No automation detection, rate limit respect | Max 20 actions/day |
| GDPR (EU clients) | Legitimate interest, easy opt-out | Data export API |

---

## 12. D1 SCHEMA (Worker-specific tables — if needed F3+)

```sql
-- Worker W2 does NOT have own D1 in F2 (stateless)
-- In F3+, if CRM cache needed:
CREATE TABLE IF NOT EXISTS sdr_prospect_cache (
  prospect_id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  prospect_data TEXT,  -- JSON
  last_outreach_at DATETIME,
  outreach_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'new',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_sdr_prospect_tenant ON sdr_prospect_cache(tenant_id);
```

---

## 13. INTEGRATION MAP

```
                    ┌─────────────────┐
                    │  Tower / Lane   │
                    │  (dispatch)     │
                    └────────┬────────┘
                             │ JWT + WorkerRequest
                             ▼
                    ┌─────────────────┐
                    │  W2 SDR Worker  │
                    │  (this repo)    │
                    └────┬───┬───┬────┘
                         │   │   │
              ┌──────────┘   │   └──────────┐
              ▼              ▼              ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │ Serper   │  │ OpenAI/  │  │ Layer D  │
        │ (search) │  │ Anthropic│  │ (ledger) │
        └──────────┘  └──────────┘  └──────────┘
```

---

## 14. FILE STRUCTURE (Target Sprint A3)

```
AI-SDR-Operator/
├── src/
│   ├── index.ts                  ← Hono entry
│   ├── handlers/
│   │   ├── execute.ts            ← POST /v1/execute
│   │   └── status.ts            ← GET /v1/status/:id
│   ├── llm/
│   │   ├── router.ts            ← Model-agnostic LLM
│   │   └── prompts/
│   │       ├── outreach-first.ts
│   │       ├── outreach-followup.ts
│   │       ├── prospect-research.ts
│   │       └── pipeline-report.ts
│   ├── tools/
│   │   ├── web_search.ts
│   │   ├── crm_read.ts
│   │   ├── crm_write.ts
│   │   ├── email_draft.ts
│   │   └── registry.ts          ← Tool allowlist
│   ├── auth/jwt.ts
│   ├── ledger/emit.ts
│   └── canon/rules.ts
├── tests/
│   ├── execute.test.ts
│   ├── spam-compliance.test.ts
│   └── canon.test.ts
├── BOUNDARIES.md
├── wrangler.jsonc
├── package.json
└── .dev.vars.example
```

---

## 15. CANON COMPLIANCE CHECKLIST

- [ ] Canon #1 — Human approval for first outreach + LinkedIn
- [ ] Canon #2 — No role collapse (SDR only, not Growth/Finance)
- [ ] Canon #6 — No direct worker-to-worker calls
- [ ] Canon #8 — Tenant isolation in ALL queries + JWT
- [ ] Canon #9 — Not sold per-layer standalone
- [ ] Canon #10 — No secrets in git
- [ ] Canon #12 — Human confirmation for external actions
- [ ] Canon #16 — Not an SKU
- [ ] Canon #17 — Every action logs to ledger
- [ ] Canon #18 — Framework agnostic (Hono swappable)
- [ ] Canon #19 — Worker is implementation, never standalone product
- [ ] CAN-SPAM compliance
- [ ] LinkedIn TOS compliance
- [ ] PDP Indonesia compliance

---

**Status:** 🔴 PLANNED v2.0 · Sprint A3 scaffold · Enhanced 25 April 2026
**Dokumen ini:** `docs/ai-employee/boundaries/BOUNDARIES-ai-sdr-operator.md` v2.0

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Worker W2 draft dulu, manusia decide. Outreach bukan spam, tapi conversation starter yang ter-govern.*
