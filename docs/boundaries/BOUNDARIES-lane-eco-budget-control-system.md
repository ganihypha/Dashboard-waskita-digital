# 🔒 BOUNDARIES — `Lane-eco-budget-control-system` (L2 Operational Control)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 22 April 2026
**Dokumen induk:** `docs/03-ARCHITECTURE.md` v1.0 · `docs/06-REPO-HIERARCHY.md` v1.0

> *Kontrak boundary untuk repo Layer 2 Operational Control. DOC 03 menang saat konflik.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `Lane-eco-budget-control-system` |
| URL GitHub | `github.com/ganihypha/Lane-eco-budget-control-system` |
| Owner | `ganihypha` |
| Domain produksi | `lane-eco-budget-control.pages.dev` |
| Layer dominan | **L2 Operational Control** |
| Ring utama | **Ring 3** |
| Ring sekunder | — (produk F boleh dipakai mode Ring 7 via `sovereign-advisory-crm`) |
| Status | ✅ LIVE v1.6-H24 |
| D1 binding | `DB` (lane-production) |
| KV binding | `KV` (budget counter real-time) |
| R2 binding | `R2` (lane-snapshot harian) |

---

## 2. PRODUK YANG DIMILIKI (PRIMARY OWNER)

| Kode | Produk | Ring | Tier |
|---|---|---|---|
| **D** | Lane Control Pack | 3 | T3 |
| **E** | Prompt Budget Governance Pack | 3 | T3 |
| **F** | Master Architect Context Pack | 3 / 7 | T3 / Add-on |

---

## 3. PRODUK YANG DIKONSUMSI (EMBED)

| Kode | Produk | Repo Pemilik | Mode |
|---|---|---|---|
| A, B, C | L1 Governance | `Sovereign-os-platform` | Read-only policy (HTTP). Kirim audit event keluar (push). |

**Co-owner:**
- Produk **F** di-shared dengan `sovereign-advisory-crm` untuk mode Ring 7 (advisory). Schema tetap milik `Lane-eco-*`.

---

## 4. ICP (IDEAL CUSTOMER PROFILE)

- **Primary:** Operator multi-brand (5–50 brand/akun), AI-heavy team, agency ops lead.
- **Sekunder:** Founder tier-4 yang butuh budget discipline internal.
- **Bukan ICP:** UMKM (Ring 1), individual founder hobbyist, enterprise regulated (Ring 5).

---

## 5. TIER HARGA YANG BOLEH DIIKAT

- **T3 Control** (primary) — Setup Rp 15–40 jt / Monthly Rp 2–6 jt / Kontrak min 12 bulan.
- **Add-on:** Custom flow (+Rp 3–10 jt), Governance retainer (+Rp 1,5–5 jt/mo), Advisory Ring 7 (+Rp 5–20 jt/mo).

**Dilarang mengikat T1, T2, T4, T5 langsung.**

---

## 6. ALLOWED INTEGRATIONS (WHITELIST)

| Integrasi | Tujuan | Fase |
|---|---|---|
| Cloudflare D1 / KV | Lane + budget counter | F0+ |
| Cloudflare R2 | Lane snapshot harian | F1+ |
| Webhook ingress | Event dari sistem klien | F0+ |
| SSE (Server-Sent Events) | Real-time budget stream | F0+ |
| HTTP push ke L1 | Audit event | F1+ |
| Sentry | Error tracking | F2 |
| Cloudflare Queues | Inter-repo event (ADR-010) | F3 |

---

## 7. FORBIDDEN ACTIONS (BLACKLIST)

1. ❌ WebSocket server (pakai SSE di Workers).
2. ❌ Query tanpa `tenant_id` (Canon #4).
3. ❌ Membypass policy L1 (tenant config / budget cap dari L1 wajib dihormati).
4. ❌ Menyimpan data L3/L4 di D1 `lane-production`.
5. ❌ Cross-repo D1 access.
6. ❌ Bypass audit event ke L1 (setiap budget change wajib append ke L1).
7. ❌ Bundling Ring 3 dengan Ring 5 di single SKU (Canon #9).
8. ❌ Simpan secret di committed file (Canon #10).

---

## 8. ESCALATION PATH (STOP & ASK)

Wajib eskalasi bila:

- Perubahan schema `lanes` atau `budget_events`.
- Penambahan resource: onboarding operator baru di production.
- Perubahan rumus budget cap / prompt budget.
- Aktivasi mode Ring 7 (advisory) — koordinasi dengan `sovereign-advisory-crm`.
- SSE endpoint baru yang meng-expose data lintas tenant.
- Custom domain klien di-point ke instance Lane-Eco (multi-tenant single-binding).

Format: DOC 09 §10.

---

## 9. CHANGELOG POINTER

- `CHANGELOG.md` di root repo.
- Journal entry di repo meta-docs `docs/02-JOURNAL.md`.
- Current: `v1.6-H24` (22 Apr 2026).

---

**Canon quick-check:**
- [ ] Canon #4 Tenant Isolation — semua query scoped.
- [ ] Canon #5 Audit Immutable — event ke L1 terkirim & append-only.
- [ ] Canon #6 Layer Isolation — tidak menjalankan logika L1/L3/L4.
- [ ] Canon #7 Ring Boundary — Ring 3 primary, F boleh Ring 7 mode only.
- [ ] Canon #10 No Secret Exposure.
- [ ] Canon #12 Deployment — `main` = prod.

---

**Status:** ✅ LIVE v1.0 · Review tiap akhir fase
