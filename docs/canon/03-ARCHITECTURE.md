# 🏛️ DOC 03 — ARCHITECTURE · 8-REPO × 4-LAYER × 7-RING MAPPING

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama:** Haidar Faras Maulia
**Versi Dokumen:** 1.0 · 22 April 2026
**Dokumen induk:** `docs/00-MASTER-INDEX.md` v2.0

> *Topologi otoritatif: repo → layer → ring → produk → buyer → tier harga.*

---

## 1. TUJUAN DOKUMEN

DOC 03 menetapkan **topologi otoritatif tunggal** yang mengikat:

1. **8 repositori** (5 existing + 3 planned).
2. **4 layer produk** (L1 Enterprise → L4 Vertical).
3. **7 Ring offering** (horizontal cross-layer).
4. **16 produk formal** (kode A–P).
5. **5 tier harga** (T1 Entry → T5 Enterprise).

Dokumen ini **HARUS** dirujuk oleh semua PR, ADR, dan BOUNDARIES.md. Setiap konflik antara dokumen lain dengan DOC 03 → DOC 03 menang sampai delta update resmi ditandatangani founder.

---

## 2. PRINSIP ARSITEKTUR (NON-NEGOTIABLE)

| # | Prinsip | Implikasi |
|---|---|---|
| P1 | **Layer isolation** | Satu repo = satu layer dominan. Tidak ada repo lintas L1↔L4. |
| P2 | **Ring boundary per repo** | Satu repo melayani maksimal 2 Ring berdekatan. |
| P3 | **Hub referensi tunggal** | `webapp` (Command Center) adalah satu-satunya Hub. Repo lain tidak boleh jadi hub alternatif. |
| P4 | **Human confirmation gate** | Keputusan final (legal, finansial, pricing) milik Layer 1 (Human). AI hanya eksekusi Layer 2. |
| P5 | **Tenant isolation** | Semua repo L1/L2 WAJIB tenant-scoped; tidak ada query global tanpa `tenant_id`. |
| P6 | **Audit trail immutable** | Setiap governance event wajib append-only ke D1 + backup R2. |
| P7 | **Canon sell per layer** | Tidak boleh bundling lintas layer di satu SKU. Bundle = add-on terdokumentasi. |
| P8 | **Repo = produk, bukan fitur** | Fitur besar → jadi repo baru. Fitur kecil → folder/module. |

Referensi canon: DOC 01 §10 Canon Laws · DOC 09 Master Architect Prompt §3.

---

## 3. PETA TOPOLOGI (8-REPO × 4-LAYER × 7-RING)

### 3.1. Diagram Tekstual

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      HUB (REFERENSI TUNGGAL)                            │
│   ┌──────────────────────────────────────────────────────────────┐     │
│   │  webapp — Sovereign Command Center (L3 Hub)                  │     │
│   │  Ring 4 · Ring 6 · Ring 7 · sovereign-cmd-center.pages.dev   │     │
│   └──────────────┬──────────────────┬──────────────┬─────────────┘     │
│                  │                  │              │                     │
│   ┌──────────────▼──┐  ┌────────────▼──┐  ┌────────▼───────────────┐   │
│   │ sovereign-      │  │ sovereign-    │  │ sovereign-advisory-crm │   │
│   │ marketplace     │  │ vertical-wl-  │  │ (planned · Fase 3)     │   │
│   │ (planned·F5)    │  │ builder       │  │ Ring 7                 │   │
│   │ Ring 6          │  │ (planned·F2)  │  │                        │   │
│   │ Hub-adjacent    │  │ L4 · Ring 2   │  │ Hub-adjacent           │   │
│   └─────────────────┘  └───────────────┘  └────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
       │                          │                       │
       ▼                          ▼                       ▼
