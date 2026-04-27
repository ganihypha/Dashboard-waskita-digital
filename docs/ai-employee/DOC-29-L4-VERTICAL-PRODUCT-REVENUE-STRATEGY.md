# 🏪 DOC 29 — L4 VERTICAL PRODUCT · REVENUE STRATEGY & ACCELERATION

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi Dokumen:** 1.0 · 26 April 2026 · Session 9
**Basis:** DOC 05 Offering Ring · DOC 06 Repo Hierarchy · DOC 14 Sales Playbook · DOC 27 MVR Strategy · BOUNDARIES-pre-barber-and-coffee v1.0

> *"L4 Vertical Product = fast cash Ring 1 + distribution Ring 2. Produk J (Barber+Coffee) sudah LIVE. Dokumen ini menjawab: bagaimana menghasilkan revenue PERTAMA dari L4 products — PARALEL dengan AI Employee build — dan meng-scale ke FashionKas, ResellerKas, dan White-Label Builder."*

---

## 📑 DAFTAR ISI

1. Executive Summary — L4 Revenue Opportunity
2. Current State: pre-barber-and-coffee Analysis
3. Gap Analysis L4 Products
4. Revenue Pathway: Ring 1 → Ring 2
5. Product J Enhancement Roadmap (Barber+Coffee)
6. Product N: FashionKas Fork Strategy
7. Product O: ResellerKas Fork Strategy
8. sovereign-vertical-wl-builder: White-Label Engine
9. L4 Pricing Deep-Dive
10. Sales Playbook L4 (Ring 1)
11. Technical Implementation Plan
12. L4 Revenue Projection
13. Founder Action Checklist

---

## 1. EXECUTIVE SUMMARY — L4 REVENUE OPPORTUNITY

```
╔══════════════════════════════════════════════════════════════════════╗
║  L4 VERTICAL PRODUCT — THE OVERLOOKED REVENUE MACHINE               ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  STATUS:                                                             ║
║  ├── Product J (Barber+Coffee): ✅ LIVE · 8 files · 2000+ LOC      ║
║  ├── Product N (FashionKas):    🔲 NOT STARTED · Fase 3 plan       ║
║  ├── Product O (ResellerKas):   🔲 NOT STARTED · Fase 3 plan       ║
║  └── WL Builder:                🔲 NOT STARTED · Fase 2 plan       ║
║                                                                      ║
║  MISSED OPPORTUNITY:                                                 ║
║  DOC 27 merekomendasikan Ring 7 → Ring 3 → Ring 4 revenue pathway.  ║
║  Tapi L4 (Ring 1) sudah punya produk LIVE yang bisa dijual          ║
║  SEKARANG tanpa engineering tambahan signifikan.                     ║
║                                                                      ║
║  REVENUE POTENTIAL (Ring 1, NO NEW CODE):                            ║
║  ├── Product J as-is: Rp 3-7,5 jt setup × 3-5 klien = Rp 9-37 jt ║
║  ├── + Monthly: 3 klien × Rp 500 rb/mo = Rp 1,5 jt/mo            ║
║  ├── + FashionKas fork (8h): unlock fashion UMKM segment           ║
║  ├── + ResellerKas fork (8h): unlock reseller segment              ║
║  └── TOTAL 6-month L4 potential: Rp 40-80 jt cumulative            ║
║                                                                      ║
║  RECOMMENDATION:                                                     ║
║  Add L4 as PARALLEL revenue stream alongside Ring 7 advisory.       ║
║  Revenue pathway becomes: Ring 7 + Ring 1 (L4) → Ring 3 → Ring 4   ║
╚══════════════════════════════════════════════════════════════════════╝
```

**Bottom line:** Product J sudah LIVE dan bisa dijual HARI INI. Setiap tambah sektor (fashion, reseller) = 8 jam fork + revenue stream baru. L4 adalah "fast cash factory" yang paralel dengan Ring 7 advisory.

---

## 2. CURRENT STATE: pre-barber-and-coffee ANALYSIS

### 2.1. Repository Deep Dive (GitHub cloned 26 Apr 2026)

