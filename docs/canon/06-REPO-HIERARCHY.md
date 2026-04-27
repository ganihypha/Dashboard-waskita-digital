# 🗂️ DOC 06 — REPO HIERARCHY STRATEGY

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama:** Haidar Faras Maulia
**Versi Dokumen:** 1.0 · 22 April 2026
**Dokumen induk:** `docs/00-MASTER-INDEX.md` v2.0 · `docs/03-ARCHITECTURE.md` v1.0

> *Keputusan otoritatif: single-vs-multi repo, lifecycle repo, boundary contract, naming convention.*

---

## 1. RINGKASAN KEPUTUSAN

**Final strategi repo:** **MULTI-REPO POLYREPO** dengan `webapp` sebagai **Hub referensi tunggal** (bukan monorepo, bukan mega-repo).

- **5 repo existing** + **3 repo planned** = **8 repo total**.
- Setiap repo punya deploy Cloudflare Pages independen, D1/KV/R2 binding terpisah.
- Hub `webapp` berfungsi sebagai **katalog + orchestrator + dokumentasi**, bukan sebagai "mother repo" yang mengandung source code repo lain.
- `sovereign-workforce-os-docs/` (repo dokumen ini) adalah **satu-satunya repo meta** — menyimpan dokumentasi, BOUNDARIES, dan JSON map, tanpa source code produk.

---

## 2. REPO INVENTORY LENGKAP

### 2.1. Existing (5)

| # | Repo | URL GitHub | Live Domain | Layer | Ring | Status |
|---|---|---|---|---|---|---|
| 1 | `webapp` | github.com/ganihypha/webapp | sovereign-cmd-center.pages.dev | Hub → L3 | 4, 6, 7 | ✅ v6 LIVE |
| 2 | `Sovereign-os-platform` | github.com/ganihypha/Sovereign-os-platform | sovereign-os-platform.pages.dev | L1 | 5 | ✅ v2.2-P22 LIVE |
| 3 | `Lane-eco-budget-control-system` | github.com/ganihypha/Lane-eco-budget-control-system | lane-eco-budget-control.pages.dev | L2 | 3 | ✅ v1.6-H24 LIVE |
| 4 | `Sovereign-ecosystem` (Tower) | github.com/ganihypha/Sovereign-ecosystem | sovereign-orchestrator.pages.dev | L3 | 4 | 🟠 Internal v0.0.1 |
| 5 | `pre-barber-and-coffee` | github.com/ganihypha/pre-barber-and-coffee | barber-coffee-pwt.pages.dev | L4 | 1, 2 | ✅ v1.0.0 LIVE |

### 2.2. Planned (3)

| # | Repo | Target Fase | Layer | Ring | Justifikasi Pembuatan |
|---|---|---|---|---|---|
| 6 | `sovereign-vertical-wl-builder` | Fase 2 (Jul–Sep 2026) | L4 | 2, 6 | Generalisasi pola `pre-barber-and-coffee` → forge white-label per sektor. Pemicu: 1 agency deal Ring 2. |
| 7 | `sovereign-marketplace` | Fase 5 (Jul–Okt 2027) | Hub | 6 | Marketplace publik template + connector. Pemicu: ≥ 10 template internal siap + 20 signed interest. |
| 8 | `sovereign-advisory-crm` | Fase 3 (Okt 2026–Jan 2027) | Hub (internal) | 7 | CRM retainer advisory privat. Pemicu: ≥ 3 retainer aktif. |

### 2.3. Repo Meta (1)

