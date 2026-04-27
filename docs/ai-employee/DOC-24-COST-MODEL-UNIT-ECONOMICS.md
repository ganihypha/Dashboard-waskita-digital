# 💰 DOC 24 — COST MODEL & UNIT ECONOMICS · 7 AI EMPLOYEE WORKERS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 26 April 2026 · Session 5
**Basis:** DOC 05 Offering Ring · DOC 08 Estimate · DOC 15 §13 · EXEC-SUMMARY §Biaya

> *Model biaya terpadu: LLM cost per worker, infra cost per fase, unit economics per Ring, break-even analysis, cost attribution formula — agar founder tahu margin sebenarnya.*

---

## 📑 DAFTAR ISI

1. Cost Architecture Overview
2. LLM Cost per Worker (Detailed)
3. Infrastructure Cost per Fase
4. Unit Economics per Ring
5. Break-Even Analysis per Ring
6. Cost Attribution Formula
7. Budget Monitoring & Alerts
8. Cost Optimization Strategies
9. Pricing vs Cost Sensitivity
10. Monthly Financial Dashboard

---

## 1. COST ARCHITECTURE OVERVIEW

### 1.1. Cost Stack (3 Layers)

```
┌─────────────────────────────────────────────────────────┐
│  LAYER 1: LLM API COST (Variable — 70% of total cost)   │
│  OpenAI gpt-4o-mini: $0.15/1M in, $0.60/1M out          │
│  OpenAI gpt-4o: $2.50/1M in, $10.00/1M out              │
│  Anthropic Claude Haiku: $0.25/1M in, $1.25/1M out      │
│  Anthropic Claude Sonnet: $3.00/1M in, $15.00/1M out    │
├─────────────────────────────────────────────────────────┤
│  LAYER 2: TOOL API COST (Variable — 20%)                 │
│  Serper (web search): $0.005–0.01/call                   │
│  News API: $0.001/call                                   │
│  LinkedIn proxy: $0.01/call                              │
│  Others: mostly $0                                       │
├─────────────────────────────────────────────────────────┤
│  LAYER 3: INFRASTRUCTURE (Fixed/Step — 10%)              │
│  Cloudflare Workers: $0 (F2), $5/mo (F3+)               │
│  D1 Database: $0 (F2), $5/mo (F3+ if > 5GB)             │
│  R2 Storage: $0 (F2), $0.015/GB/mo (F3+)                │
│  Sentry: $0 (F2), $26/mo (F3+)                          │
│  Domain: $0 (pages.dev free), $12/year (custom)          │
└─────────────────────────────────────────────────────────┘
```

### 1.2. Key Insight

> **LLM cost = 70%+ of total.** Infrastruktur hampir $0 di F2. Margin ditentukan oleh efisiensi prompt engineering dan model selection, bukan infra scaling.

---

## 2. LLM COST PER WORKER (DETAILED)

### 2.1. Base Model Cost (F2: gpt-4o-mini default)

| Worker | Avg Tokens In | Avg Tokens Out | Cost/Execution | Executions/Day | Daily Cost |
|---|---|---|---|---|---|
| W1 Growth | 1,500 | 3,000 | $0.0020 | 3-5 | **$0.006–0.010** |
| W2 SDR | 1,200 | 2,000 | $0.0014 | 5-10 | **$0.007–0.014** |
| W3 Support | 800 | 1,500 | $0.0010 | 10-20 | **$0.010–0.020** |
| W4 Finance | 2,000 | 3,500 | $0.0024 | 2-5 | **$0.005–0.012** |
| W5 Research | 2,500 | 4,000 | $0.0028 | 3-7 | **$0.008–0.020** |
| W6 QA | 1,800 | 2,500 | $0.0018 | 2-5 | **$0.004–0.009** |
| W7 Copilot | 5,000 | 3,000 | $0.0026 | 5-10 | **$0.013–0.026** |

### 2.2. Total LLM Cost per Tenant per Day

