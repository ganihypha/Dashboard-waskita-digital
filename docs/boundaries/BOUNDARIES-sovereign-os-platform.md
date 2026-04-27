# 🔒 BOUNDARIES — `Sovereign-os-platform` (L1 Enterprise Governance)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 22 April 2026
**Dokumen induk:** `docs/03-ARCHITECTURE.md` v1.0 · `docs/06-REPO-HIERARCHY.md` v1.0

> *Kontrak boundary untuk repo Layer 1 Enterprise Governance. DOC 03 menang saat konflik.*

---

## 1. IDENTITAS REPO

| Field | Value |
|---|---|
| Nama repo | `Sovereign-os-platform` |
| URL GitHub | `github.com/ganihypha/Sovereign-os-platform` |
| Owner | `ganihypha` |
| Domain produksi | `sovereign-os-platform.pages.dev` |
| Layer dominan | **L1 Enterprise Governance** |
| Ring utama | **Ring 5** |
| Ring sekunder | — |
| Status | ✅ LIVE v2.2-P22 |
| D1 binding | `DB` (sop-production) |
| KV binding | `KV` (policy cache) |
| R2 binding | `R2` (audit-backup) |

---

## 2. PRODUK YANG DIMILIKI (PRIMARY OWNER)

| Kode | Produk | Ring | Tier |
|---|---|---|---|
| **A** | Sovereign Governance Core | 5 | T5 |
| **B** | AI Governance Operating Layer | 5 | T5 |
| **C** | Multi-Tenant Control Platform | 5 | T5 |

---

## 3. PRODUK YANG DIKONSUMSI (EMBED)

| Kode | Produk | Repo Pemilik | Mode |
|---|---|---|---|
| — | — | — | Tidak ada. L1 adalah lapisan paling dasar; hanya di-publish ke layer di atasnya. |

**Inbound:** L2 `Lane-eco-*` mengirim audit event ke L1. L3 `Sovereign-ecosystem` mengambil policy read-only.

---

## 4. ICP (IDEAL CUSTOMER PROFILE)

- **Primary:** Holding / BUMN / Regulated Enterprise (fintech, health, telco) di Indonesia.
- **Sekunder:** Large agency / Big4 consulting consuming via partnership (Ring 7 entry).
- **Bukan ICP:** UMKM, individual founder, single-brand operator.

---

## 5. TIER HARGA YANG BOLEH DIIKAT

- **T5 Enterprise** (primary) — Setup Rp 50–200 jt / Monthly Rp 5–15 jt / Kontrak min 24 bulan.
- **Add-on:** Custom flow (+Rp 3–10 jt), Premium SLA 99.9% (+Rp 3–20 jt/mo), Compliance pack SOC2/ISO (+Rp 20–50 jt/year), Private deployment (+Rp 10–30 jt).

**Dilarang mengikat T1–T4 langsung di L1.** Mereka dimiliki repo layer lain.

**Diskon T5:** max 20% tanpa approval founder (Canon #11).

---

## 6. ALLOWED INTEGRATIONS (WHITELIST)

| Integrasi | Tujuan | Fase |
|---|---|---|
| Cloudflare D1 / KV / R2 | Storage | F0+ |
| JWT (custom) | Auth + tenant_id | F0+ |
| Sentry | Error tracking | F2 |
| PostHog | Usage analytics (self-host option) | F3 |
| Cloudflare Queues | Inter-repo event (ADR-010) | F3 |
| Slack / PagerDuty | Incident alert | F3 |
| SAML / OIDC (via Clerk/Auth0) | Enterprise SSO | F4 |
| Intercom | Customer support enterprise | F4 |

---

## 7. FORBIDDEN ACTIONS (BLACKLIST)

1. ❌ Query tanpa `tenant_id` scope (Canon #4 Tenant Isolation).
2. ❌ DELETE atau UPDATE pada `governance_events` (append-only, Canon #5).
3. ❌ String concat SQL (selalu parameterized).
4. ❌ Shared D1 dengan repo lain (setiap repo punya D1 sendiri).
5. ❌ Membuka API endpoint tanpa auth JWT (kecuali `/health`).
6. ❌ Menyimpan secret di code / committed file (Canon #10).
7. ❌ Bundling Ring 5 dengan Ring 1–4 sebagai single SKU (Canon #9).
8. ❌ Diskon T5 > 20% tanpa approval Founder (Canon #11).
9. ❌ Cross-layer logic (menjalankan logika L2/L3/L4) — L1 adalah dasar, bukan orchestrator.

---

## 8. ESCALATION PATH (STOP & ASK)

Wajib eskalasi bila:

- Tambah/ubah tabel `tenants` atau `governance_events`.
- Tambah tenant baru production (harus approve founder + kontrak signed).
- Perubahan policy engine / retention audit log.
- SOC2 / ISO27001 track milestone.
- Diskon T5 > 20%.
- Vendor enterprise SSO decision (Clerk vs Auth0 vs custom).
- Custom domain enterprise (mis. `gov.kliencorp.com` pointing ke instance).

Format: DOC 09 §10.

---

## 9. CHANGELOG POINTER

- `CHANGELOG.md` di root repo.
- ADR tambahan ke repo meta-docs (`docs/04-IMPLEMENTATION.md` §12).
- Current: `v2.2-P22` (22 Apr 2026).

---

**Canon quick-check:**
- [ ] Canon #4 Tenant Isolation — semua query scoped.
- [ ] Canon #5 Audit Immutable — `governance_events` append-only.
- [ ] Canon #6 Layer Isolation — tidak jalankan logika L2–L4.
- [ ] Canon #9 Sell Per Layer — tidak bundling Ring 5 dengan Ring lain.
- [ ] Canon #10 No Secret Exposure.
- [ ] Canon #11 Pricing Discipline — diskon ≤ 20%.
- [ ] Canon #12 Deployment — `main` = production, Pages 1-project.

---

**Status:** ✅ LIVE v1.0 · Review tiap akhir fase