| Metric | Value |
|---|---|
| Repo | `github.com/ganihypha/pre-barber-and-coffee` |
| Files | 8 (src/index.tsx = 2000+ lines) |
| Domain | `barber-coffee-pwt.pages.dev` ✅ LIVE |
| Tech | Hono + Vite + Tailwind CDN + Chart.js CDN |
| Architecture | Single-page application, client-side only |
| Storage | localStorage (Fase 0), D1 planned Fase 2 |
| State | ✅ v1.0.0 — functional, polished UI |

### 2.2. Feature Inventory (dari source code analysis)

| Feature | Status | Quality |
|---|---|---|
| 3-Scenario selector (Hemat/Realistis/Strategis) | ✅ | Professional |
| Big 4 KPI Cards (Modal, OPEX, BEP) | ✅ | Polished |
| Interactive RAB Modal Awal (7 line items) | ✅ | Detailed |
| OPEX Breakdown + Gaji Detail | ✅ | With BPJS calc |
| BEP Simulator (5 sliders, real-time calc) | ✅ | Interactive |
| 24-month cashflow projection chart | ✅ | Chart.js |
| Menu & Pricing recommendations | ✅ | Market benchmarks |
| Risk Analysis (SWOT + 6 risks + mitigation) | ✅ | Comprehensive |
| Sumber Modal (KUR, Partnership, etc.) | ✅ | With KUR simulation |
| Custom Calculator (user inputs) | ✅ | Exportable JSON |
| Location Analysis (3 zones Purwokerto) | ✅ | With sewa benchmarks |
| Timeline Buka (5-phase, 5-month) | ✅ | Actionable |
| Checklist sebelum buka | ✅ | 18 items |
| Print / PDF export | ✅ | Print-ready CSS |
| Sticky summary bar | ✅ | Professional UX |
| Mobile responsive | ✅ | Tailwind-based |

### 2.3. Strengths Assessment

1. **Production-ready UI** — dark glassmorphism theme, professional charts, mobile responsive.
2. **Data-driven** — real Purwokerto 2026 benchmarks (UMK, tarif listrik, sewa ruko, BPJS rates).
3. **Interactive value** — sliders, real-time calculations, multiple scenarios = high engagement.
4. **Self-contained** — single HTML page, no backend dependency, instant load.
5. **Export capability** — JSON export + Print/PDF = deliverable for clients.

### 2.4. Weaknesses & Enhancement Opportunities

| # | Weakness | Impact | Fix Effort |
|---|---|---|---|
| 1 | Purwokerto-specific only — not configurable per kota | Cannot sell to non-Purwokerto UMKM | 6h (parameterize city data) |
| 2 | No authentication/login | Cannot track client usage | 2h (magic-link Fase 2) |
| 3 | No D1 persistence | Client data lost if clear localStorage | 4h (localStorage → D1 sync) |
| 4 | No multi-tenant | Each client gets same dashboard | 4h (tenant_id + custom data) |
| 5 | No CTA/branding | No "Powered by Sovereign" or upsell path | 1h (add footer CTA) |
| 6 | Single sector (barber+coffee) | Limits market to 1 niche | 8h per fork (see §6-7) |
| 7 | No analytics | Cannot measure client engagement | 2h (PostHog event tracking) |

---

## 3. GAP ANALYSIS L4 PRODUCTS

### 3.1. What's Missing in Docs (Session 1-8 Blind Spots)

| # | Gap | Severity | Why It Matters |
|---|---|---|---|
| 1 | **No L4 revenue strategy document** | 🔴 CRITICAL | DOC 27 MVR skips Ring 1 entirely — jumps from Ring 7 to Ring 3 |
| 2 | **No fork playbook** (N/O) | 🔴 HIGH | FashionKas/ResellerKas are "Fase 3" — but fork is trivially easy NOW |
| 3 | **No L4 sales script** | 🟡 MED | DOC 14 only covers Paket 1-4 (Ring 3-5), not Ring 1 standalone |
| 4 | **BOUNDARIES-pre-barber-and-coffee still v1.0** | 🟡 MED | Missing: file structure, real source analysis, revenue potential |
| 5 | **No WL Builder boundary doc** | 🟡 MED | `sovereign-vertical-wl-builder` planned but no detailed BOUNDARIES |
| 6 | **Ring 1 pricing not tested** | 🟡 MED | DOC 05 says Rp 3-7,5 jt setup — but no validation with real prospects |
| 7 | **No L4 fork technical spec** | 🟡 MED | How exactly to fork BC to FashionKas? No step-by-step guide |