| Repo | Tujuan |
|---|---|
| `sovereign-workforce-os-docs` | Dokumentasi otoritatif (DOC 00–09, BOUNDARIES × 5, maps/*.json). Tidak ada source code produk. Hanya Markdown + JSON. |

---

## 3. OPSI YANG DIPERTIMBANGKAN (TRADE-OFF)

### 3.1. Opsi A — Single Mega-Repo

**Struktur:** Satu repo berisi semua layer + semua produk.

| Pro | Kontra |
|---|---|
| Satu tempat PR review | Blast radius deploy tinggi: satu bug → semua layer down |
| Import cross-layer mudah | Melanggar Canon #2 (no role collapse) |
| Single `package.json` | Tidak bisa jual per layer (Canon #9) |
| | Cloudflare Pages 1-project batas deploy ukuran |
| | Onboarding developer sulit (scope terlalu besar) |

**Verdict:** ❌ **Ditolak.** Melanggar 2 Canon Laws dan memperbesar blast radius.

### 3.2. Opsi B — Monorepo (Nx / Turborepo)

**Struktur:** Satu repo, banyak package (apps/ + packages/).

| Pro | Kontra |
|---|---|
| Shared tooling & lint | Sunk cost build tool (Nx/Turbo config) |
| Atomic cross-package refactor | Setiap perubahan = rebuild banyak app di CI |
| Version lock konsisten | Canon #9 "jual per layer" tetap sulit |
| | Cloudflare Pages monorepo deploy complex (multiple `pages_build_output_dir`) |
| | Boundary enforcement = config-based, bukan physical |

**Verdict:** ❌ **Ditolak untuk produksi.** Tools matang tapi menambah kompleksitas tanpa nilai untuk tim solo → 6 orang.

### 3.3. Opsi C — Polyrepo (Multi-Repo) ✅ **PILIHAN FINAL**

**Struktur:** Satu repo per layer dominan + 1 Hub + 1 meta-docs.

| Pro | Kontra |
|---|---|
| Layer isolation physical (Canon P1) | Harus sync BOUNDARIES + JSON maps manual |
| Deploy independen, blast radius kecil | Cross-repo refactor = koordinasi manual |
| Boundary enforced by repo boundary itself | Shared util = duplikasi atau package npm publik |
| Onboard 1 dev = 1 repo scope | Dokumentasi wajib kuat (DOC 03 + BOUNDARIES) |
| Canon #9 natural fit | |
| Cloudflare Pages 1-project = 1-repo natural fit | |

**Verdict:** ✅ **Dipilih.** Sesuai canon, cocok untuk solo → 6-orang, blast radius minimal.

---

## 4. KEPUTUSAN REPO (FINAL)

### 4.1. Aturan Inti

1. **Satu repo = satu layer dominan.** Hub (`webapp`) pengecualian: hub referensi + shell L3.
2. **Satu repo = maksimal 2 Ring berdekatan.** Bila kebutuhan Ring 3+ muncul → fork atau repo baru.
3. **Setiap repo wajib punya `BOUNDARIES.md`** di root, diturunkan dari DOC 03.
4. **Cross-repo komunikasi hanya via HTTP/Queues**, tidak pernah via shared DB atau git submodule.
5. **Polyrepo adalah canon arsitektur.** Tidak boleh switch ke monorepo tanpa delta ADR-003.

### 4.2. Hub Role (`webapp`)

`webapp` adalah satu-satunya Hub. Peran Hub:

- **Katalog** 16 produk + 7 Ring (halaman publik).
- **Orchestrator** founder: scorecard, sprint, briefs (produk G).
- **Dokumentasi** live dan link ke semua `boundaries/*.md`.
- **Entry point** sales deck, landing page, pilot pack generator.

Peran yang **BUKAN** Hub:
- ❌ Menyimpan source code repo lain (bukan mega-repo).
- ❌ Menjalankan logika bisnis L1/L2 (hanya konsumsi API).
- ❌ Punya D1 schema milik L1/L2 (setiap layer punya D1 sendiri).

### 4.3. Meta-Docs Role (`sovereign-workforce-os-docs`)

Repo dokumen ini:
- Menyimpan DOC 00–09 (otoritatif).
- Menyimpan 5 `BOUNDARIES-*.md` (mirror dari DOC 03 per repo).
- Menyimpan `maps/*.json` (machine-readable).
- **Tidak** mengandung source code produk.
- **Tidak** dideploy ke domain publik (private repo).

---

## 5. REPO LIFECYCLE

### 5.1. Stages

```
proposed → planned → scaffolded → internal → live → maintained → deprecated → archived
```

| Stage | Trigger | Artefact |
|---|---|---|
| **proposed** | Ide di journal DOC 02 | RFC 1 halaman |
| **planned** | Masuk DOC 03 matrix | Entry di `repo-product-map.json` |
| **scaffolded** | `npm create hono@latest` + BOUNDARIES.md draft | Repo GitHub privat |
| **internal** | Deploy staging, dipakai tim | Domain `staging.*.pages.dev` |
| **live** | Deploy production, klien pertama sign | Domain `*.pages.dev` publik |
| **maintained** | SLA aktif, changelog bulanan | Quarterly review |
| **deprecated** | Sunset diumumkan 90 hari | Banner + migrasi path |
| **archived** | GitHub archive, tidak ada deploy | Tag `archived-YYYY-MM-DD` |

### 5.2. Pembuatan Repo Baru (Escalation Required)

Pembuatan repo baru **WAJIB** melewati:

1. **Trigger eksplisit** — terdokumentasi di DOC 02 journal.
2. **Justifikasi layer+ring** — mana Canon yang mendorong repo baru.
3. **Approval founder** — commit `repo-approval-<name>` di `sovereign-workforce-os-docs`.
4. **Entry DOC 03** §3.2 + `repo-product-map.json`.
5. **BOUNDARIES.md draft** sebelum first PR.
6. **Naming compliant** — §6 di bawah.

### 5.3. Deprecation

Repo boleh dideprecate bila:
- Produknya dihapus dari DOC 05 (delta approved).
- Layer/Ring tidak relevan lagi (market shift).
- Merger ke repo lain (jarang terjadi di polyrepo).

**Aturan deprecation:**
- Banner di README + di deploy URL (jika masih aktif).
- 90 hari notice ke klien aktif (kontrak).
- Migrasi path didokumentasikan di DOC 02.
- Final tag `deprecated-YYYY-MM-DD`, lalu `archived-YYYY-MM-DD` setelah 90 hari.

---

## 6. NAMING CONVENTION

### 6.1. Naming Rules

| Element | Rule | Contoh |
|---|---|---|
| Repo name | `<scope>-<function>` lowercase-kebab | `sovereign-vertical-wl-builder` |
| Branch produksi | `main` (tidak `master`) | `main` |
| Feature branch | `feat/<short-slug>` | `feat/lane-audit-v2` |
| Fix branch | `fix/<short-slug>` | `fix/mobile-scroll` |
| Tag release | `v<major>.<minor>.<patch>` | `v2.2.0`, `v6.0.0` |
| D1 database name | `<repo-short>-production` | `sop-production`, `lane-production` |
| Cloudflare Pages project | sama dengan repo name | `sovereign-os-platform` |

### 6.2. Repo Prefix

- `sovereign-*` — repo layer enterprise/hub/advisory (formal).
- `pre-*` — repo PoC / early vertical (boleh rename jadi `sovereign-*` saat naik Ring 2).
- `webapp` — Hub tunggal (tidak pakai prefix `sovereign-`, historically).
- `Lane-eco-*` — repo L2 operational (historically capitalized).

**Penyesuaian v2:** repo baru WAJIB pakai `sovereign-*` lowercase-kebab. Repo existing tetap nama historis untuk menghindari breaking URLs.

### 6.3. Product Code Binding

Kode produk (A–P) **tidak pernah** masuk ke nama repo. Nama repo deskriptif fungsi, bukan kode. Mapping kode → repo di `maps/repo-product-map.json`.

---

## 7. REPO BOUNDARY CONTRACT (SCHEMA)

Setiap `BOUNDARIES-<repo>.md` WAJIB menyertakan 9 section:

1. **Identitas Repo** — nama, URL, owner, layer, ring, status, versi.
2. **Produk yang Dimiliki (Primary)** — kode A–P + deskripsi.
3. **Produk yang Dikonsumsi (Embed)** — cross-ring/cross-layer.
4. **ICP (Ideal Customer Profile)** — buyer segment.
5. **Tier Harga** — T1–T5 yang boleh diikat ke repo.
6. **Allowed Integrations** — whitelist API/webhook.
7. **Forbidden Actions** — blacklist (tenant-crossing, schema mod, dll).
8. **Escalation Path** — kapan PR harus eskalasi founder.
9. **Changelog Pointer** — link ke CHANGELOG.md repo.

Lihat `boundaries/` untuk 5 instance lengkap.

---

## 8. CROSS-REPO COMMUNICATION

### 8.1. Preferred Patterns

| Pattern | Use Case | Tooling |
|---|---|---|
| **HTTP JSON** (signed JWT/HMAC) | Request-response sinkron | Fetch API di Hono handler |
| **Webhook push** | Event 1-way (L4 → L3) | POST + HMAC signature |
| **SSE (Server-Sent Events)** | Stream read-only (L1 → dashboard) | `hono/streaming` |
| **Cloudflare Queues** | Reliable event bus (Fase 3+) | ADR-010 |

### 8.2. Forbidden Patterns

- ❌ Shared D1 database across repo.
- ❌ Git submodule untuk include repo lain.
- ❌ Monorepo package link (tidak pakai monorepo).
- ❌ Direct SQL access dari repo lain ke D1 kita.
- ❌ WebSocket server (gunakan SSE).

---

## 9. SECRET & CREDENTIAL ISOLATION

Setiap repo punya:
- **`.dev.vars`** lokal (gitignored) — untuk wrangler dev.
- **Cloudflare Pages secrets** — via `npx wrangler pages secret put <KEY> --project-name <name>`.
- **GitHub repo secrets** — untuk GitHub Actions CI/CD (Fase 2+).

Tidak ada:
- ❌ Shared secret store antar repo (pakai duplikasi + rotasi).
- ❌ Secret di committed files.
- ❌ Secret di dokumentasi/journal.

**Rotasi rutin:** setiap 90 hari (Fase 3+) atau segera setelah kebocoran terdeteksi.

---

## 10. PR REVIEW FLOW (PER REPO)

### 10.1. Fase 0–1 (Solo)

- Founder = author + reviewer.
- Self-merge diperbolehkan bila Canon checklist lolos.
- Wajib journal entry per PR (DOC 02).

### 10.2. Fase 2 (Tim 3–4)

- 1 reviewer selain author (founder otomatis reviewer default).
- Canon checklist wajib di PR template.
- Deploy preview wajib dicek sebelum merge.

### 10.3. Fase 3+ (Tim 6+)

- 1 reviewer + 1 approver (founder untuk L1/L2 changes).
- GitHub Actions wajib green.
- CODEOWNERS per layer aktif.

---

## 11. MATRIX KEPUTUSAN: KAPAN BIKIN REPO BARU?

| Pertanyaan | Ya → | Tidak → |
|---|---|---|
| Apakah fitur ini melintas layer (L1↔L4)? | Repo baru atau eskalasi arsitektur | Tetap di repo existing |
| Apakah fitur menambah Ring baru di repo existing yang sudah 2 Ring? | Repo baru | Tetap di repo existing |
| Apakah fitur butuh D1 schema isolated (multi-tenant/regulated)? | Repo baru (biasanya L1) | Tetap di repo existing |
| Apakah fitur ini jual ke buyer berbeda tier (T1 vs T5)? | Repo baru jika beda layer | Tetap jika layer sama |
| Apakah fitur ini boleh gagal terpisah dari Hub? | Repo baru | Tetap di Hub |
| Apakah fitur ini akan dikelola tim berbeda (≥ Fase 3)? | Repo baru | Tetap di repo existing |

Semua jawaban "ya" = justifikasi kuat repo baru. Minimal 2 "ya" untuk approval.

---

## 12. RINGKASAN CANON-REPO

- **Canon Law #2** (No role collapse) → **1 repo = 1 layer dominan**.
- **Canon Law #4** (Tenant isolation) → **D1 per repo**, tidak ada shared DB.
- **Canon Law #9** (Sell per layer) → **Polyrepo**, bukan monorepo.
- **Canon Law #11** (Pricing discipline) → **Tier di-bind ke repo**, tidak lintas repo tanpa add-on.
- **Canon Law #12** (Deploy discipline) → **1 repo = 1 Cloudflare Pages project**.

---

**Dokumen terkait:**
- DOC 03 — Architecture (matrix otoritatif)
- DOC 04 — Implementation (tech stack + ADR-003, ADR-010)
- DOC 01 — Blueprint (Canon Laws)
- `boundaries/BOUNDARIES-*.md` (5 file per repo existing)
- `maps/repo-product-map.json`

**Status Dokumen:** ✅ FROZEN v1.0 · 22 April 2026 · Delta hanya lewat ADR-003

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
