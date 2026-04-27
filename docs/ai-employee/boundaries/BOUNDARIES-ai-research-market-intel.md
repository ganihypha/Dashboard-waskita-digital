# 🔒 BOUNDARIES — `AI-Research-Market-Intel` (W5 · Layer C-W · Worker · Ring 4 CORE)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 3.0 · 26 April 2026 (Deep Enhanced from v2.0 — Session 5)
**Dokumen induk:** ADR-016 · DOC 15 §5.5 · DOC 11 §3.5 · DOC 17 §W5

> *W5 Research adalah Ring 4 CORE (embedded di Produk I: Revenue Intelligence Chamber). Read-only worker — lowest risk, highest strategic value. Mata founder di pasar.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `AI-Research-Market-Intel` |
| URL GitHub | `github.com/ganihypha/AI-Research-Market-Intel` |
| Worker Role ID | `ai-research-op-v1` |
| Domain worker | `ai-research-market-intel.<zone>.workers.dev` |
| Layer | **L2.5-W** (Worker sub-layer under L3 Execution Graph) |
| Ring attachment | **Ring 4 CORE** (Produk I: Revenue Intelligence Chamber), payload Ring 5 (suite) |
| Status | 🔴 Empty (Sprint A6 scaffold) |
| Risk rating | **🟢 LOW** (read-only, public data only, no PII) |
| Deploy mode | **Cloudflare Workers** (no UI) |
| D1 binding | — (stateless, reads via API) |
| KV binding | Worker-local KV for digest cache (TTL 4h) + JWT replay prevention |
| R2 binding | Write evidence to SOP R2 via API |
| Queue binding | `GOVERNANCE_QUEUE` (producer) |
| Local dev port | `3005` |

---

## 2. WORKER MISSION

**Mission:** Competitor watch, market trend digest, buyer signal detection, industry report summarization, keyword tracking, pricing intelligence, TAM/SAM estimation.

**Core Value:** W5 adalah "mata founder di pasar" — mengumpulkan intelligence dari sumber publik, menganalisis pola, dan menyajikan actionable insights. Founder tidak perlu buka 20 tab browser setiap pagi.

**Output format:**
- Daily digest email (200-word summary, 3 key takeaways)
- Weekly deep report (markdown, 1500 words, charts-ready data)
- Competitor alert (real-time, markdown, severity-coded)
- Buyer signal report (per prospect, enriched with public data)
- Market sizing / TAM estimates (methodology + data sources)
- Industry trend briefing (monthly, sector-specific)
- Pricing intelligence (competitor pricing changes detected)

**Special Role:** Embedded as **Produk I** di webapp (Revenue Intelligence Chamber). Founder sees W5 output directly in Copilot (W7) dashboard morning brief.

---

## 3. CALLER REPOS

| Caller | Context | JWT `iss` | Mode |
|---|---|---|---|
| `webapp` | Ring 4 CORE (Produk I) — direct integration | `webapp` | Standard |
| `Sovereign-ecosystem` (Tower) | Ring 4 Tower dispatch | `tower` | Standard |
| `Sovereign-os-platform` | Ring 5 enterprise suite | `sop` | Standard |

