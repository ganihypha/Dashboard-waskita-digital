# 🔒 BOUNDARIES — `webapp` (Sovereign Command Center · Hub)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 22 April 2026
**Dokumen induk:** `docs/03-ARCHITECTURE.md` v1.0 · `docs/06-REPO-HIERARCHY.md` v1.0

> *Kontrak boundary untuk repo Hub. DOC 03 menang saat konflik.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `webapp` |
| URL GitHub | `github.com/ganihypha/webapp` |
| Owner | `ganihypha` / Haidar Faras Maulia |
| Domain produksi | `sovereign-cmd-center.pages.dev` |
| Layer dominan | **Hub** (referensi tunggal) + shell L3 |
| Ring utama | **Ring 4** (Private Command) |
| Ring sekunder | Ring 6 (Marketplace katalog), Ring 7 (Advisory entry point) |
| Status | ✅ LIVE v6 (22 Apr 2026) |
| D1 binding | `DB` (webapp-production) — aktif Fase 2+ |
| KV binding | — |
| R2 binding | — |

---

## 2. PRODUK YANG DIMILIKI (PRIMARY OWNER)

| Kode | Produk | Ring | Tier | Catatan |
|---|---|---|---|---|
| **G** | Founder Command Center | 4 | T4 | Flagship Ring 4. Shell L3 di Hub. |
| **P** | Connector / Template Marketplace (katalog) | 6 | T1–T2 | Katalog permukaan di Hub; delivery & transaksi di `sovereign-marketplace` (Fase 5). |

**Aggregator-only di Hub (bukan primary owner):**
- **F** Master Architect Context Pack — mode advisory entry point (link keluar ke `sovereign-advisory-crm`).

---

## 3. PRODUK YANG DIKONSUMSI (EMBED / LINK-OUT)

| Kode | Produk | Repo Pemilik | Mode Konsumsi |
|---|---|---|---|
| A, B, C | Governance Core / Layer / Platform | `Sovereign-os-platform` | Link-out + ringkasan status via HTTP read-only |
| D, E, F | Lane / Prompt / Context Pack | `Lane-eco-budget-control-system` | Link-out + embed widget SSE (future) |
| H, I | Private Tower / Revenue Intel | `Sovereign-ecosystem` | Link-out only (Tower privat) |
| J | Barber + Coffee Planner | `pre-barber-and-coffee` | Link-out + katalog snippet |
| K, L, M | WL Pack / Playbook / Sprint | `sovereign-vertical-wl-builder` | Link-out (Fase 2+) |

**Aturan embed:** hanya HTTP read-only + signed JWT/HMAC. Dilarang menulis langsung ke D1 repo lain.

---

## 4. ICP (IDEAL CUSTOMER PROFILE)

- **Primary:** Founder / Venture Builder Indonesia (Ring 4, T4).
- **Sekunder (via katalog):** semua segment yang eksplorasi offering (top-of-funnel).
- **Bukan ICP:** end-user UMKM (arahkan ke L4 `pre-barber-and-coffee`) dan enterprise procurement team (arahkan ke L1 `Sovereign-os-platform`).

---

## 5. TIER HARGA YANG BOLEH DIIKAT

- **T4 Founder** (primary untuk G) — Setup Rp 35–90 jt / Monthly Rp 5–15 jt.
- **T1 Entry** (via katalog Marketplace / P) — Rp 3–7,5 jt setup.
- **Add-on Ring 7 Advisory** — Rp 5–20 jt/mo retainer.

**Dilarang mengikat:** T3 Control, T5 Enterprise langsung dari Hub (arahkan ke repo pemilik).

---

## 6. ALLOWED INTEGRATIONS (WHITELIST)

| Integrasi | Tujuan | Fase |
|---|---|---|
| Cloudflare Pages | Deploy | F0+ |
| GitHub Actions (nanti) | CI/CD | F2+ |
| Resend | Transactional email leads | F2 |
| PostHog | Analytics Hub | F2 |
| Sentry | Error tracking Hub | F2 |
| Stripe / Xendit / Midtrans | Payment Ring 4 sign | F3 |
| Cloudflare Turnstile | Anti-bot form | F1 |

---

## 7. FORBIDDEN ACTIONS (BLACKLIST)

1. ❌ Menyimpan atau memproses data tenant L1/L2 di D1 Hub (mereka punya D1 sendiri).
2. ❌ Menulis ke D1 repo lain (cross-repo write) — hanya HTTP read-only.
3. ❌ Menjadi "mother repo" (tidak include source code repo lain via submodule/monorepo).
4. ❌ Mengeksekusi keputusan finansial/kontrak otomatis tanpa konfirmasi founder.
5. ❌ Meng-embed product L1 (A, B, C) beyond link-out (melanggar Canon #6 Layer Isolation).
6. ❌ Menjalankan logika Ring 3 (Lane Control) di Hub — harus via API ke `Lane-eco-*`.
7. ❌ Bundling lintas layer jadi satu SKU (Canon #9).
8. ❌ Menyimpan secret di committed file (Canon #10).

---

## 8. ESCALATION PATH (STOP & ASK FOUNDER)

Wajib eskalasi bila PR/task menyentuh:

- Rename Hub atau perubahan domain `sovereign-cmd-center.pages.dev`.
- Tambah produk baru di katalog (perlu entry DOC 03 + DOC 05 + JSON map).
- Migrasi localStorage → D1 (ADR-006 schedule).
- Perubahan pricing display (T-tier) di Hub.
- Integrasi payment provider baru.
- Custom domain binding (mis. `app.sovereign-workforce.com`).

Format eskalasi: DOC 09 §10.

---

## 9. CHANGELOG POINTER

- Release notes per versi: `CHANGELOG.md` di root repo `webapp`.
- Journal entry per PR non-trivial: `docs/02-JOURNAL.md` (repo meta-docs).
- Commit tag: `v<major>.<minor>.<patch>` sesuai SemVer.
- Current: `v6.0.0` (22 Apr 2026).

---

**Canon quick-check (WAJIB lulus sebelum merge):**
- [ ] Canon #1 Human Confirmation — tidak ada auto-decision finansial.
- [ ] Canon #6 Layer Isolation — Hub tidak menjalankan logika L1/L2.
- [ ] Canon #8 Hub Referensi Tunggal — tidak ada "hub alternatif" dibuat.
- [ ] Canon #10 No Secret Exposure — diff bersih dari API key.
- [ ] Canon #12 Deployment Canon — build lalu `wrangler pages deploy dist`.

---

**Status:** ✅ LIVE v1.0 · Review tiap akhir fase