### 3.2. Revenue Impact of Fixing Gaps

**If founder adds L4 Ring 1 sales PARALLEL with Ring 7 advisory:**

```
Ring 7 (Advisory):     Rp  5 jt/mo (DOC 27)
Ring 1 (L4 Vertical):  Rp  2-4 jt/mo (3 klien × Rp 500-1000 rb)
+ Setup fees:           Rp 15-25 jt (3 klien × Rp 5-7,5 jt)

Combined first 3 months: Rp 30-40 jt
vs DOC 27 estimate (Ring 7 only): Rp 15-20 jt

DELTA: +Rp 15-20 jt revenue in first 90 days!
```

---

## 4. REVENUE PATHWAY: Ring 1 → Ring 2

### 4.1. Updated Revenue Pathway (Ring 7 + Ring 1 Parallel)

```
TODAY (26 Apr 2026)
│
├── MAY (Week 1-4):
│   ├── Sign ADR-016 OPSI A
│   ├── Ring 7 advisory prospecting (DOC 27)
│   ├── Ring 1: Sell Product J AS-IS to 1-2 UMKM Purwokerto
│   │   ↳ Revenue: Rp 5-7,5 jt setup × 1-2 = Rp 5-15 jt
│   └── 💰 FIRST RUPIAH from L4 (Barber+Coffee dashboard)
│
├── JUN (Week 5-8):
│   ├── Ring 7 first retainer signed
│   ├── Ring 1: Fork → FashionKas (Product N) — 8h effort
│   ├── Ring 1: Sell FashionKas to 1-2 fashion UMKM
│   └── Revenue: Rp 5-15 jt (setup) + Rp 1,5-3 jt/mo (MRR)
│
├── JUL (Week 9-12):
│   ├── Sprint A1 scaffold + Sprint A2 W1 Growth MVP
│   ├── Ring 1: Fork → ResellerKas (Product O) — 8h effort
│   ├── Ring 1: Sell ResellerKas to 1-2 reseller UMKM
│   ├── Ring 2: White-Label interest from 1 agency
│   └── Revenue: Rp 5-15 jt (setup) + Rp 3-5 jt/mo (MRR)
│
├── AUG-SEP (Week 13-20):
│   ├── Ring 3 first close (DOC 27)
│   ├── Ring 2: WL Builder MVP scaffold
│   ├── Ring 2: Pitch white-label to 1-2 agencies
│   └── 🎯 L4 Portfolio: 3 sektor × 2-3 klien = 6-9 klien total
│
└── DEC 2026: L4 CONTRIBUTION
    ├── Ring 1 MRR: ~Rp 4,5-9 jt (6-9 klien × Rp 500-1000 rb)
    ├── Ring 1 Setup cumulative: ~Rp 30-67 jt
    ├── Ring 2 (if WL): +Rp 10-25 jt setup per agency
    └── L4 TOTAL: Rp 55-120 jt cumulative (vs DOC 27 projected 0)
```

### 4.2. Why This Changes Everything

| Metric | DOC 27 (Ring 7 only first) | DOC 29 (Ring 7 + Ring 1) |
|---|---|---|
| First revenue | Jun 2026 (Ring 7 retainer) | **Mei 2026** (L4 setup fee) |
| Revenue months 1-3 | Rp 15-20 jt | **Rp 30-40 jt** |
| Code effort | 0h (advisory) | 16h (2 forks) |
| Market segments | 1 (advisory clients) | **4+** (barber, coffee, fashion, reseller) |
| Client count month 6 | 1-2 | **8-12** (L4 + Ring 7) |

---

## 5. PRODUCT J ENHANCEMENT ROADMAP (Barber+Coffee)

### 5.1. Immediate Enhancements (Before First Sale — 4h total)

| Enhancement | Effort | Revenue Impact |
|---|---|---|
| Add "Powered by Sovereign Workforce OS" footer + CTA | 0.5h | Brand awareness |
| Add city parameter: support Purwokerto, Jakarta, Surabaya, Bandung | 2h | 4× market size |
| Add custom branding option (client logo, colors) | 1h | White-label readiness |
| Add simple analytics ping (PostHog) | 0.5h | Usage data |

### 5.2. Fase 2 Enhancements (After 3 clients — 20h total)

