# 👥 DOC 07 — TEAM BUILDING & HIRING (v2)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama:** Haidar Faras Maulia
**Versi Dokumen:** 2.0 · 22 April 2026
**Sebelumnya:** v1.0 (22 Apr 2026)

> *6-role hiring plan, JD template, platform sourcing, budget per fase, onboarding ritme.*

---

## 0. PERUBAHAN v1 → v2

| # | Perubahan | Dampak |
|---|---|---|
| 1 | Rename umbrella "Sovereign Ecosystem" → "Sovereign Workforce OS" di semua JD | §3 JD Template |
| 2 | Tambahkan tanggung jawab update BOUNDARIES.md & JSON maps di role Product Engineer | §3.2 |
| 3 | Tambahkan role part-time "Ring Curator" (opsional, Fase 3+) | §2.2 |
| 4 | Budget total bulan 10–18 direvisi dari Rp 123 jt → Rp 123 jt (tidak berubah) | §4 |
| 5 | Tambahkan aturan "tidak hire senior FTE sebelum MRR ≥ Rp 15 jt" (Canon guardrail) | §5 |

---

## 1. FILOSOFI HIRING

1. **Pilot-led hiring.** Hire saat revenue atau pipeline sudah membutuhkan — jangan hire untuk "proyeksi".
2. **Freelancer → Part-time → Full-time.** Tidak langsung FTE sebelum validasi 2 bulan.
3. **Founder-first.** Founder tidak hire peran yang tidak bisa dia "critique" (minimal tahu 60%).
4. **Canon-aligned.** Kandidat wajib setuju Canon Laws (DOC 01 §10) saat signing NDA.
5. **Remote-first Indonesia.** WIB timezone, async-first, video call hanya untuk weekly sync + interview.

---

## 2. HIRING PLAN (6-ROLE UTAMA)

### 2.1. Roster Inti

| # | Role | Hire Bulan | Skema | Gaji Bulanan (IDR) | Layer Fokus |
|---|---|---|---|---|---|
| 1 | **Landing Page Engineer** (Hono + Tailwind) | Bulan 1 | Freelance project | 5–8 jt (project) | Hub / Landing |
| 2 | **Product Engineer** (full-stack Hono/Cloudflare) | Bulan 2 | Part-time → FTE | 12–18 jt | L2 + Hub |
| 3 | **Pilot Success Manager** | Bulan 4 | Part-time → FTE | 8–12 jt | L4 + Ring 1/2 |
| 4 | **GTM / Sales Lead** | Bulan 5 | Part-time → FTE | 10–15 jt (+ komisi) | Ring 3–5 |
| 5 | **Compliance / Ops Lead** | Bulan 8 | Part-time → FTE | 10–15 jt | L1 (Ring 5 readiness) |
| 6 | **Senior Product Engineer / Tech Lead** | Bulan 10 | FTE | 25–35 jt | L1 + L2 leadership |

### 2.2. Roster Pendukung (Opsional Fase 3+)

| Role | Kapan | Skema | Gaji |
|---|---|---|---|
| **Ring Curator** (content/playbook per sektor) *(NEW v2)* | Bulan 6+ | Part-time | 5–8 jt |
| **Designer (brand + UI)** | Bulan 3+ | Freelance per proyek | 5–10 jt/proyek |
| **Content Writer (proof assets)** | Bulan 5+ | Freelance | 3–5 jt/bulan |
| **QA / Test Engineer** | Bulan 12+ | Part-time | 8–12 jt |

---

## 3. JD TEMPLATE (RINGKAS PER ROLE)

### 3.1. Landing Page Engineer

- **Mission:** Ship landing page v1 (Sovereign Workforce OS) live di 2 minggu, SEO-ready, form terintegrasi.
- **Stack wajib:** Hono, Vite, Tailwind (CDN → integrated), Cloudflare Pages.
- **Deliverable:** `sovereign-workforce-os.pages.dev` live + 3 varian hero + Turnstile form + Plausible/PostHog integration.
- **Success criteria:** Lighthouse ≥ 90 · CTR form ≥ 3%.
- **Not doing:** Backend API, auth, D1 schema.