┌──────────────────┐  ┌────────────────────┐  ┌────────────────────┐
│ LAYER 1          │  │ LAYER 2            │  │ LAYER 3            │
│ Enterprise Gov   │  │ Operational Ctrl   │  │ Founder Command    │
│                  │  │                    │  │                    │
│ Sovereign-os-    │  │ Lane-eco-budget-   │  │ Sovereign-         │
│ platform         │  │ control-system     │  │ ecosystem (Tower)  │
│ Ring 5           │  │ Ring 3             │  │ Ring 4             │
│ ✅ LIVE v2.2     │  │ ✅ LIVE v1.6       │  │ 🟠 Internal v0.0.1│
└──────────────────┘  └────────────────────┘  └────────────────────┘

                              ▼
                    ┌────────────────────┐
                    │ LAYER 4            │
                    │ Vertical Business  │
                    │                    │
                    │ pre-barber-and-    │
                    │ coffee             │
                    │ Ring 1 + Ring 2    │
                    │ ✅ LIVE v1.0.0     │
                    └────────────────────┘
```

### 3.2. Matrix Otoritatif 8-Repo

| # | Repo | Status | Layer | Ring Utama | Ring Sekunder | Produk (kode) | Tier |
|---|---|---|---|---|---|---|---|
| 1 | `webapp` (Sovereign Command Center) | ✅ LIVE v6 | Hub → L3 | Ring 4 | Ring 6, Ring 7 | G, P (+ aggregator F) | T4 |
| 2 | `Sovereign-os-platform` | ✅ LIVE v2.2-P22 | L1 | Ring 5 | — | A, B, C | T5 |
| 3 | `Lane-eco-budget-control-system` | ✅ LIVE v1.6-H24 | L2 | Ring 3 | — | D, E, F | T3 |
| 4 | `Sovereign-ecosystem` (Tower) | 🟠 Internal v0.0.1 | L3 | Ring 4 | — | H, I | T4 |
| 5 | `pre-barber-and-coffee` | ✅ LIVE v1.0.0 | L4 | Ring 1 | Ring 2 | J (+ N, O roadmap) | T1 → T2 |
| 6 | `sovereign-vertical-wl-builder` | 🔲 Planned (Fase 2) | L4 | Ring 2 | Ring 6 | K, L, M | T2 |
| 7 | `sovereign-marketplace` | 🔲 Planned (Fase 5) | Hub | Ring 6 | — | P (distribusi) | T1–T2 |
| 8 | `sovereign-advisory-crm` | 🔲 Planned (Fase 3) | Hub | Ring 7 | — | F (advisory mode) | Add-on |

**Catatan:**
- `webapp` berperan ganda: **Hub orchestrator** + **shell L3** untuk Founder Command Center (G). Ini satu-satunya repo yang diizinkan melintasi "Hub" dan "L3" — karena Hub sendiri adalah lapisan referensi, bukan layer produk.
- `pre-barber-and-coffee` sengaja ditulis sebagai L4 Ring 1, namun sudah siap di-fork ke Ring 2 (white-label) tanpa perubahan arsitektur — itulah yang dilakukan `sovereign-vertical-wl-builder` (generalisasi pola).

---

## 4. PRODUCT HIERARCHY (16 KODE FORMAL)

### 4.1. Daftar Lengkap (A–P) dengan Binding

| Kode | Produk | Layer | Ring | Repo Pemilik | Tier | Prioritas |
|---|---|---|---|---|---|---|
| **A** | Sovereign Governance Core | L1 | Ring 5 | `Sovereign-os-platform` | T5 | Enterprise |
| **B** | AI Governance Operating Layer | L1 | Ring 5 | `Sovereign-os-platform` | T5 | Enterprise |
| **C** | Multi-Tenant Control Platform | L1 | Ring 5 | `Sovereign-os-platform` | T5 | Enterprise |
| **D** | Lane Control Pack | L2 | Ring 3 | `Lane-eco-budget-control-system` | T3 | **Flagship Operational** |
| **E** | Prompt Budget Governance Pack | L2 | Ring 3 | `Lane-eco-budget-control-system` | T3 | Operational |
| **F** | Master Architect Context Pack | L2 | Ring 3 / Ring 7 | `Lane-eco-budget-control-system` + (advisory mode di `sovereign-advisory-crm`) | T3 / Add-on | Operational / Advisory |
| **G** | Founder Command Center | L3 | Ring 4 | `webapp` | T4 | **Flagship Founder** |
| **H** | Private Sovereign Tower | L3 | Ring 4 | `Sovereign-ecosystem` | T4 | Founder |
| **I** | Revenue Intelligence Chamber | L3 | Ring 4 | `Sovereign-ecosystem` | T4 | Founder |
| **J** | Barber + Coffee Business Planner | L4 | Ring 1 | `pre-barber-and-coffee` | T1 | **Entry / PoC** |
| **K** | Vertical Dashboard White-Label Pack | L4 | Ring 2 | `sovereign-vertical-wl-builder` | T2 | Agency |
| **L** | Sector Playbook Pack | L4 | Ring 2 / Ring 6 | `sovereign-vertical-wl-builder` + `sovereign-marketplace` | T2 | Multi-brand / Marketplace |
| **M** | Custom Verticalization Sprint | L4 | Ring 2 / Ring 7 | `sovereign-vertical-wl-builder` + `sovereign-advisory-crm` | T2 / Add-on | Holding / Advisory |
| **N** | FashionKas Commerce Engine | L4 | Ring 1 | fork `pre-barber-and-coffee` (roadmap Fase 3) | T1 | Vertical |
| **O** | ResellerKas Distribution Layer | L4 | Ring 1 | fork `pre-barber-and-coffee` (roadmap Fase 3) | T1 | Vertical |
| **P** | Connector / Template Marketplace | Hub | Ring 6 | `sovereign-marketplace` (+ katalog di `webapp`) | T1–T2 | Passive |

### 4.2. Aturan Kepemilikan Produk

1. **Satu produk = satu repo pemilik (primary owner).** Co-owner repo hanya untuk cross-ring (F, L, M).
2. **Primary owner bertanggung jawab penuh** atas: kode, migrasi, SLA, BOUNDARIES.md, changelog.
3. **Co-owner** hanya boleh **embed / consume** via API/SSE, tidak boleh mengubah schema primary owner.
4. **Fork diperbolehkan** hanya jika ring/layer tetap sama (contoh: N, O fork dari J dalam L4 Ring 1).
5. **Rename produk** = breaking change → wajib delta-update DOC 03 + DOC 05 + DOC 00.

---

## 5. 4-LAYER ARCHITECTURE (VERTICAL STACK)

### 5.1. Layer Definition (Canon)

| Layer | Kode | Role | Operating Entity | Repo(s) |
|---|---|---|---|---|
| **L1 Enterprise Governance** | L1 | Tata kelola institusional, policy layer, tenant platform | Enterprise / Holding / Regulated | `Sovereign-os-platform` |
| **L2 Operational Control** | L2 | Budget guardrails, lane isolation, prompt discipline | Operator Multi-Brand / AI-Heavy Team | `Lane-eco-budget-control-system` |
| **L3 Private Command** | L3 | Ruang komando eksekutif privat founder | Founder / Venture Builder | `webapp` (G) + `Sovereign-ecosystem` (H, I) |
| **L4 Vertical Business** | L4 | Dashboard siap pakai per sektor, PoC fast-cash | UMKM / Agency / Calon Owner | `pre-barber-and-coffee` + `sovereign-vertical-wl-builder` |

### 5.2. Inter-Layer Contract (Data & Control Flow)

```
L1 Enterprise Governance  ◄── policy down, audit up ──►  L2 Operational Control
         ▲                                                        ▲
         │ tenant policy, SLA, compliance                          │ budget config, lane def
         │                                                        │