**FORBIDDEN callers:**
- ❌ `Lane-eco-budget-control-system` (R3 doesn't include Research — Canon #16)
- ❌ Direct user / browser (Canon #19)
- ❌ Other workers (Canon #6 — no worker-to-worker direct call)

**Why not Ring 3:** Research Intelligence adalah premium value — positioning sebagai Ring 4 CORE differentiator. Jika Ring 3 butuh research, upgrade ke Ring 4.

---

## 4. PRICING (Canon #19)

| Ring | Pricing | Note |
|---|---|---|
| Ring 4 | +**Rp 3 jt/mo** (core Produk I) | **Highest per-worker add-on** — premium intelligence |
| Ring 5 | **Included** | Enterprise suite |

**FORBIDDEN:** Standalone SKU. Research tidak dijual di luar Ring 4/5.

---

## 5. TOOLS

### 5.1. Allowed (ALL READ-ONLY / PUBLIC DATA)

| Tool | Purpose | Cost/call | Limit/day |
|---|---|---|---|
| `web_search` (Serper) | Search public web for market data | ~$0.005 | 100 |
| `rss_feed` | Monitor industry RSS feeds | $0 | No limit |
| `google_alerts_proxy` | Track brand/keyword mentions | $0 | 50 |
| `linkedin_scrape_limited` | Public company/profile data only | ~$0.01 | 20 |
| `llm_call` | Analysis, summarization, pattern detection | ~$0.03-0.10 | Budget-gated |
| `news_api` | Structured news data | ~$0.001 | 200 |
| `crunchbase_api_read` | Startup/funding data (if subscribed) | ~$0.005 | 50 |
| `similarweb_api_read` | Traffic estimates (if subscribed) | ~$0.01 | 30 |

### 5.2. Forbidden (STRICT ETHICAL BOUNDARIES)

| Tool | Reason | Severity |
|---|---|---|
| `paywall_scrape` | Copyright violation (Canon #13) | 🔴 CRITICAL |
| `personal_pii_collection` | Privacy violation (PDP UU/2022) | 🔴 CRITICAL |
| `phishing_pretend_identity` | Ethics — never impersonate | 🔴 CRITICAL |
| `competitor_sabotage` | Business ethics | 🔴 CRITICAL |
| `social_media_post` | Not research scope (Canon #2) | 🟡 HIGH |
| `negative_seo` | Anti-competitive + illegal | 🔴 CRITICAL |
| `dark_web_access` | Security risk + legal | 🔴 CRITICAL |
| `employee_data_scrape` | Privacy violation | 🔴 CRITICAL |

---

## 6. BUDGET

| Period | Limit |
|---|---|
| Daily | **$3.00** |
| Monthly | **$90.00** |
| Token rate limit | 200k tokens/day per tenant |

**Budget justification:** Higher than W6 QA ($2/day) because web search + LLM analysis for market data requires more API calls.

---

## 7. APPROVAL GATES

| Action | Gate | Rationale |
|---|---|---|
| Daily digest (read-only summary) | `auto_ok` | Informational, internal to founder |
| Weekly report | `auto_ok` | Read-only analysis for founder |
| Competitor alert | `auto_ok` | Time-sensitive, auto-deliver |
| Buyer signal report | `auto_ok` | Internal use for SDR/Sales prep |
| **External publish/share of research** | `require_human` | Founder must approve external sharing |
| **Market sizing shared with client** | `require_human` | Commercial-sensitive data |

---

## 8. KPI

| KPI | Target | Measurement |
|---|---|---|
| Digests per week | ≥ 7 (daily) | Count completed digest tasks |
| Competitor alerts per week | ≥ 5 | Count competitor_alert outputs |
| Signal accuracy (founder feedback) | ≥ 70% | Founder marks "useful" vs "noise" |
| Report turnaround | < 2 hours | From trigger to delivery |
| Source diversity | ≥ 3 sources per report | Count unique data sources cited |
| Data freshness | < 24h | Age of most recent data point in digest |

---

## 9. DATA SOURCING ETHICS & COMPLIANCE

### 9.1. Source Categorization

| Category | Examples | Policy |
|---|---|---|
| **Public web** | Company websites, press releases, SEC filings | ✅ Unrestricted |
| **Licensed data** | Crunchbase, SimilarWeb (if subscribed) | ✅ Within license terms |
| **Social media (public)** | Public LinkedIn posts, Twitter/X | ✅ Public only, no scraping DMs |
| **News (open)** | Free news sites, RSS feeds | ✅ With attribution |
| **Paywalled** | WSJ, Bloomberg Terminal, FT | ❌ FORBIDDEN (Canon #13) |
| **Personal/PII** | Individual data not publicly shared | ❌ FORBIDDEN (UU PDP) |
| **Competitor internal** | Leaked docs, employee gossip | ❌ FORBIDDEN (business ethics) |

### 9.2. Citation Requirements

Setiap output W5 WAJIB menyertakan:
- Source URL atau nama sumber
- Tanggal akses
- Disclaimer: "Data berdasarkan sumber publik. Akurasi tidak dijamin."

---

## 10. FILE STRUCTURE (Sprint A6 target)

```
AI-Research-Market-Intel/
├── src/
│   ├── index.ts
│   ├── routes/
│   │   ├── execute.ts
│   │   ├── health.ts
│   │   └── status.ts
│   ├── agent/
│   │   ├── tools/
│   │   │   ├── web-search.ts
│   │   │   ├── rss-reader.ts
│   │   │   ├── news-api.ts
│   │   │   └── linkedin-public.ts
│   │   ├── tasks/
│   │   │   ├── daily-digest.ts
│   │   │   ├── weekly-report.ts
│   │   │   ├── competitor-alert.ts
│   │   │   ├── buyer-signal.ts
│   │   │   └── market-sizing.ts
│   │   └── prompts/
│   │       └── system.ts
│   ├── canon/
│   │   └── rules.ts
│   └── lib/
│       ├── jwt.ts
│       ├── budget.ts
│       ├── ledger.ts
│       └── citation.ts
├── tests/
├── BOUNDARIES.md
├── CHANGELOG.md
├── README.md
├── package.json
├── wrangler.jsonc
└── .github/workflows/test.yml
```

---

## 11. INTEGRATION MAP

```
   ┌────────────────────────────┐
   │ webapp (R4 CORE Produk I)  │
   │ Tower / SOP (dispatch)     │
   └──────────┬─────────────────┘
              │ JWT signed
   ┌──────────▼─────────────────┐
   │ W5 Research Market Intel   │
   │ POST /v1/execute           │
   └──────────┬─────────────────┘
              │ reads from (public):
   ┌──────────┼──────────┬──────────┐
   │          │          │          │
┌──▼───┐ ┌───▼────┐ ┌───▼────┐ ┌──▼──────┐
│Serper│ │News API│ │RSS     │ │LinkedIn │
│Search│ │        │ │Feeds   │ │(public) │
└──────┘ └────────┘ └────────┘ └─────────┘
              │
   ┌──────────▼─────────────────┐
   │ Output → webapp dashboard  │
   │ + W7 Copilot morning brief │
   │ + GOVERNANCE_QUEUE (emit)  │
   └────────────────────────────┘
```

---

## 12. FORBIDDEN ACTIONS

1. ❌ Paywall scraping (copyright violation)
2. ❌ Personal PII collection (UU PDP)
3. ❌ Competitor sabotage / negative SEO
4. ❌ Phishing / impersonation
5. ❌ Publishing research externally without founder approval
6. ❌ Cross-tenant data access (Canon #8)
7. ❌ Skip ledger (Canon #17)
8. ❌ Standalone SKU (Canon #19)
9. ❌ Dark web monitoring
10. ❌ Employee data scraping
11. ❌ Fabricating data or market numbers
12. ❌ Accessing competitor non-public systems

---

## 13. CANON COMPLIANCE

- [x] Canon #1 — Human gate on external-facing outputs
- [x] Canon #2 — Research only, no growth/SDR/support/finance overlap
- [x] Canon #6 — Layer isolation (read-only from public sources)
- [x] Canon #8 — Tenant isolation (research scoped per tenant keywords)
- [x] Canon #9 — Ring 4 CORE / Ring 5, not standalone
- [x] Canon #12 — Human gate on external sharing
- [x] Canon #13 — Source citation mandatory
- [x] Canon #16 — Payload (Produk I component), not product
- [x] Canon #17 — Every research action logs to ledger
- [x] Canon #18 — Framework commodity (Hono + direct LLM)
- [x] Canon #19 — JWT-only access, not standalone

---

**Status:** 🔴 PLANNED v3.0 · Sprint A6 scaffold
**Dokumen ini:** `docs/ai-employee/boundaries/BOUNDARIES-ai-research-market-intel.md` v3.0

---

> *"W5 adalah mata founder. Membaca pasar, bukan menyerangnya. Data publik, analisis cerdas, keputusan manusia."*
