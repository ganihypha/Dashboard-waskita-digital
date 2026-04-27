# 🔒 BOUNDARIES — `AI-Finance-Ops-Assistant` (W4 · Layer C-W · Worker · 🔴 HIGH RISK)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 3.0 · 26 April 2026 (Session 8 — Deep Enhanced from v2.0)
**Dokumen induk:** ADR-016 · DOC 15 §5.4 · DOC 11 §3.4 · DOC 18 §7 (STRIDE: HIGH RISK) · DOC 22 §6

> *W4 Finance adalah worker dengan risiko tertinggi (financial data, invoice manipulation). SEMUA action butuh human gate. ZERO automation untuk financial transactions. Enhanced audit trail wajib. UU Perpajakan + UU PDP compliance enforced.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `AI-Finance-Ops-Assistant` |
| URL GitHub | `github.com/ganihypha/AI-Finance-Ops-Assistant` |
| Owner | `ganihypha` |
| Worker Role ID | `ai-finance-op-v1` |
| Domain worker | `ai-finance-ops-assistant.<zone>.workers.dev` |
| Layer dominan | **L2.5-W** (Worker sub-layer under L3 Execution Graph) |
| Ring attachment | Payload Ring 3 (+Rp 2 jt/mo), Ring 5 (suite) — **NOT Ring 4** (founder uses manual) |
| Status | 🔴 Empty (Sprint A5 scaffold) |
| Deploy mode | **Cloudflare Workers** (no UI) |
| Risk rating | **🔴 HIGH** (DOC 18 §7.2 — highest risk of all workers) |
| KV binding | `KV` — response cache + JWT replay prevention (TTL 5 min) |
| Queue binding | `GOVERNANCE_QUEUE` (producer, enhanced financial audit) |
| Local dev port | `3004` |

---

## 2. WORKER MISSION

**Mission:** Invoice DRAFT, contract checklist DRAFT, payment reminder DRAFT, cashflow labeling SUGGESTION, compliance reminder, tax calendar alert. **SEMUA output adalah draft/suggestion — ZERO auto-execution.**

**Output format:**
- Invoice draft (JSON + PDF-ready markdown, line items detail)
- Contract compliance checklist (markdown, per-clause analysis)
- Payment reminder email draft (with overdue calculation)
- Cashflow categorization suggestions (expense/income labels)
- Monthly financial summary draft (with trend analysis)
- Tax reminder calendar (Indonesian tax deadlines)
- Anomaly report (unusual transactions, amount mismatches)

**🔴 CRITICAL RULES (NON-NEGOTIABLE):**
1. W4 TIDAK PERNAH mentransfer uang
2. W4 TIDAK PERNAH menandatangani kontrak
3. W4 TIDAK PERNAH mengajukan pajak
4. W4 TIDAK PERNAH membuat invoice final (hanya draft)
5. W4 TIDAK PERNAH mengubah harga tanpa human approval
6. W4 TIDAK PERNAH mengakses bank API untuk write operations

---

## 3. CALLER REPOS

| Caller | JWT `iss` | Mode | Use Case |
|---|---|---|---|
| Lane-eco (R3) | `lane-eco` | Standard (with extra validation) | Invoice draft, payment reminder |
| SOP (R5) | `sop` | Standard (audit mode) | Full suite finance ops |

**NOT callable by:** webapp (R4 founder uses manual finance), Tower, other workers, pre-barber, marketplace.

---

## 4. PRICING (Canon #19)

| Ring | Pricing | Invoice Line |
|---|---|---|
| Ring 3 | +**Rp 2 jt/mo** (add-on) | "Lane + AI Finance Add-on" |
| Ring 5 | Included | "Enterprise Suite" |

**NEVER standalone. NEVER sold separately. NEVER appears as line item on invoice.**

---

## 5. TASK TYPES

| Task Type | Output | Approval | Risk Level |
|---|---|---|---|
| `invoice_draft` | JSON + markdown invoice | **`require_human` always** | 🔴 HIGH |
| `contract_checklist` | Per-clause compliance check | **`require_human` always** | 🔴 HIGH |
| `payment_reminder_draft` | Email draft | **`require_human` always** | 🟡 MED |
| `cashflow_labeling` | Categorization suggestions | **`require_human` always** | 🟡 MED |
| `financial_summary` | Monthly summary report | `auto_ok` (read-only) | 🟢 LOW |
| `compliance_reminder` | Tax deadline calendar | `auto_ok` (calendar-based) | 🟢 LOW |
| `anomaly_report` | Unusual transaction alert | `auto_ok` (alert only) | 🟡 MED |