L3 Private Command ◄── orchestration ─────────────────────────────┘
         ▲
         │ ringkas/brief
         │
L4 Vertical Business (PoC, vertical dashboard)
```

**Aturan kontrak:**
- **L4 → L3:** read-only summary via webhook. L4 tidak boleh write ke L3 tanpa approval L3.
- **L3 → L2:** config push (budget caps, lane rules). L3 tidak boleh bypass L2 policy.
- **L2 → L1:** audit event stream. L2 wajib append semua governance event ke L1 immutable log.
- **L1 → L2/L3/L4:** policy broadcast (read-only config). L1 tidak pernah berkomunikasi langsung ke L4.
- **Hub (webapp) ↔ semua:** hanya via dokumentasi & link. Hub tidak mengeksekusi logika bisnis layer lain.

### 5.3. Pembagian Data Store per Layer

| Layer | Primary Store | Sekunder | Rasional |
|---|---|---|---|
| **L1** | D1 (tenants, governance_events) | R2 (audit backup) | Relational + immutable append-only |
| **L2** | D1 (budgets, lanes) + KV (counters) | R2 (lane snapshots) | KV untuk real-time quota counter |
| **L3** | D1 (founder_briefs) + localStorage (Hub v6) | R2 (export) | Hybrid: client-first, migrate ke D1 per Fase 2 |
| **L4** | D1 (vertical_dashboards) + localStorage | R2 (PDF export) | PWA-friendly, offline-capable |
| **Hub (webapp)** | localStorage (v6 current) → D1 (roadmap ADR-006) | — | Katalog + orchestrator-only |

---

## 6. 7-RING HORIZONTAL MAPPING

### 6.1. Ring Definition (Cross-Layer)

| Ring | Nama | Layer Dominan | Buyer | Setup (IDR) | Monthly (IDR) | Tujuan Strategis |
|---|---|---|---|---|---|---|
| **Ring 1** | Vertical Outcome | L4 | UMKM, Calon Owner | 3–7,5 jt | 300–750 rb | Fast cash, proof of value |
| **Ring 2** | White-Label Replication | L4 | Agency, Konsultan | 10–25 jt | 1–3 jt | Distribution scale, agency revenue |
| **Ring 3** | Operational Control | L2 | Operator Multi-Brand | 15–40 jt | 2–6 jt | Recurring SaaS, budget discipline |
| **Ring 4** | Private Command | L3 | Founder, Venture Builder | 35–90 jt | 5–15 jt | High-ticket founder lock-in |
| **Ring 5** | Enterprise Governance | L1 | Holding, Regulated | 50–200 jt | 5–15 jt | Platform moat, massive ARR |
| **Ring 6** | Marketplace / Template | Hub | Semua segment (passive) | 0–3 jt | 0–500 rb | Passive tail revenue |
| **Ring 7** | Advisory & Retainer | Hub | Semua tier | 5–20 jt/mo retainer | — | Human-layer service premium |

### 6.2. Ring × Layer Matrix

|              | L1 Enterprise | L2 Operational | L3 Founder | L4 Vertical | Hub |
|--------------|---------------|----------------|------------|-------------|-----|
| **Ring 1**   |               |                |            | ✅ J, N, O  |     |
| **Ring 2**   |               |                |            | ✅ K, L, M  |     |
| **Ring 3**   |               | ✅ D, E, F     |            |             |     |
| **Ring 4**   |               |                | ✅ G, H, I |             |     |
| **Ring 5**   | ✅ A, B, C    |                |            |             |     |
| **Ring 6**   |               |                |            | ◐ L         | ✅ P |
| **Ring 7**   |               | ◐ F (advisory) |            | ◐ M         | ✅ (retainer) |

Legend: ✅ = Ring dominan di layer ini · ◐ = Ring sekunder / mode aktivasi

### 6.3. Ring Progression (Monetization Ladder)

```
Ring 1 (PoC)           →  Ring 2 (Scale)       →  Ring 3 (Control)
  Rp 5 jt / client          Rp 15 jt / agency        Rp 30 jt / operator
                                                          ↓
                                     Ring 4 (Founder)
                                          Rp 50 jt / founder
                                                ↓
                                     Ring 5 (Enterprise)
                                          Rp 150 jt / enterprise
                                                ↓