| Scenario | Workers Active | LLM Cost/Day | LLM Cost/Month |
|---|---|---|---|
| **Ring 3 Minimal** | W1 only | $0.01 | **$0.30** |
| **Ring 3 Standard** | W1 + W2 | $0.02 | **$0.60** |
| **Ring 3 Full** | W1 + W2 + W3 | $0.04 | **$1.20** |
| **Ring 4 Founder** | W1+W2+W3+W5+W7 | $0.07 | **$2.10** |
| **Ring 5 Enterprise** | All 7 workers | $0.10 | **$3.00** |

### 2.3. Tool API Cost (Additional)

| Tool | Cost/Call | Avg Calls/Day (R5) | Daily Cost |
|---|---|---|---|
| Serper web search | $0.005 | 30 | $0.15 |
| News API | $0.001 | 20 | $0.02 |
| LinkedIn proxy | $0.01 | 10 | $0.10 |
| **Total tools** | | | **$0.27** |

---

## 3. INFRASTRUCTURE COST PER FASE

| Service | F2 (Jul-Sep 2026) | F3 (Oct 2026-Jan 2027) | F4+ (Feb 2027+) |
|---|---|---|---|
| Cloudflare Workers | **$0** (100k req/day free) | **$5/mo** (10M req/mo) | **$5/mo** |
| Cloudflare D1 | **$0** (5GB free) | **$5/mo** (if > 5GB) | **$5/mo** |
| Cloudflare R2 | **$0** (10GB free) | **$0.015/GB** (if > 10GB) | **~$2/mo** |
| Cloudflare KV | **$0** (100k reads/day) | **$0** | **$5/mo** (if > 1M reads) |
| Cloudflare Queues | N/A (direct HTTP F2) | **$0.40/M messages** | **~$1/mo** |
| Sentry | **$0** (5k events/mo) | **$26/mo** (50k events) | **$26/mo** |
| Domain (custom) | **$0** (pages.dev free) | **$12/year** | **$12/year** |
| **TOTAL INFRA** | **$0/mo** | **~$37/mo** | **~$44/mo** |

### 3.1. Infra Cost as % of Revenue

| Ring | Monthly Revenue | Infra Cost | Infra % | Interpretation |
|---|---|---|---|---|
| Ring 3 (1 tenant) | Rp 8,5 jt (~$530) | $0-37 | **0-7%** | Negligible |
| Ring 4 (1 tenant) | Rp 12 jt (~$750) | $5-37 | **0.7-5%** | Negligible |
| Ring 5 (1 tenant) | Rp 40 jt (~$2,500) | $10-44 | **0.4-1.8%** | Insignificant |

---

## 4. UNIT ECONOMICS PER RING

### 4.1. Ring 3 — Lane Control Pack + AI Workers

| Item | Amount |
|---|---|
| **Revenue** | Rp 25 jt setup + Rp 8,5 jt/mo recurring |
| **LLM Cost** (3 workers active) | ~$1.20/mo (Rp 19.000/mo) |
| **Tool API Cost** | ~$5/mo (Rp 80.000/mo) |
| **Infra Cost** | $0-37/mo (Rp 0-590.000/mo) |
| **Total Variable Cost** | **Rp ~690.000/mo** (max) |
| **Gross Margin** | **Rp 7,81 jt/mo = 91.9%** |

### 4.2. Ring 4 — Founder Command Center

| Item | Amount |
|---|---|
| **Revenue** | Rp 50 jt setup + Rp 12 jt/mo recurring |
| **LLM Cost** (5 workers active) | ~$2.10/mo (Rp 33.000/mo) |
| **Tool API Cost** | ~$8/mo (Rp 128.000/mo) |
| **Infra Cost** | $5-37/mo (Rp 80.000-590.000/mo) |
| **Total Variable Cost** | **Rp ~751.000/mo** (max) |
| **Gross Margin** | **Rp 11,25 jt/mo = 93.7%** |

### 4.3. Ring 5 — Enterprise Governance + Workforce Suite

| Item | Amount |
|---|---|
| **Revenue** | Rp 150 jt setup + Rp 40 jt/mo recurring |
| **LLM Cost** (all 7 workers) | ~$3.00/mo (Rp 48.000/mo) |
| **Tool API Cost** | ~$10/mo (Rp 160.000/mo) |
| **Infra Cost** | $10-44/mo (Rp 160.000-700.000/mo) |
| **Total Variable Cost** | **Rp ~908.000/mo** (max) |
| **Gross Margin** | **Rp 39,1 jt/mo = 97.7%** |