### 3.2. Product Engineer (Full-Stack)

- **Mission:** Maintain `webapp` Hub + build Lane-Eco v2 + bantu migrasi localStorage → D1.
- **Stack wajib:** Hono, TypeScript strict, D1, KV, Wrangler, git/GitHub.
- **Deliverable:** Monthly velocity ≥ 2 feature PR + 0 canon violation.
- **Tanggung jawab v2:** Update `BOUNDARIES-*.md` dan `maps/*.json` saat ada delta topologi (ADR-009 DoD).
- **Not doing:** Sales, compliance sign-off.

### 3.3. Pilot Success Manager

- **Mission:** Onboard 3 pilot pertama Ring 1, dokumentasikan case study, feedback loop ke engineering.
- **Skill wajib:** Komunikasi klien UMKM/agency, basic product analytics, Notion/Slack fluent.
- **Deliverable:** 3 case study publishable + NPS ≥ 50.
- **Not doing:** Coding, pricing negotiation.

### 3.4. GTM / Sales Lead

- **Mission:** Pipeline 20 warm leads/bulan, close 3 pilot/bulan di Ring 1–3.
- **Skill wajib:** B2B SaaS Indonesia, sales deck fluent, CRM discipline.
- **Deliverable:** MRR contribution + pipeline report mingguan.
- **Komisi:** 10% one-time fee dari setup Ring 1–3, 5% dari MRR 6 bulan pertama.
- **Not doing:** Delivery, compliance, tech spec.

### 3.5. Compliance / Ops Lead

- **Mission:** Siapkan dokumen DDQ + SOC2 track + SLA template + ISO27001 readiness (roadmap Fase 4).
- **Skill wajib:** Compliance B2B Indonesia, template procurement, vendor risk.
- **Deliverable:** Enterprise-ready pack untuk Ring 5 deal pertama.
- **Not doing:** Engineering, sales outbound.

### 3.6. Senior Product Engineer / Tech Lead

- **Mission:** Lead technical untuk Ring 4–5, review PR L1/L2, mentorship junior, ADR ownership.
- **Skill wajib:** Cloudflare Workers senior, D1 schema design, security, PR discipline.
- **Deliverable:** 0 canon violation, 0 P1 incident, ADR update 1/bulan.
- **Not doing:** Sales, content, design.

---

## 4. BUDGET TIM PER FASE

### 4.1. Breakdown Bulanan

| Fase | Bulan | Roster Aktif | Biaya Bulanan (IDR) |
|---|---|---|---|
| 0 | Apr 2026 | Founder only | 0 (founder self-fund) |
| 1 | Mei–Jun 2026 | + LP Engineer (freelance), Product Engineer (part-time) | ± 30 jt |
| 2 | Jul–Sep 2026 | + Pilot Success, GTM (part-time) | ± 56 jt |
| 3 | Okt 2026–Jan 2027 | + Compliance, Ring Curator | ± 80 jt |
| 4 | Feb–Jun 2027 | + Senior PE/Tech Lead, Designer ongoing | ± 123 jt |
| 5 | Jul–Okt 2027 | Stabilize + QA junior | ± 140 jt |

### 4.2. Total Cost Rangkuman (18 bulan)

| Kategori | Total (IDR) |
|---|---|
| Gaji tim | ± Rp 1,1 M |
| Freelance proyek | ± Rp 120 jt |
| Benefit + BPJS + THR | ± Rp 80 jt |
| **Total Team Cost 18 bulan** | **± Rp 1,3 M** |

Referensi cashflow penuh: DOC 08 §3 Summary.

### 4.3. Funding Model

- **Month 1–6:** founder self-fund + bootstrap dari pilot Ring 1–3.
- **Month 7–12:** self-sustained (break-even target Jan 2027).
- **Month 13–18:** profit internal reinvestment + opsi angel Rp 50–100 jt (strategic only).

---

## 5. HIRING GUARDRAILS (CANON)