Ring 6 (Marketplace passive) + Ring 7 (Advisory retainer)
     Tail revenue · LTV multiplier · Moat widener
```

**Canon Law #11 (Sell Per Layer):** Klien **tidak boleh** melompati Ring 1 → Ring 5 tanpa bukti di Ring berdekatan. Escape hatch: enterprise procurement dengan due diligence 60 hari → boleh langsung Ring 5 (bypass sah).

---

## 7. REPO BOUNDARY CONTRACT (RINGKAS)

Setiap repo WAJIB punya `BOUNDARIES.md` yang mendeklarasikan:

1. **Layer** (L1/L2/L3/L4/Hub) — exactly one dominant.
2. **Ring Utama + Sekunder** — max 2.
3. **Produk (kode A–P)** yang dimiliki (primary owner) + yang di-embed (consumer).
4. **ICP (Ideal Customer Profile)** — buyer segment spesifik.
5. **Tier harga** yang boleh diikat ke repo ini.
6. **Allowed integrations** (whitelist API/webhook).
7. **Forbidden actions** (blacklist — contoh: tidak boleh akses schema tenant lain).
8. **Escalation path** — kapan PR harus diarahkan ke founder review.

Detail lengkap per repo: lihat `boundaries/BOUNDARIES-<repo>.md`.

---

## 8. DEPLOYMENT TOPOLOGY (CLOUDFLARE PAGES)

### 8.1. Pemetaan Repo → Domain → Binding

| Repo | Domain Produksi (pages.dev) | D1 Binding | KV Binding | R2 Binding |
|---|---|---|---|---|
| `webapp` | `sovereign-cmd-center.pages.dev` | `DB` (webapp-production, Fase 2+) | — | — |
| `Sovereign-os-platform` | `sovereign-os-platform.pages.dev` | `DB` (sop-production) | `KV` (policy cache) | `R2` (audit-backup) |
| `Lane-eco-budget-control-system` | `lane-eco-budget-control.pages.dev` | `DB` (lane-production) | `KV` (budget counter) | `R2` (lane-snapshot) |
| `Sovereign-ecosystem` | `sovereign-orchestrator.pages.dev` | `DB` (tower-production) | — | `R2` (export) |
| `pre-barber-and-coffee` | `barber-coffee-pwt.pages.dev` | `DB` (bc-production, Fase 2+) | — | — |
| `sovereign-vertical-wl-builder` | `sovereign-wl-builder.pages.dev` *(planned)* | `DB` (wl-production) | — | `R2` (template-bundle) |
| `sovereign-marketplace` | `sovereign-marketplace.pages.dev` *(planned)* | `DB` (marketplace-production) | `KV` (catalog cache) | `R2` (template-download) |
| `sovereign-advisory-crm` | `sovereign-advisory.pages.dev` *(planned, internal-only)* | `DB` (advisory-production) | — | — |

### 8.2. Environment Matrix (per repo)

| Env | Branch | Domain | D1 | Tujuan |
|---|---|---|---|---|
| Local | any | `localhost:3000` (wrangler) | `--local` SQLite | Dev |
| Preview | PR branch | `<pr>.repo.pages.dev` | preview D1 | PR review |
| Staging | `staging` | `staging.repo.pages.dev` | staging D1 | Pre-prod |
| Production | `main` | `repo.pages.dev` | production D1 | Live |

**Kanon deployment:** `main` = produksi. Tidak ada push langsung ke `main` tanpa PR merged. Semua deploy via `npx wrangler pages deploy dist --project-name <name>`.

---

## 9. CROSS-CUTTING CONCERNS

### 9.1. Auth & Tenant Isolation
- **Hub (webapp):** single-user founder mode (Fase 0–1) → multi-tenant JWT (Fase 2+).
- **L1 (Sovereign-os-platform):** WAJIB tenant-scoped sejak Day 1. JWT + `tenant_id` di semua query.
- **L2:** inherit `tenant_id` dari L1 policy, fallback single-tenant untuk pilot.
- **L3:** single-tenant per deployment (Private Tower → satu founder, satu instance).
- **L4:** dapat berjalan tanpa auth (anonymous PoC) atau dengan magic-link email.

### 9.2. Audit & Observability
- Semua L1/L2 events wajib ke `governance_events` table (immutable, append-only).
- Daily cron → D1 dump ke R2 (7-day retention min).
- Cloudflare Analytics + Sentry (Fase 2+) + PostHog (Fase 3+).

### 9.3. Secret Management
- Tidak pernah di source code.
- `wrangler secret put` untuk prod, `.dev.vars` untuk local (di `.gitignore`).
- Canon: **No secret exposure** di dokumen, PR description, commit message, journal entry.

### 9.4. Inter-Repo Communication
- **Preferred:** HTTP JSON via public API (dengan signed JWT atau HMAC).
- **Event-driven:** Cloudflare Queues (Fase 3+).
- **Forbidden:** shared database across repos. Setiap repo punya D1 sendiri.
- **Forbidden:** cross-repo import via git submodule/monorepo trick.

---

## 10. CHANGE MANAGEMENT

### 10.1. Kapan DOC 03 HARUS diupdate?

1. Tambah / hapus repo (5 → 6+).
2. Tambah / hapus produk (kode A–P).
3. Pemetaan ulang repo ↔ layer ↔ ring.
4. Perubahan Tier pricing (juga perlu ADR-005 delta).
5. Perubahan kontrak antar-layer (§5.2).

### 10.2. Delta-Update Template

```markdown
# DELTA UPDATE — DOC 03 ARCHITECTURE