### 4.4. Margin Summary

| Ring | Revenue/mo | Total Cost/mo | Gross Margin | Margin % |
|---|---|---|---|---|
| Ring 3 | Rp 8,5 jt | Rp 690k | Rp 7,81 jt | **91.9%** |
| Ring 4 | Rp 12 jt | Rp 751k | Rp 11,25 jt | **93.7%** |
| Ring 5 | Rp 40 jt | Rp 908k | Rp 39,1 jt | **97.7%** |

> **Insight:** Margin Executive Summary v1.0 yang menyebut 62-70% SALAH — itu menghitung LLM cost yang terlalu tinggi (menggunakan gpt-4o pricing, bukan gpt-4o-mini). Dengan gpt-4o-mini (F2 default), margin sebenarnya **90%+**.

---

## 5. BREAK-EVEN ANALYSIS

### 5.1. Founder Time Cost (Opportunity Cost)

| Activity | Hours/Week | Hourly Rate (est) | Weekly Cost |
|---|---|---|---|
| AI system oversight | 3h | Rp 500k/h | Rp 1,5 jt |
| Client management | 5h | Rp 500k/h | Rp 2,5 jt |
| Sales + marketing | 4h | Rp 500k/h | Rp 2,0 jt |
| **Total founder time** | **12h** | | **Rp 6,0 jt/week** |

### 5.2. Break-Even per Ring

| Ring | Monthly Revenue | Monthly Cost (all-in) | Months to Break-Even (from setup fee) |
|---|---|---|---|
| Ring 3 | Rp 8,5 jt | Rp 690k | **Setup Rp 25jt / margin Rp 7,81jt = 3.2 months** |
| Ring 4 | Rp 12 jt | Rp 751k | **Setup Rp 50jt / margin Rp 11,25jt = 4.4 months** |
| Ring 5 | Rp 40 jt | Rp 908k | **Setup Rp 150jt / margin Rp 39,1jt = 3.8 months** |

---

## 6. COST ATTRIBUTION FORMULA

### 6.1. Per-Execution Cost

```
execution_cost = llm_cost + tool_cost + (infra_cost_daily / daily_execution_count)

Where:
  llm_cost = (tokens_in × model_price_in) + (tokens_out × model_price_out)
  tool_cost = Σ(tool_calls × tool_price_per_call)
  infra_cost_daily = total_monthly_infra / 30
```

### 6.2. Per-Tenant Monthly Cost

```sql
-- D1 query for monthly cost per tenant
SELECT
  tenant_id,
  SUM(cost_usd) as total_cost_usd,
  SUM(cost_usd) * 16000 as total_cost_idr,  -- approx exchange rate
  COUNT(*) as total_executions,
  AVG(cost_usd) as avg_cost_per_execution,
  (SELECT pricing_idr FROM pricing_table WHERE ring = tenants.ring) as monthly_revenue_idr,
  (SELECT pricing_idr FROM pricing_table WHERE ring = tenants.ring) - (SUM(cost_usd) * 16000) as gross_margin_idr
FROM budget_usage
JOIN tenants ON budget_usage.tenant_id = tenants.id
WHERE usage_date BETWEEN date('now', 'start of month') AND date('now')
GROUP BY tenant_id;
```

---

## 7. BUDGET MONITORING & ALERTS

### 7.1. Alert Thresholds

| Level | Condition | Action |
|---|---|---|
| 🟢 Normal | Cost < 50% of budget | No action |
| 🟡 Watch | Cost 50-85% of budget | Dashboard warning |
| 🟠 High | Cost 85-100% of budget | Slack alert + founder push |
| 🔴 Critical | Cost > 100% of budget | **Auto-pause worker** |
| ⚫ Emergency | Cost > 200% of budget | **Kill switch all workers** |

### 7.2. Daily Budget Check (Pseudo-code)