| Enhancement | Effort | Revenue Impact |
|---|---|---|
| D1 database sync (save client data) | 4h | Multi-device, data persistence |
| Magic-link auth (Resend) | 2h | Client login, data security |
| Tenant isolation (multi-client D1) | 4h | Scale to 50+ clients |
| PDF report auto-generation | 4h | Deliverable for clients |
| WhatsApp share button | 1h | Viral distribution |
| Weekly email digest | 3h | Retention + upsell trigger |
| Admin dashboard (founder) | 2h | Track all clients |

### 5.3. Pricing Validation for Product J

**Current (DOC 05):** Rp 3-7,5 jt setup + Rp 300-750 rb/mo

**Recommended pricing tiers for Product J specifically:**

| Tier | Setup | Monthly | Include | Target |
|---|---|---|---|---|
| **J-Starter** | Rp 3 jt | Rp 300 rb/mo | Dashboard access + 1 sesi onboarding 30min | UMKM yang mau coba |
| **J-Standard** | Rp 5 jt | Rp 500 rb/mo | Dashboard + 3 sesi onboarding + custom city data | UMKM serius |
| **J-Premium** | Rp 7,5 jt | Rp 750 rb/mo | Dashboard + custom branding + 4 sesi + monthly review | UMKM committed |

**Pilot discount:** 50% off setup for first 3 clients (DOC 05 §4.3).

---

## 6. PRODUCT N: FashionKas FORK STRATEGY

### 6.1. Fork Specification

**Source:** `pre-barber-and-coffee` → Fork → `sovereign-fashionkas` (new repo)

**Target Segment:** UMKM fashion/boutique/toko baju yang mau buka atau expand. Modal Rp 50-200 jt.

**What changes from Barber+Coffee:**

| Component | Barber+Coffee | FashionKas |
|---|---|---|
| Header title | "RAB Barber + Coffee" | "RAB Fashion Store / Boutique" |
| Scenario names | Hemat/Realistis/Strategis | Kecil/Medium/Premium |
| Modal items | Sewa, Renovasi, Peralatan Barber, Coffee | Sewa, Renovasi, Rak Display, Stok Awal, Mannequin |
| OPEX items | Gaji barber/barista, restock supplies | Gaji SPG, restock baju, laundry display |
| Gaji table | Barber senior/junior, Barista, Helper | SPG/kasir, Admin, Helper, Tukang jahit (optional) |
| Menu & Pricing | Potong rambut, Kopi | Kategori produk: baju, aksesoris, jilbab, tas |
| BEP calculator | Pelanggan barber + cup kopi | Transaksi/hari × average basket |
| Location analysis | Zona Purwokerto | Zona configurable per kota |
| Risk analysis | Barber resign, mesin rusak | Tren fashion berubah, stok mati |
| Sumber modal | KUR Mikro, Partnership | KUR Mikro, Partnership, Supplier konsinyasi |

### 6.2. Fork Effort Breakdown

| Task | Effort |
|---|---|
| Clone repo + rename + update branding | 0.5h |
| Replace DATA object (modal, opex, gaji arrays) | 3h |
| Update UI copy (headers, labels, descriptions) | 2h |
| Replace risk analysis + SWOT | 1h |
| Update location analysis (generic/configurable) | 1h |
| Test + deploy to `sovereign-fashionkas.pages.dev` | 0.5h |
| **Total** | **8h** |

### 6.3. FashionKas DATA Structure

```javascript
const DATA = {
  kecil: {
    label: 'Kecil (Toko 20m²)',
    modal: [
      { label: 'Sewa lokasi 1 tahun', min: 20, max: 40, cat: 'shared' },
      { label: 'Renovasi + interior display', min: 15, max: 30, cat: 'shared' },
      { label: 'Rak display + mannequin + gantungan', min: 8, max: 15, cat: 'fashion' },
      { label: 'Stok awal (baju 200-300 pcs)', min: 30, max: 50, cat: 'fashion' },
      { label: 'POS, CCTV, cermin, fitting room', min: 5, max: 10, cat: 'shared' },
      { label: 'Legalitas + opening promo', min: 3, max: 6, cat: 'shared' },
    ],
    summary: { modalMin: 81, modalAman: 120, opexMid: 18, bep: '8–14' }
  },
  // ... medium, premium
};
```

---

## 7. PRODUCT O: ResellerKas FORK STRATEGY

### 7.1. Fork Specification