**Tanggal:** YYYY-MM-DD
**Versi:** 1.x → 1.(x+1)
**Diusulkan oleh:** <nama>
**Disetujui oleh:** Haidar Faras Maulia

## Ringkasan Perubahan
- [ ] Repo baru: ...
- [ ] Produk baru: ...
- [ ] Re-mapping: ...

## Dokumen turunan yang terdampak
- [ ] DOC 00 Master Index §4, §6
- [ ] DOC 05 Offering Ring
- [ ] DOC 06 Repo Hierarchy
- [ ] maps/repo-product-map.json
- [ ] maps/offering-ring-map.json
- [ ] BOUNDARIES-<repo>.md

## Dampak ke canon
- Canon Law yang tersentuh: ...
- Mitigasi: ...

## Sign-off
- [ ] Founder commit `arch-delta-1.(x+1)-signoff`
```

### 10.3. Aturan Emas
- **DOC 03 adalah sumber kebenaran topologi.** Jika BOUNDARIES.md atau JSON map berbeda dari DOC 03 → DOC 03 menang.
- **JSON map (maps/*.json) adalah machine-readable mirror** dari DOC 03. Update DOC 03 dulu, baru sync JSON.

---

## 11. RINGKASAN EKSEKUTIF (TL;DR)

- **8 repo** = 5 existing + 3 planned. Polyrepo, bukan monorepo.
- **4 layer** = L1 Enterprise → L2 Operational → L3 Founder → L4 Vertical. Hub (webapp) adalah referensi, bukan layer produk.
- **7 Ring** = offering horizontal cross-layer, dari PoC (Ring 1) hingga Advisory (Ring 7).
- **16 produk** = kode A–P, primary owner per repo, co-owner hanya untuk cross-ring (F, L, M).
- **5 tier harga** = T1–T5, frozen per ADR-005 sampai month 6.
- **Canon:** jual per layer, no role collapse, tenant isolation, audit immutable, Ring 5 tidak boleh diskon >20%.

**Efek samping arsitektur:**
- Setiap repo boleh hidup & dideprecate independen tanpa merusak repo lain.
- Klien bisa membeli Ring 1 hari ini dan upgrade ke Ring 5 tanpa migrasi data (karena layer berbeda = data store berbeda, komunikasi via event).
- Founder punya satu Hub tunggal (webapp) untuk melihat semua Ring aktif.

---

**Dokumen terkait:**
- DOC 00 — Master Index (entry point)
- DOC 01 — Blueprint (canon narrative)
- DOC 05 — Offering Ring (detail 7 Ring × 16 produk × 5 tier)
- DOC 06 — Repo Hierarchy (single-vs-multi repo decision)
- DOC 04 — Implementation (tech stack per layer)
- `boundaries/BOUNDARIES-*.md` (5 file)
- `maps/repo-product-map.json` · `maps/offering-ring-map.json`

**Status Dokumen:** ✅ FROZEN v1.0 · 22 April 2026

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