```typescript
async function checkBudgetHealth(env: Env, roleId: string, tenantId: string) {
  const usage = await getDailyUsage(env, roleId, tenantId)
  const limit = await getDailyLimit(env, roleId)
  const pct = (usage / limit) * 100

  if (pct >= 200) return { status: 'emergency', action: 'kill_switch' }
  if (pct >= 100) return { status: 'critical', action: 'pause_worker' }
  if (pct >= 85)  return { status: 'high', action: 'alert_founder' }
  if (pct >= 50)  return { status: 'watch', action: 'dashboard_warning' }
  return { status: 'normal', action: 'none' }
}
```

---

## 8. COST OPTIMIZATION STRATEGIES

| Strategy | Savings | Fase | Effort |
|---|---|---|---|
| Use gpt-4o-mini instead of gpt-4o | **80%** LLM cost | F2 | Already default |
| Cache common search results in KV (TTL 4h) | 30-50% tool cost | F2 | Low |
| Batch similar requests (W1: multiple variants in 1 call) | 20-30% LLM cost | F2 | Medium |
| Prompt compression (shorter system prompts) | 10-15% LLM cost | F3 | Medium |
| Fallback to Anthropic Haiku for simple tasks | 40% LLM cost | F3 | Low |
| Durable Objects for stateful workflows (avoid re-reads) | 15% overall | F4+ | High |

---

## 9. PRICING VS COST SENSITIVITY

### 9.1. What If LLM Prices Change?

| Scenario | Impact on Ring 3 Margin | Impact on Ring 5 Margin |
|---|---|---|
| LLM price **doubles** (2×) | Margin drops 91.9% → 91.8% | 97.7% → 97.6% |
| LLM price **10×** (unlikely) | Margin drops 91.9% → 89.1% | 97.7% → 96.4% |
| LLM price **halves** (0.5×) | Margin up 91.9% → 92.0% | 97.7% → 97.8% |

> **Conclusion:** Margin hampir tidak sensitif terhadap LLM price changes karena cost base sangat rendah relatif terhadap pricing. Bahkan jika LLM cost naik 10×, margin tetap >89%.

---

## 10. MONTHLY FINANCIAL DASHBOARD

### 10.1. Template View

```
┌─────────────────────────────────────────────────────────┐
│  💰 MONTHLY FINANCIAL DASHBOARD — Apr 2026               │
├─────────────────────────────────────────────────────────┤
│  📊 REVENUE                                               │
│  Total MRR:         Rp 20,5 jt (Ring 3: 8,5 + Ring 4: 12)│
│  Setup fees (YTD):  Rp 75 jt                              │
│                                                           │
│  💸 COST BREAKDOWN                                         │
│  LLM API:      $4.20 (Rp 67k)   ████░░░░░░ 47%          │
│  Tool APIs:    $3.10 (Rp 50k)   ███░░░░░░░ 35%          │
│  Infra:        $0.00 (Rp 0k)    ░░░░░░░░░░  0%          │
│  Sentry:       $0.00 (Rp 0k)    ░░░░░░░░░░  0%          │
│  Domain:       $1.00 (Rp 16k)   █░░░░░░░░░ 11%          │
│  TOTAL:        $8.30 (Rp 133k)                           │
│                                                           │
│  📈 UNIT ECONOMICS                                         │
│  Gross Margin:     Rp 20,37 jt (99.3%)                   │
│  Per-Tenant (R3):  Rp 7,81 jt margin                     │
│  Per-Tenant (R4):  Rp 11,25 jt margin                    │
│  Break-even:       R3: month 3.2 | R4: month 4.4         │
│                                                           │
│  🔥 COST HOTSPOTS                                          │
│  W7 Copilot:  $1.80/mo (highest — cross-layer reads)     │
│  W5 Research: $1.40/mo (second — many search calls)       │
│  W1 Growth:   $0.80/mo (third — long content generation)  │
└─────────────────────────────────────────────────────────┘
```

---

**Status:** 🆕 v1.0 · 26 April 2026 · Session 5
**Dokumen ini:** `docs/ai-employee/DOC-24-COST-MODEL-UNIT-ECONOMICS.md`

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Margin 90%+ bukan kebetulan. Itu desain. LLM cost = noise. Value = Canon Laws + Governance.*