**Source:** `pre-barber-and-coffee` → Fork → `sovereign-resellerkas` (new repo)

**Target Segment:** Reseller online/offline yang mau menghitung komisi, order tracking, dan retensi pelanggan. Modal Rp 10-100 jt.

**Key differences from Barber+Coffee:**

| Component | ResellerKas |
|---|---|
| Title | "RAB Reseller Business" |
| Focus | Komisi, order volume, customer retention |
| Modal items | Stok awal (bulk buy), Packaging, Marketing digital, HP/laptop |
| OPEX | Marketplace fee, shipping cost, packaging, internet, customer service |
| BEP calculator | Order/hari × margin per order |
| Unique feature | Komisi tier calculator (bronze/silver/gold reseller) |
| Risk analysis | Supplier unreliable, marketplace fee naik, return rate |

### 7.2. Fork Effort: 8h (same pattern as FashionKas)

---

## 8. sovereign-vertical-wl-builder: WHITE-LABEL ENGINE

### 8.1. What Is It?

**WL Builder** = repo yang mengambil pola `pre-barber-and-coffee` dan menjadikannya **forge**: input data sektor + branding klien → output dashboard yang sudah di-rebrand.

**Timeline:** Fase 2 (Jul-Sep 2026), SETELAH 3+ Product J/N/O clients proven.

### 8.2. MVP Architecture

```
WL Builder Flow:
1. Admin input: sektor template + city data + client branding
2. System generates: custom dashboard (SSR or pre-rendered)  
3. Deploy: custom domain (client-brand.pages.dev)
4. Client access: branded dashboard with their data
```

### 8.3. Revenue Impact

| Ring | Product | Setup | Monthly | Target |
|---|---|---|---|---|
| Ring 2 | WL Pack per agency | Rp 10-25 jt | Rp 1-3 jt | Agency/konsultan |
| Ring 2 | Sector Playbook | Rp 5-10 jt | Rp 500 rb | Data + template |
| Ring 2 | Custom Sprint | Rp 15-25 jt | — | 2-week custom vertical |

---

## 9. L4 PRICING DEEP-DIVE

### 9.1. Ring 1 Pricing Matrix (per sektor)

| Product | J Barber+Coffee | N FashionKas | O ResellerKas |
|---|---|---|---|
| **Starter** | Rp 3 jt setup + Rp 300 rb/mo | Rp 2,5 jt + Rp 300 rb/mo | Rp 2 jt + Rp 250 rb/mo |
| **Standard** | Rp 5 jt + Rp 500 rb/mo | Rp 4 jt + Rp 500 rb/mo | Rp 3,5 jt + Rp 400 rb/mo |
| **Premium** | Rp 7,5 jt + Rp 750 rb/mo | Rp 6 jt + Rp 750 rb/mo | Rp 5 jt + Rp 600 rb/mo |

### 9.2. Margin Analysis Ring 1

| Cost Component | Per Client | Note |
|---|---|---|
| Cloudflare hosting | Rp 0 | Free tier: 100k req/day |
| Setup labor (founder) | ~2h = Rp 200k opportunity cost | Self-service potential |
| Onboarding sessions | 1-3 × 30min = Rp 150-450k | Can be group session |
| Monthly support | ~30min/mo = Rp 50k | Mostly self-service |
| **Total cost per client** | **~Rp 350-650k** | |
| **Setup revenue** | **Rp 3-7,5 jt** | |
| **Setup margin** | **90-95%** | Almost pure margin! |
| **Monthly margin** | **~85-90%** | |

---

## 10. SALES PLAYBOOK L4 (Ring 1)

### 10.1. ICP (Ideal Customer Profile) Ring 1

**Primary:**
- UMKM calon owner / owner baru di sektor spesifik
- Lokasi: Indonesia tier 2-3 cities (Purwokerto, Semarang, Solo, Malang, Medan, dll)
- Modal: Rp 20-300 jt
- Pain: "Saya mau buka usaha tapi bingung modal berapa, kapan BEP, berapa gaji karyawan"
- Channel: WhatsApp, Instagram, komunitas UMKM, Google Search

### 10.2. Discovery Script (Ring 1 Specific)