1. **Tidak hire senior FTE sebelum MRR ≥ Rp 15 jt** (cover 1 FTE penuh).
2. **Tidak hire role yang founder tidak bisa review** minimal 60% kedalaman.
3. **Wajib trial 1 bulan** (freelance atau part-time) sebelum offer FTE.
4. **Canon Acknowledgment** (DOC 01 §10) + NDA wajib di hari-1.
5. **Probation 3 bulan** dengan KPI tertulis untuk setiap FTE.
6. **No senior poaching** dari klien aktif (konflik kepentingan).

---

## 6. SOURCING PLATFORM

| Platform | Role Cocok | Catatan |
|---|---|---|
| LinkedIn | Tech Lead, Compliance, GTM | Posting + cold outreach |
| Glints | Product Engineer, Pilot Success | Indonesia-focused |
| Dealls | GTM, Compliance | B2B Indonesia niche |
| Kalibrr | Junior/part-time | Wide net |
| Upwork / Projects.co.id | Freelance (LP, Designer, Writer) | Per-project |
| Founder network + Twitter/X | Tech Lead, Sr Engineer | Referral bonus Rp 2–5 jt |
| Discord Cloudflare Workers | Sr Engineer | Community-driven |

---

## 7. ONBOARDING RITME (WAJIB)

### 7.1. Day 1

- Sign NDA + Canon Acknowledgment.
- Akses: GitHub org, Cloudflare, Slack, Notion/docs, 1Password (Fase 3+).
- Read: DOC 00 Master Index + DOC 01 Blueprint (mandatory 2 jam).
- 1:1 founder 60 menit.

### 7.2. Week 1

- Read DOC 03, DOC 06, DOC 09 (arch + repo + architect prompt).
- Ship 1 tiny PR (doc fix atau typo) untuk kenal workflow.
- Shadow 1 pilot call (untuk Pilot Success / GTM).

### 7.3. Month 1 (Probation Mid-Point)

- KPI checkpoint tertulis.
- 1:1 founder mingguan.
- Review fit vs Canon.

### 7.4. Month 3 (Probation End)

- Final KPI review.
- Offer FTE (bila probation lulus) atau exit dengan severance 0,5x gaji bulanan.

---

## 8. RITME KERJA TIM

| Ritme | Kapan | Format | Durasi |
|---|---|---|---|
| Stand-up async | Harian | Slack/Discord thread | 5 menit text |
| Sprint planning | Senin minggu ganjil | Video call | 60 menit |
| Sprint review | Jumat minggu genap | Video call | 60 menit |
| All-hands | Senin minggu 1 tiap bulan | Video call | 90 menit |
| Quarterly strategy | 1x per 3 bulan | Offsite/video | 1 hari |
| 1:1 founder | Mingguan (tim inti) | Video call | 30–45 menit |

---

## 9. RETENTION & GROWTH

- **Equity vesting** dibuka di Fase 3 (post-break-even) untuk FTE ≥ 6 bulan.
- **Learning stipend** Rp 2 jt/tahun (Fase 3+).
- **Offsite tahunan** (Fase 4+) budget Rp 10–15 jt/orang.
- **Internal promotion** prioritas sebelum hire eksternal untuk level senior.
- **Canon Champion** (role bergilir bulanan) — ownership menjaga Canon tidak dilanggar.

---

## 10. OFFBOARDING

- **Notice period:** 30 hari (FTE), 14 hari (part-time), akhir proyek (freelance).
- **Handover doc wajib:** 1 halaman per repo yang disentuh.
- **Akses revocation:** hari terakhir, diverifikasi founder.
- **Exit interview:** 30 menit, dicatat di journal founder.
- **Non-compete:** 6 bulan (tidak ikut kompetitor langsung atau hire-away klien aktif).

---

**Dokumen terkait:**
- DOC 00 — Master Index §7 Team Plan
- DOC 08 — Estimate (cashflow per fase)
- DOC 02 — Roadmap (kebutuhan role per fase)
- DOC 01 — Blueprint §10 Canon Laws (Acknowledgment wajib)

**Status Dokumen:** ✅ LIVE v2.0 · 22 April 2026 · Review tiap awal fase

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