---

## 6. TOOLS

### Allowed (READ-HEAVY, WRITE-MINIMAL)
| Tool | Access | Cost/call | Limit/day | Severity |
|---|---|---|---|---|
| `jurnal_api_read` | Read financial data | $0 | 100 | 🟢 READ |
| `xendit_read` | Read payment status | $0 | 50 | 🟢 READ |
| `email_draft` | Generate reminder draft | $0 | 20 | 🟡 WRITE-DRAFT |
| `calendar_read` | Read tax/payment deadlines | $0 | 50 | 🟢 READ |
| `llm_call` | Invoice/contract analysis | ~$0.03-0.10 | Budget-gated | 🟡 COMPUTE |
| `calculator` | Tax calculation, sum, margin | $0 | No limit | 🟢 UTILITY |
| `template_engine` | Invoice/report template rendering | $0 | No limit | 🟢 UTILITY |
| `anomaly_detector` | Statistical anomaly detection | $0 | No limit | 🟢 UTILITY |

### Forbidden (CRITICAL — ALL WRITE OPERATIONS)
| Tool | Reason | Severity |
|---|---|---|
| `actual_payment_transfer` | Financial transaction → human ONLY | 🔴 CRITICAL |
| `tax_filing_submission` | Legal obligation → human ONLY | 🔴 CRITICAL |
| `contract_digital_signature` | Legal binding → human ONLY | 🔴 CRITICAL |
| `invoice_send` | Final invoice → human review + send | 🔴 CRITICAL |
| `xendit_write` | Payment creation → human ONLY | 🔴 CRITICAL |
| `jurnal_api_write` | Accounting entry → human ONLY | 🔴 CRITICAL |
| `bank_api_any` | Bank access → NEVER automated | 🔴 CRITICAL |
| `price_change` | Pricing modification → founder ONLY | 🔴 CRITICAL |
| `credit_refund` | Money back → human ONLY | 🔴 CRITICAL |
| `payroll_process` | Salary/wage → human ONLY | 🔴 CRITICAL |

---

## 7. BUDGET

| Period | Limit | Note |
|---|---|---|
| Daily | **$2.00** | Conservative — financial analysis less frequent |
| Monthly | **$60.00** | |
| Per-request max | **$0.15** | Reject if estimate exceeds |

---

## 8. APPROVAL GATES (STRICTEST OF ALL WORKERS)

| Action | Gate | Escalation |
|---|---|---|
| Invoice draft | **`require_human`** | Founder must verify all line items |
| Contract checklist | **`require_human`** | Legal review before send |
| Payment reminder draft | **`require_human`** | Founder approves before send |
| Cashflow labeling | **`require_human`** | Accountant or founder verify |
| Any amount > Rp 500k | **`require_human` + `log_enhanced`** | Extra evidence stored in R2 |
| Tax calculation | **`require_human`** | Must be verified by accountant |
| Monthly summary | `auto_ok` | Read-only aggregation |
| Compliance reminder | `auto_ok` | Calendar-based, no action needed |
| Anomaly report | `auto_ok` (alert only) | Notifies founder, no action taken |

---

## 9. INDONESIA TAX CALENDAR INTEGRATION

### 9.1. Tax Deadlines (UU Perpajakan)

| Tax Type | Deadline | Frequency | W4 Action |
|---|---|---|---|
| PPh 21 (Employee) | Tanggal 10 bulan berikutnya | Monthly | Reminder T-7 days |
| PPh 23 (Services) | Tanggal 10 bulan berikutnya | Monthly | Reminder T-7 days |
| PPh 25 (Installment) | Tanggal 15 bulan berikutnya | Monthly | Reminder T-7 days |
| PPN (VAT) | Tanggal 15 bulan berikutnya | Monthly | Reminder T-7 days |
| SPT Tahunan (Corp) | 30 April | Annual | Reminder T-30, T-14, T-7 days |
| SPT Tahunan (Individual) | 31 Maret | Annual | Reminder T-30, T-14, T-7 days |