```
Halo Pak/Bu [nama],

Kami punya dashboard interaktif GRATIS untuk perencanaan usaha [barber+coffee / fashion / reseller].

Dashboard ini menghitung:
✅ Modal awal (3 skenario: hemat, realistis, premium)
✅ Biaya operasional bulanan (gaji, sewa, stok, dll)
✅ Estimasi balik modal (BEP) dengan slider interaktif
✅ Analisis risiko + strategi mitigasi
✅ Rekomendasi lokasi di kota Anda

Boleh saya kirim link demo-nya?

[barber-coffee-pwt.pages.dev]

Kalau Anda suka dan mau versi yang disesuaikan untuk bisnis Anda,
kami punya paket mulai dari Rp 3 jt (1x) + Rp 300 rb/bulan.

Terima kasih,
Haidar | PT Waskita Cakrawarti Digital
```

### 10.3. Sales Flow

```
1. FREE: Send dashboard link (barber-coffee-pwt.pages.dev)
2. INTEREST: "Bisa disesuaikan untuk bisnis saya?"
3. QUALIFY: Tanya 3 pertanyaan (sektor, kota, budget)
4. DEMO: 15-min video call showing customized version
5. CLOSE: Invoice Xendit, 100% upfront (Starter) atau 50-50 (Standard/Premium)
6. DELIVER: Custom dashboard + onboarding session(s)
7. RETAIN: Monthly check-in + upsell Ring 3 when ready
```

### 10.4. Outreach Channels (Ring 1)

| Channel | Effort | Expected Reply Rate | Target |
|---|---|---|---|
| WhatsApp group UMKM Purwokerto | Low | 10-15% | Barber+Coffee |
| Instagram DM calon pengusaha | Low | 5-8% | All sectors |
| Google Ads "RAB buka usaha" | Medium | 3-5% click | All sectors |
| Komunitas kopi (Specialty Coffee Association, dll) | Low | 8-12% | Coffee shops |
| Komunitas fashion (Tokopedia Seller Community) | Low | 5-10% | Fashion |
| TikTok content "Modal buka barbershop 2026" | Medium | Organic reach | Viral potential |

---

## 11. TECHNICAL IMPLEMENTATION PLAN

### 11.1. Sprint Schedule (L4 specific, PARALLEL with AI Employee sprints)

| Week | Task | Effort | Output |
|---|---|---|---|
| **W1** (Mei 1-7) | Product J enhancement: CTA, city param, branding | 4h | Enhanced Product J |
| **W1** | Sell Product J to 1 prospect (Purwokerto warm network) | 3h | First L4 client? |
| **W2** (Mei 8-14) | Fork → FashionKas (Product N) | 8h | `sovereign-fashionkas.pages.dev` |
| **W3** (Mei 15-21) | Fork → ResellerKas (Product O) | 8h | `sovereign-resellerkas.pages.dev` |
| **W4** (Mei 22-31) | Outreach: 20 WhatsApp + 15 Instagram per sector | 5h | Pipeline built |
| **W5-8** (Jun) | Close 2-3 L4 clients + deliver | 10h | Revenue! |
| **W9-12** (Jul) | L4 Fase 2: D1 + auth + multi-tenant | 20h | Scalable L4 |
| **W13-16** (Aug) | WL Builder MVP scaffold | 20h | Ring 2 ready |

### 11.2. Fork Technical Steps (Reusable for any sector)

```bash
# 1. Clone source
git clone https://github.com/ganihypha/pre-barber-and-coffee.git sovereign-fashionkas
cd sovereign-fashionkas
rm -rf .git
git init

# 2. Update wrangler.jsonc
# Change "name" to "sovereign-fashionkas"

# 3. Update src/index.tsx
# - Replace DATA object (modal, opex, gaji arrays)
# - Replace UI copy (title, descriptions, labels)
# - Replace risk analysis content
# - Replace location analysis

# 4. Update package.json
# Change "name" to "sovereign-fashionkas"

# 5. Build & deploy
npm run build
npx wrangler pages project create sovereign-fashionkas --production-branch main
npx wrangler pages deploy dist --project-name sovereign-fashionkas

# 6. Create BOUNDARIES.md
# 7. Commit + push to GitHub
```

---

## 12. L4 REVENUE PROJECTION

### 12.1. Conservative Scenario (3 klien J, 2 klien N, 1 klien O by Dec)

