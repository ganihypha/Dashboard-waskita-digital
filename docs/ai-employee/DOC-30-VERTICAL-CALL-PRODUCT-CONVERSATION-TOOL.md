# 🎯 DOC 30 — VERTICAL CALL PRODUCT · CONVERSATION & SALES TOOL

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi Dokumen:** 1.0 · 27 April 2026 · Session 10
**Basis:** DOC 05 Offering Ring · DOC 14 Sales Playbook · DOC 29 L4 Revenue Strategy · All 63 docs v9.0

> *"Ini bukan lagi dokumen — ini alat penjualan interaktif yang bisa founder gunakan LANGSUNG saat sales call. 7 Ring × 16 Produk × 7 Workers × Revenue Calculator × Guided Selling — semua dalam 1 halaman web."*

---

## 📑 DAFTAR ISI

1. Executive Summary
2. What Is This Tool?
3. Features Inventory
4. Technical Architecture
5. Data Sources (Canon Docs)
6. Sales Use Cases
7. Deployment Info
8. Founder Quick-Start Guide

---

## 1. EXECUTIVE SUMMARY

```
╔══════════════════════════════════════════════════════════════════════╗
║  VERTICAL CALL PRODUCT · CONVERSATION TOOL                         ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  STATUS: ✅ LIVE · Deployed to sandbox                              ║
║  TECH: Hono + Tailwind CDN + Chart.js + Cloudflare Pages           ║
║  SIZE: ~57 KB single-page app (src/index.tsx)                      ║
║                                                                      ║
║  FEATURES (8):                                                      ║
║  ├── 7-Ring Offering Architecture (visual cards + monetization)    ║
║  ├── 16 Products Catalog (A-P, filterable by Ring)                 ║
║  ├── 7 AI Workers Visualization (5-layer architecture)             ║
║  ├── Unit Economics Table (margin 91-97%, BEP 3-4 bulan)          ║
║  ├── Revenue Projection Simulator (5 sliders + Chart.js graph)    ║
║  ├── Guided Sales Conversation (6 buyer paths → 7 Ring results)   ║
║  ├── Ring Detail Modal (click any ring → full breakdown)           ║
║  └── Print-ready (CSS print media query)                           ║
║                                                                      ║
║  PURPOSE:                                                            ║
║  Alat yang founder bisa buka di laptop/tablet saat sales call.     ║
║  Prospek melihat produk, pricing, margin — dan bisa guided         ║
║  melalui conversation flow ke Ring yang tepat.                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

## 2. WHAT IS THIS TOOL?

### 2.1. Problem Statement

Session 1-9 menghasilkan 38 dokumen (17,900+ baris) yang luar biasa komprehensif — tapi **founder tidak bisa membuka Markdown saat sales call**. Prospek butuh:

1. **Visual** — bukan teks markdown
2. **Interaktif** — bisa main slider revenue, klik produk
3. **Guided** — "jawab 2-3 pertanyaan, dapatkan Ring yang tepat"
4. **Professional** — dark theme, glassmorphism, polished UI
5. **Shareable** — kirim link, prospek bisa explore sendiri

### 2.2. Solution

Web app single-page yang mengkonversi SEMUA data dari canon docs (DOC 05, 14, 24, 27, 29) menjadi **interactive sales presentation tool**.

### 2.3. Target User

| User | Use Case |
|---|---|
| **Founder (saat sales call)** | Buka di laptop, tunjukkan ke prospek, guided selling |
| **Prospek (self-serve)** | Dapat link, explore sendiri, cari Ring yang cocok |
| **Agency partner** | Review produk portfolio, identifikasi white-label peluang |
| **Internal review** | Quick reference semua pricing, margin, produk dalam 1 tempat |

---

## 3. FEATURES INVENTORY

### 3.1. Navigation & Hero Section
- Fixed top navigation dengan anchor links
- Hero section dengan key metrics (7 Ring, 16 Produk, 91-97% margin, Rp 3-200 jt range)
- CTA buttons: "Mulai Konsultasi", "Lihat 7 Ring", "Demo LIVE"
- LIVE badge (Product J status indicator)

### 3.2. 7-Ring Offering Architecture
- Monetization Ladder visual (ascending bar chart)
- 7 Ring cards (color-coded, clickable)
- Per-ring info: name, layer, tier, pricing, buyer, delivery time
- Click → Modal with full details + product list

### 3.3. 16 Products Catalog
- Filterable table (All / per Ring tabs)
- Columns: Code, Product, Layer, Ring, Description, Status
- Flagship badges (⭐)
- LIVE status with direct link to `barber-coffee-pwt.pages.dev`

### 3.4. 7 AI Workers Section
- 5-Layer Architecture visual (L1 → E → B → C-W → D)
- Worker cards with emoji, budget, Ring association
- Flagship worker highlight (W7 Copilot)
- Unit Economics table (margin, BEP per Ring)

### 3.5. Revenue Projection Simulator
- 5 interactive sliders:
  - Ring 1 klien (0-15)
  - Ring 3 klien (0-10)
  - Ring 4 klien (0-5)
  - Ring 7 klien (0-10)
  - Periode bulan (3-18)
- Real-time Chart.js graph (MRR + Cumulative line)
- Summary cards (MRR akhir periode + Kumulatif)

### 3.6. Guided Sales Conversation Flow
- 6 buyer entry paths:
  1. "Mau buka usaha baru" → Ring 1
  2. "Operator multi-brand" → Ring 3
  3. "Founder/VB" → Ring 4
  4. "Holding/enterprise" → Ring 5
  5. "Agency white-label" → Ring 2
  6. "Advisory/konsultasi" → Ring 7
- 2-step question flow → personalized Ring recommendation
- Each result includes: highlights, pricing, CTA button
- Reset button for retry

### 3.7. Ring Detail Modal
- Triggered by clicking any Ring card
- Full breakdown: pricing, buyer, delivery, product list, upsell path
- Glassmorphism overlay design

### 3.8. Print Support
- CSS `@media print` rules
- "Print" button in navigation
- Non-essential elements hidden in print mode

---

## 4. TECHNICAL ARCHITECTURE

| Component | Technology |
|---|---|
| Backend | Hono (Cloudflare Pages) |
| Frontend | Inline HTML with Tailwind CDN |
| Charts | Chart.js 4.x CDN |
| Icons | Font Awesome 6.x CDN |
| Fonts | Inter (Google Fonts) |
| Styling | Custom CSS (glassmorphism, dark theme) |
| State | Vanilla JS (no framework) |
| Data | Server-side inline JSON (from canon docs) |
| API | `/api/data`, `/api/rings`, `/api/products`, `/api/workers`, `/api/calculate-revenue` |
| Bundle | ~78 KB (_worker.js compiled) |

### 4.1. API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `GET /` | GET | Main HTML page (full single-page app) |
| `GET /api/data` | GET | All data (rings, products, workers, margins) |
| `GET /api/rings` | GET | 7 Ring data |
| `GET /api/products` | GET | 16 Product data |
| `GET /api/workers` | GET | 7 Worker data |
| `GET /api/calculate-revenue` | GET | Revenue projection (query params: months, ring1, ring3, ring4, ring7) |

---

## 5. DATA SOURCES (CANON DOCS)

| Data | Source Doc |
|---|---|
| 7 Ring definitions | DOC 05 Offering Ring §2 |
| 16 Products (A-P) | DOC 05 §3 |
| 5-Tier Pricing | DOC 05 §4 |
| Buyer segments | DOC 05 §5 |
| 7 Workers specs | BOUNDARIES v2-v3 (7 files) |
| Unit Economics | DOC 24 Cost Model §4-5 |
| Revenue pathway | DOC 27 MVR Strategy §4 |
| L4 Revenue strategy | DOC 29 L4 Strategy §12 |
| Sales scripts | DOC 14 Package Sales Playbook |
| Architecture layers | DOC 12 AI Workforce Technical Architecture |

**All data is hardcoded from canon docs** — not fetched at runtime. This ensures:
1. Zero external API dependencies
2. Instant load time
3. Works offline after first load
4. Canon-compliant data (no drift)

---

## 6. SALES USE CASES

### 6.1. Sales Call Flow (Founder)

```
1. Open tool on laptop during video call / in-person meeting
2. Share screen → Hero section shows credibility (7 Ring × 16 Products)
3. Ask: "Apa yang paling menggambarkan situasi Anda?" → Guided Conversation
4. System recommends Ring → Show Ring detail with pricing
5. Switch to Revenue Calculator → "Ini proyeksi jika Anda start..."
6. Show LIVE demo link (Product J) → "Ini contoh yang sudah live"
7. Close: "Ring X cocok untuk Anda. Setup Rp X jt. Mulai kapan?"
```

### 6.2. Cold Outreach (Send Link)

```
1. WhatsApp: "Pak/Bu, ini katalog produk AI workforce kami: [link]"
2. Prospect explores → clicks Guided Conversation
3. Gets Ring recommendation → interested
4. Follow up: "Saya lihat Anda explore Ring 3. Mau demo 15 menit?"
```

### 6.3. Internal Reference

```
Founder opens tool → quick check pricing/margin → prepare proposal
No need to open 38 markdown files
```

---

## 7. DEPLOYMENT INFO

| Item | Value |
|---|---|
| Local sandbox | `http://localhost:3000` |
| Cloudflare (when deployed) | `<project-name>.pages.dev` |
| Source | `/home/user/webapp/src/index.tsx` |
| Build | `npm run build` → `dist/` (78 KB) |
| Runtime | Cloudflare Workers (edge) |