### 9.2. Tax Reminder Implementation

```typescript
// src/tax/calendar.ts
interface TaxReminder {
  tax_type: string;
  deadline: Date;
  amount_estimate?: number;
  status: 'upcoming' | 'due_soon' | 'overdue';
  days_remaining: number;
}

function getTaxReminders(now: Date): TaxReminder[] {
  const reminders: TaxReminder[] = [];

  // PPh 21 — due 10th of next month
  const pph21Deadline = new Date(now.getFullYear(), now.getMonth() + 1, 10);
  const pph21Days = Math.ceil((pph21Deadline.getTime() - now.getTime()) / 86400000);
  if (pph21Days <= 7) {
    reminders.push({
      tax_type: 'PPh 21',
      deadline: pph21Deadline,
      status: pph21Days <= 0 ? 'overdue' : 'due_soon',
      days_remaining: pph21Days
    });
  }

  // ... similar for PPh 23, PPh 25, PPN, SPT
  return reminders;
}
```

---

## 10. DATA RETENTION (7 TAHUN — UU PERPAJAKAN INDONESIA)

### 10.1. Retention Policy

| Data Type | Retention Period | Storage | Reason |
|---|---|---|---|
| Invoice drafts | **7 tahun** | R2 (archived) | UU Perpajakan Pasal 28 |
| Financial summaries | **7 tahun** | R2 (archived) | UU Perpajakan |
| Tax calculations | **7 tahun** | R2 (archived) | UU Perpajakan |
| Execution logs | **7 tahun** | D1 → R2 archive (after 90 days) | Audit trail |
| Governance events | **7 tahun** | Layer D (SOP) | Canon #17 |
| PII financial data | **7 tahun** (encrypted) | R2 (AES-256) | UU PDP + Perpajakan |
| LLM prompts/outputs | 180 days | R2 evidence | Audit only |

### 10.2. Archive Flow

```
Active Data (D1, 0-90 days)
     │
     ▼ (cron: monthly archive job)
Warm Archive (R2, 90 days - 2 years)
     │
     ▼ (cron: annual cold archive)
Cold Archive (R2 Infrequent Access, 2-7 years)
     │
     ▼ (7 years reached)
Secure Delete (verify + delete + log deletion event)
```

---

## 11. INTEGRATION MAP

### 11.1. Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────┐
│  Sovereign-ecosystem (packages/ that W4 uses)                │
│                                                               │
│  @sovereign/worker-contracts  → WorkerRequest/Response types  │
│  packages/types               → shared TypeScript types       │
│  packages/auth                → JWT validation utilities      │
└──────────────────────────────────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────────────┐
│  AI-Finance-Ops-Assistant (W4) — 🔴 HIGH RISK                │
│                                                               │
│  ┌─────────┐    ┌──────────────┐    ┌───────────────┐        │
│  │ Receive  │───▶│ Auth + Canon │───▶│ Financial PII │        │
│  │ Request  │    │ Validate     │    │ Sanitizer     │        │
│  └─────────┘    └──────────────┘    └───────┬───────┘        │
│                                              │                │
│                              ┌───────────────┤                │
│                              ▼               ▼                │
│                         Read APIs        LLM Analysis         │
│                    ┌──────────────┐   ┌──────────────┐       │
│                    │ Jurnal Read  │   │ Invoice Draft │       │
│                    │ Xendit Read  │   │ Tax Calc     │       │
│                    │ Calendar     │   │ Anomaly Det  │       │
│                    └──────┬───────┘   └──────┬───────┘       │
│                           │                  │                │
│                           └────────┬─────────┘                │
│                                    ▼                          │
│                              Draft Output                     │
│                         (ALWAYS require_human)                │
│                                    │                          │
│                                    ▼                          │
│                            Enhanced Audit                     │
│                         (SHA256 + R2 evidence                 │
│                          + governance emit)                   │
└──────────────────────────────────────────────────────────────┘
         │                                    │
         ▼                                    ▼
