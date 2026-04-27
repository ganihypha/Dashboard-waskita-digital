# 🔒 BOUNDARIES — `Sovereign-ecosystem` (L3 Private Command · Tower)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 22 April 2026
**Dokumen induk:** `docs/03-ARCHITECTURE.md` v1.0 · `docs/06-REPO-HIERARCHY.md` v1.0

> *Kontrak boundary untuk repo Layer 3 Private Command (Tower). DOC 03 menang saat konflik.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `Sovereign-ecosystem` (internal codename: Tower) |
| URL GitHub | `github.com/ganihypha/Sovereign-ecosystem` |
| Owner | `ganihypha` |
| Domain produksi (internal) | `sovereign-orchestrator.pages.dev` |
| Layer dominan | **L3 Private Command** |
| Ring utama | **Ring 4** |
| Ring sekunder | — |
| Status | 🟠 Internal v0.0.1 (belum publik) |
| D1 binding | `DB` (tower-production, single-tenant per deployment) |
| KV binding | — |
| R2 binding | `R2` (export + backup) |

**Catatan:** Nama repo historis "Sovereign-ecosystem" **tidak** sama dengan umbrella "Sovereign Ecosystem" (legacy v1). Mulai v2, umbrella resmi adalah "Sovereign Workforce OS"; repo ini tetap pakai nama lama untuk hindari breaking.

---

## 2. PRODUK YANG DIMILIKI (PRIMARY OWNER)

| Kode | Produk | Ring | Tier |
|---|---|---|---|
| **H** | Private Sovereign Tower | 4 | T4 |
| **I** | Revenue Intelligence Chamber | 4 | T4 |

**Catatan:** Produk **G** (Founder Command Center) dimiliki `webapp` sebagai shell Hub, bukan Tower.

---

## 3. PRODUK YANG DIKONSUMSI (EMBED / LINK)

| Kode | Produk | Repo Pemilik | Mode |
|---|---|---|---|
| A, B, C | L1 Governance | `Sovereign-os-platform` | Policy read-only (HTTP) |
| D, E, F | L2 Lane-Eco | `Lane-eco-budget-control-system` | Read-only summary (HTTP) |
| P | Marketplace katalog | `sovereign-marketplace` (Fase 5) | Link-out |

**Tidak boleh** write cross-repo. Semua inbound data via HTTP signed JWT/HMAC.

---

## 4. ICP (IDEAL CUSTOMER PROFILE)

- **Primary:** Founder / Venture Builder dengan 1–5 venture aktif, revenue bulanan Rp 50 jt+.
- **Sekunder:** Eksekutif C-level yang ingin "war room" privat untuk orkestrasi agen AI.
- **Bukan ICP:** Agency (Ring 2), enterprise (Ring 5), UMKM (Ring 1).

---

## 5. TIER HARGA YANG BOLEH DIIKAT

- **T4 Founder** (primary) — Setup Rp 35–90 jt / Monthly Rp 5–15 jt / Kontrak min 12 bulan.
- **Add-on:** Custom flow (+Rp 3–10 jt), Premium SLA (+Rp 3–20 jt/mo), Advisory Ring 7 (+Rp 5–20 jt/mo), Private deployment custom domain (+Rp 10–30 jt setup).

**Dilarang mengikat T1, T2, T3, T5 langsung.**

---

## 6. ALLOWED INTEGRATIONS (WHITELIST)

| Integrasi | Tujuan | Fase |
|---|---|---|
| Cloudflare D1 / R2 | Founder briefs + export | F0+ |
| Magic-link email (Resend) | Auth single-founder | F2 |
| Chart.js CDN | Dashboard visualisasi | F2 |
| Stripe / Xendit / Midtrans | Payment Ring 4 sign | F3 |
| Slack / Discord webhook | Founder brief notification | F3 |
| Sentry | Error tracking | F2 |

---

## 7. FORBIDDEN ACTIONS (BLACKLIST)

1. ❌ Multi-tenant di satu deployment. Setiap Tower = satu founder = satu Cloudflare Pages project.
2. ❌ Shared D1 dengan repo lain.
3. ❌ Menjalankan logika Ring 3 (Lane Control) atau Ring 5 (Enterprise policy) — konsumsi saja.
4. ❌ Menyimpan data klien Ring 1/Ring 2 di D1 Tower.
5. ❌ Auto-decision finansial tanpa konfirmasi founder (Canon #1).
6. ❌ Expose data Tower via API publik (semua endpoint wajib auth).
7. ❌ Bundling Ring 4 dengan Ring 5 sebagai single SKU (Canon #9).
8. ❌ Simpan secret di committed file (Canon #10).

---

## 8. ESCALATION PATH (STOP & ASK)

Wajib eskalasi bila:

- Deployment Tower baru untuk founder baru (1 Tower = 1 Cloudflare Pages project).
- Custom domain founder (mis. `command.foundername.com`).
- Perubahan schema `founder_briefs`.
- Integrasi data pipeline eksternal (mis. Google Analytics, Shopify).
- Private share link ke pihak ketiga (butuh NDA klien).
- Transisi dari internal v0.0.1 → v1.0 publik (butuh sign-off fase).

Format: DOC 09 §10.

---

## 9. CHANGELOG POINTER

- `CHANGELOG.md` di root repo.
- Journal entry di repo meta-docs `docs/02-JOURNAL.md`.
- Current: `v0.0.1` internal (22 Apr 2026) — target v1.0 Fase 3.

---

**Canon quick-check:**
- [ ] Canon #1 Human Confirmation — no auto-decision finansial.
- [ ] Canon #6 Layer Isolation — L3 tidak menjalankan logika L1/L2/L4.
- [ ] Canon #7 Ring Boundary — Ring 4 primary only.
- [ ] Canon #8 Hub Referensi Tunggal — Tower BUKAN hub, hanya L3 private.
- [ ] Canon #10 No Secret Exposure.
- [ ] Canon #12 Deployment — 1 Tower = 1 Pages project.

---

**Status:** 🟠 INTERNAL v1.0 · Promote ke publik hanya setelah sign-off fase 3
