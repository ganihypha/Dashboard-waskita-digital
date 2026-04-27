# 🔒 BOUNDARIES — `pre-barber-and-coffee` (L4 Vertical · Ring 1/Ring 2)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 22 April 2026
**Dokumen induk:** `docs/03-ARCHITECTURE.md` v1.0 · `docs/06-REPO-HIERARCHY.md` v1.0

> *Kontrak boundary untuk repo Layer 4 Vertical (entry / PoC). DOC 03 menang saat konflik.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `pre-barber-and-coffee` |
| URL GitHub | `github.com/ganihypha/pre-barber-and-coffee` |
| Owner | `ganihypha` |
| Domain produksi | `barber-coffee-pwt.pages.dev` |
| Layer dominan | **L4 Vertical Business** |
| Ring utama | **Ring 1** (Vertical Outcome) |
| Ring sekunder | **Ring 2** (White-Label, siap fork ke `sovereign-vertical-wl-builder`) |
| Status | ✅ LIVE v1.0.0 |
| D1 binding | `DB` (bc-production) — aktif Fase 2+ |
| KV binding | — |
| R2 binding | — |

---

## 2. PRODUK YANG DIMILIKI (PRIMARY OWNER)

| Kode | Produk | Ring | Tier |
|---|---|---|---|
| **J** | Barber + Coffee Business Planner | 1 | T1 |

**Roadmap fork (Fase 3):** produk **N** FashionKas dan **O** ResellerKas akan di-fork dari repo ini ke repo L4 baru (bukan repo ini). Pola arsitektur tetap sama.

---

## 3. PRODUK YANG DIKONSUMSI (EMBED)

| Kode | Produk | Repo Pemilik | Mode |
|---|---|---|---|
| P | Marketplace katalog | `sovereign-marketplace` (Fase 5) | Link-out masuk ke Ring 6 |

**Tidak** meng-embed L1/L2/L3. L4 berdiri sendiri (PWA-ready, offline-capable).

---

## 4. ICP (IDEAL CUSTOMER PROFILE)

- **Primary:** UMKM calon owner barbershop / coffee shop di Indonesia, modal Rp 20–200 jt.
- **Sekunder (Ring 2):** Agency / konsultan kecil yang mau rebrand dashboard untuk klien mereka.
- **Bukan ICP:** Operator multi-brand 20+ (arahkan ke Ring 3), founder multi-venture (Ring 4), enterprise (Ring 5).

---

## 5. TIER HARGA YANG BOLEH DIIKAT

- **T1 Entry** (primary) — Setup Rp 3–7,5 jt / Monthly Rp 300–750 rb / Kontrak min 3 bulan.
- **T2 White-Label** (bila di-fork ke WL Builder) — Rp 10–25 jt setup / Rp 1–3 jt/mo.

**Dilarang mengikat T3, T4, T5 langsung.**

**Diskon pilot:** 50% off setup max 3 klien pertama (promo Fase 2).

---

## 6. ALLOWED INTEGRATIONS (WHITELIST)

| Integrasi | Tujuan | Fase |
|---|---|---|
| Cloudflare Pages | Deploy | F0+ |
| localStorage | Dashboard client-first | F0+ |
| D1 (Fase 2+) | Sync multi-device | F2 |
| PWA + service worker | Offline capability | F2 |
| Resend (magic-link) | Optional auth | F2 |
| Chart.js CDN | Visualisasi BEP/RAB | F0+ |
| PostHog | Product analytics | F3 |
| Xendit / Midtrans | Payment setup fee | F2 |

---

## 7. FORBIDDEN ACTIONS (BLACKLIST)

1. ❌ Menyimpan data tenant L1/L2 di D1.
2. ❌ Membaca/menulis D1 repo lain.
3. ❌ Menjalankan logika Ring 3 (Lane Control) atau Ring 5 (governance enterprise).
4. ❌ Bundling Ring 1 dengan Ring 4/5 di single SKU (Canon #9).
5. ❌ Auto-decision finansial klien (Canon #1).
6. ❌ Simpan secret di committed file (Canon #10).
7. ❌ Fork untuk sektor baru (FashionKas/ResellerKas) **di dalam** repo ini — harus repo baru (Canon #6).

---

## 8. ESCALATION PATH (STOP & ASK)

Wajib eskalasi bila:

- Fork sektor baru (N/O) → butuh repo baru + entry DOC 03 + JSON map.
- Promote repo dari `pre-*` → `sovereign-*` (rename, breaking URL).
- Migrasi localStorage → D1 (ADR-006 schedule).
- Aktivasi Ring 2 via `sovereign-vertical-wl-builder` (koordinasi cross-repo).
- Custom domain klien white-label.

Format: DOC 09 §10.

---

## 9. CHANGELOG POINTER

- `CHANGELOG.md` di root repo.
- Journal entry di repo meta-docs `docs/02-JOURNAL.md`.
- Current: `v1.0.0` (22 Apr 2026).

---

**Canon quick-check:**
- [ ] Canon #3 Proof Before Scale — fitur baru validasi 2 pilot dulu.
- [ ] Canon #6 Layer Isolation — L4 tidak menjalankan logika lain.
- [ ] Canon #7 Ring Boundary — Ring 1 primary, Ring 2 hanya via fork ke WL Builder.
- [ ] Canon #9 Sell Per Layer — tidak bundling ke Ring 4/5.
- [ ] Canon #10 No Secret Exposure.
- [ ] Canon #12 Deployment — Pages 1-project.

---

**Status:** ✅ LIVE v1.0 · Review tiap akhir fase