┌────────────────┐                  ┌─────────────────┐
│ Layer D (SOP)  │                  │ R2 Evidence     │
│ governance_evt │                  │ (7yr retention) │
│ + FINANCIAL tag│                  │ SHA256 hashed   │
└────────────────┘                  └─────────────────┘
```

### 11.2. External Integrations

| Integration | Direction | Purpose | Auth | Rate Limit |
|---|---|---|---|---|
| Jurnal.id API | READ only | Financial records, chart of accounts | API Key | 100/day |
| Xendit API | READ only | Payment status, balance, invoices | API Key | 50/day |
| Google Calendar API | READ only | Tax deadline calendar | OAuth | 50/day |
| Lane-eco `/api/v1/tickets` | READ/WRITE (status) | Ticket status update | JWT | N/A |
| SOP `/api/v1/governance` | WRITE | Governance events (FINANCIAL tag) | JWT | N/A |

---

## 12. ESCALATION

| Trigger | Action | Channel | Priority |
|---|---|---|---|
| Invoice discrepancy detected | Immediate founder alert + hold | Push + Email | P0 |
| Payment overdue > 30 days | Priority reminder draft + founder alert | Slack + Email | P1 |
| Tax deadline < 7 days | Daily reminder to founder | Push + Email | P0 |
| Anomaly in cashflow pattern | Alert + detailed report | Slack + Push | P1 |
| Any attempt at financial write | **Block + Sentry P0 alert** | Push + SMS + Slack | P0 |
| Amount discrepancy > 1% | P1 investigation trigger | Email + Slack | P1 |
| Unauthorized caller detected | JWT rotate + pause worker | Push + SMS | P0 |

---

## 13. ENHANCED AUDIT TRAIL (FINANCIAL COMPLIANCE)

### 13.1. Audit Requirements

W4 has enhanced audit trail **beyond standard workers** due to financial risk:

| Audit Item | Implementation | Storage |
|---|---|---|
| Input SHA256 hash | Every request body hashed | Governance event payload |
| Output SHA256 hash | Every response body hashed | Governance event payload |
| Financial amounts | Logged separately with currency | `financial_amounts` field |
| PII handling record | Which PII types detected + sanitized | `pii_audit` field |
| LLM prompt hash | Prompt sent to LLM hashed | R2 evidence |
| Monthly reconciliation | W4 outputs vs actual invoices | Manual founder + accountant |
| Discrepancy alert | Any mismatch > 1% | Auto P1 investigation |

### 13.2. Governance Event Format (Enhanced)

```typescript
// Enhanced governance event for W4 (financial)
interface FinanceGovernanceEvent {
  event_type: 'finance_execution';
  worker_id: 'ai-finance-op-v1';
  tenant_id: string;
  request_id: string;
  task_type: string;

  // Standard fields
  started_at: string;
  completed_at: string;
  status: 'done' | 'awaiting_approval' | 'error';
  cost_usd: number;