---

## 8. FOUNDER QUICK-START GUIDE

### Immediate (5 menit):
1. Buka link tool
2. Scroll through → review semua section
3. Test Revenue Calculator → geser slider
4. Test Guided Conversation → pilih profil Anda sendiri

### Before first sales call:
1. Bookmark tool URL
2. Test share screen flow (laptop → projector/video call)
3. Practice 3× guided conversation flow
4. Prepare: "Ini contoh LIVE: barber-coffee-pwt.pages.dev"

### After deployment to Cloudflare:
1. Custom domain (optional): `sales.waskita.digital`
2. Share link di LinkedIn bio + WhatsApp Business
3. Add to email signature

---

## 9. CONNECTION TO EXISTING DOCS

| Doc | Connection |
|---|---|
| DOC 05 | Source data untuk 7 Ring + 16 Produk + 5 Tier |
| DOC 14 | Sales playbook — tool ini implementasi digital dari sales script DOC 14 |
| DOC 24 | Margin data (91-97%) untuk unit economics section |
| DOC 27 | Revenue pathway untuk calculator logic |
| DOC 29 | L4 enhancement roadmap + live product link |
| DOC 28 | Execution playbook — tool ini accelerates Ring 7 + Ring 1 sales |

---

**Status Dokumen:** ✅ v1.0 · 27 April 2026 · Session 10
**Dokumen ini:** `docs/ai-employee/DOC-30-VERTICAL-CALL-PRODUCT-CONVERSATION-TOOL.md`

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— 38 dokumen menjadi 1 alat penjualan. Revenue dimulai dari 1 klik.*