| Month | Sector | Setup Revenue | MRR Add | Cumulative |
|---|---|---|---|---|
| Mei 2026 | J × 1 | Rp 5 jt | +Rp 500 rb | Rp 5,5 jt |
| Jun | J × 1, N × 1 | Rp 9 jt | +Rp 1 jt | Rp 16 jt |
| Jul | N × 1 | Rp 4 jt | +Rp 500 rb | Rp 22 jt |
| Aug | O × 1 | Rp 3,5 jt | +Rp 400 rb | Rp 28,3 jt |
| Sep-Dec | MRR only | — | Rp 2,4 jt/mo | Rp 37,9 jt |
| **TOTAL** | **6 klien** | **Rp 21,5 jt** | **Rp 2,4 jt/mo** | **~Rp 40 jt** |

### 12.2. Optimistic Scenario (5 J, 3 N, 2 O by Dec)

| Month | Cumulative |
|---|---|
| Dec 2026 | **~Rp 80 jt** |
| MRR Dec | **~Rp 5 jt/mo** |

### 12.3. Combined Projection (L4 + Ring 7 + Ring 3)

| Revenue Stream | Dec 2026 MRR | Cumulative |
|---|---|---|
| Ring 7 Advisory | Rp 5 jt/mo | Rp 35 jt |
| **Ring 1 L4 Vertical** | **Rp 2,4-5 jt/mo** | **Rp 40-80 jt** |
| Ring 3 (DOC 27) | Rp 8,5 jt/mo | Rp 53,5 jt |
| Ring 4 (DOC 27) | Rp 12 jt/mo | Rp 62 jt |
| **GRAND TOTAL** | **Rp 27-30 jt** | **Rp 190-230 jt** |

**vs DOC 27 (tanpa L4): Rp 187,5 jt** → **+Rp 40-80 jt dari L4 alone!**

---

## 13. FOUNDER ACTION CHECKLIST (L4 SPECIFIC)

### Week 1 (26 Apr - 2 Mei)
- [ ] **Baca dokumen ini** (15 min)
- [ ] **Review Product J live** di `barber-coffee-pwt.pages.dev` (5 min)
- [ ] Identifikasi 5 UMKM Purwokerto yang mau buka barber/coffee (warm network)
- [ ] Kirim demo link + discovery message ke 5 prospek

### Week 2 (3 - 9 Mei)
- [ ] Enhance Product J: add CTA footer + city parameter support (4h)
- [ ] Follow up 5 prospek, target close 1
- [ ] Start FashionKas fork (Product N) — 8h

### Week 3 (10 - 16 Mei)
- [ ] Complete FashionKas fork + deploy
- [ ] Start ResellerKas fork (Product O) — 8h
- [ ] Outreach: 20 WhatsApp + 15 Instagram (fashion UMKM segment)

### Week 4 (17 - 23 Mei)
- [ ] Complete ResellerKas fork + deploy
- [ ] 3 sektor live: Barber+Coffee, FashionKas, ResellerKas
- [ ] Target: 1-2 signed L4 clients total
- [ ] 💰 FIRST L4 REVENUE (if closed)

### Monthly (Jun onwards)
- [ ] 5 new outreach per week per sector
- [ ] 1 blog post / TikTok "Modal buka usaha X 2026" per week
- [ ] Monthly review: L4 MRR, client count, sector expansion ideas

---

## 14. CONNECTION TO DOC 27 MVR STRATEGY

| DOC 27 Statement | DOC 29 Update |
|---|---|
| "Revenue dimulai Ring 7 (advisory)" | **Ring 7 + Ring 1 (L4) PARALEL** |
| "MVR Rp 15 jt/mo by Sep 2026" | **MVR Rp 17-20 jt/mo** (include L4 MRR) |
| "Jangan tunggu semua worker siap" | **Setuju — Product J sudah siap HARI INI** |
| "Ring 1 hanya Fase 2+" | **WRONG — Product J LIVE NOW, bisa jual sekarang** |
| "FashionKas/ResellerKas = Fase 3" | **Fork effort = 8h per sector, bisa dilakukan Mei 2026** |

---

**Status Dokumen:** ✅ v1.0 · 26 April 2026 · Session 9
**Dokumen ini:** `docs/ai-employee/DOC-29-L4-VERTICAL-PRODUCT-REVENUE-STRATEGY.md`

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Product J sudah live. Revenue menunggu siapa yang mau mengetuk pintu duluan.*