  // Enhanced financial fields
  financial_tag: 'FINANCIAL';
  amounts_involved: Array<{ currency: 'IDR' | 'USD'; amount: number; label: string }>;
  input_hash: string;   // SHA256 of input
  output_hash: string;  // SHA256 of output
  pii_types_found: string[];
  evidence_r2_key: string; // R2 path for full evidence
}
```

---

## 14. KPI

| KPI | Target | Failure Action |
|---|---|---|
| Invoice accuracy | **100%** (zero errors) | Immediate pause, manual review ALL |
| Anomaly detection rate | Tracked (no target) | Tune thresholds quarterly |
| Draft turnaround | < 30 min | Optimize prompts |
| Compliance reminder accuracy | 100% | Cross-check with calendar |
| Data retention compliance | 100% | Monthly audit check |
| PII incident count | **0** | P0 response, immediate pause |

---

## 15. FORBIDDEN ACTIONS (MOST RESTRICTIVE OF ALL WORKERS)

1. ❌ ANY financial transaction (transfer, payment, refund)
2. ❌ Contract signing / digital signature
3. ❌ Tax filing / submission
4. ❌ Invoice finalization (only draft)
5. ❌ Price modification
6. ❌ Bank API access (write operations)
7. ❌ Credit/debit memo creation (only suggest)
8. ❌ Payroll processing
9. ❌ Direct vendor payment
10. ❌ Cross-tenant financial data (Canon #8)
11. ❌ Skip ledger (Canon #17)
12. ❌ Standalone SKU (Canon #19)
13. ❌ Node.js APIs (Cloudflare Workers runtime)
14. ❌ Store financial PII beyond execution scope without encryption
15. ❌ Delete financial records before 7-year retention period

---

## 16. FILE STRUCTURE (Sprint A5)

```
AI-Finance-Ops-Assistant/
├── src/
│   ├── index.ts                          # Hono app entry
│   ├── handlers/
│   │   ├── execute.ts                    # POST /v1/execute
│   │   └── status.ts                     # GET /v1/status/:id
│   ├── llm/
│   │   ├── router.ts                     # Model-agnostic router
│   │   └── prompts/
│   │       ├── invoice-draft.ts         # Invoice generation prompt
│   │       ├── contract-check.ts        # Contract compliance prompt
│   │       ├── cashflow-label.ts        # Cashflow categorization prompt
│   │       └── anomaly-detect.ts        # Anomaly detection prompt
│   ├── tools/
│   │   ├── registry.ts                   # Tool allowlist enforcement
│   │   ├── jurnal_api_read.ts           # Jurnal.id API read
│   │   ├── xendit_read.ts              # Xendit API read
│   │   ├── email_draft.ts              # Payment reminder draft
│   │   ├── calendar_read.ts            # Tax deadline calendar
│   │   ├── calculator.ts               # Tax/sum calculations
│   │   └── anomaly_detector.ts         # Statistical anomaly detection
│   ├── tax/
│   │   ├── calendar.ts                   # Indonesia tax deadline engine
│   │   └── rates.ts                      # Current tax rates
│   ├── pii/
│   │   └── financial_sanitizer.ts       # Financial PII sanitization
│   ├── audit/
│   │   ├── enhanced_logger.ts           # SHA256 hash + R2 evidence
│   │   └── reconciliation.ts           # Monthly reconciliation check
│   ├── retention/
│   │   ├── archiver.ts                   # D1 → R2 archive (90 days)
│   │   └── cleaner.ts                    # 7-year retention enforcer
│   ├── auth/
│   │   └── jwt.ts                        # JWT validation
│   ├── ledger/
│   │   └── emit.ts                       # Enhanced governance emission
│   └── canon/
│       └── rules.ts                      # Canon check helpers
├── tests/
│   ├── execute.test.ts
│   ├── audit.test.ts                     # Enhanced audit trail tests
│   ├── tax-calendar.test.ts             # Tax deadline tests
│   ├── retention.test.ts                # 7-year retention tests
│   ├── pii.test.ts                       # Financial PII tests
│   ├── canon.test.ts
│   └── integration/
│       └── finance-flow.test.ts         # E2E: invoice draft → review → approve
├── migrations/
│   └── 0001_finance_core.sql            # Execution log + audit tables
├── BOUNDARIES.md
├── wrangler.jsonc
├── package.json
└── tsconfig.json
```

---

## 17. CANON COMPLIANCE

- [ ] Canon #1 — ALL actions require human approval (strictest enforcement)
- [ ] Canon #2 — No role collapse (W4 = finance ops only)
- [ ] Canon #6 — Layer isolation (no cross-layer logic)
- [ ] Canon #8 — Tenant isolation (strict financial data isolation)
- [ ] Canon #9 — Not sold standalone
- [ ] Canon #10 — Framework-agnostic tool integration
- [ ] Canon #12 — `main` = production
- [ ] Canon #16 — Payload, not SKU
- [ ] Canon #17 — Every execution logs to governance ledger (enhanced for financial)
- [ ] Canon #18 — Framework swappable
- [ ] Canon #19 — Worker never on invoice as line-item
- [ ] **UU PDP Indonesia** — Financial PII handled per regulation
- [ ] **UU Perpajakan** — 7-year data retention enforced
- [ ] **Enhanced audit** — SHA256 hash + R2 evidence for every execution

---

**Status:** 🔴 PLANNED v3.0 · Sprint A5 scaffold · HIGH RISK worker
**Dokumen ini:** `docs/ai-employee/boundaries/BOUNDARIES-ai-finance-ops-assistant.md` v3.0

> *"W4 adalah asisten, bukan akuntan. Tidak pernah tekan tombol 'transfer'. Tidak pernah tanda tangan. Layer 1 selalu final. 7 tahun data tersimpan."*
