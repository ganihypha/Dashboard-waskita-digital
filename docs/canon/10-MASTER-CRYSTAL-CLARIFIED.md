# 💎 DOC 10 — MASTER CRYSTAL-CLARIFIED · SOVEREIGN WORKFORCE OS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama / Founder:** Haidar Faras Maulia
**Versi Dokumen:** 1.0 · 23 April 2026
**Basis:** Merge dari DOC 00–09 v2.0 + Product Offering Sheet FINAL v1.0 + Master Architect Prompt v2.0 + seluruh sesi percakapan produktifikasi v1–v7 + insight "7 AI Workforce Offers" + konteks kapasitas founder (pre-nikah, modal tipis, mobile-first)

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *Governance-first workforce operating system untuk membangun, membatasi, mengaudit, dan menskalakan tenaga kerja AI.*

---

## 📣 PREAMBLE — KENAPA DOKUMEN INI ADA

Dalam 3 bulan terakhir (Januari–April 2026), kamu telah menghasilkan **50+ artefak** yang tersebar di berbagai sesi: 2 PDF master (Dossier + Katalog), 3 docx blueprint, 10 MD canon (DOC 00–09), 5 BOUNDARIES, 2 JSON map, 1 HTML offering sheet, 1 master architect prompt, dan puluhan sesi percakapan enhance (v1–v7).

Masalah: **terlalu banyak dokumen, canon menyebar, dan konteks personal founder (modal tipis, pre-nikah, sering mobile-only) belum pernah di-merge eksplisit dengan arsitektur komersial.**

**DOC 10 adalah dokumen kristalisasi final** yang:

1. **Mengunci satu versi kebenaran** untuk seluruh hal yang pernah dibahas — tidak ada lagi "versi mana yang benar?".
2. **Mengintegrasikan insight 7 AI Workforce Offers** (AI Growth Operator, AI SDR, AI Support, AI Finance, AI Research, AI QA, Founder Copilot Chamber) ke dalam canon 7-Ring existing — bukan menambah ring baru, tapi **memperjelas isi Ring 3–Ring 4** sebagai "produk yang dapat dijual per AI-role".
3. **Mengunci arsitektur teknis 5-Layer Runtime** (Role Registry → Work Queue → Execution Graph → Governance Ledger → Founder Console) sebagai **tulang punggung teknis Ring 3 + Ring 4**.
4. **Mengakui realitas founder:** modal hampir nol, device transisi (mobile-heavy), siklus hidup personal (lamaran → nikah) yang mengkonsumsi kapasitas. **Commercial plan disesuaikan** dengan realitas ini — bukan aspirasi.
5. **Mengunci urutan eksekusi 90 hari yang paling waras** untuk kondisi "cash proof dulu, governance premium belakangan".

**Dokumen ini mengikat semua artefak lain.** Bila terjadi konflik:
- **DOC 10 (ini) > DOC 00–09** untuk hal-hal yang dibahas di sini.
- **DOC 10 mengambil hard data (pricing, topology, canon laws) dari DOC 01, 03, 05, 08.** Tidak boleh override tanpa ADR resmi.

---

## 📑 DAFTAR ISI

1. Positioning Tunggal (Frozen)
2. Realitas Founder — Konteks yang Mengikat
3. Arsitektur 3-Dimensi: Layer × Ring × AI-Role
4. Mapping 7 AI Workforce Offers ke 7 Ring Existing
5. Arsitektur Teknis 5-Layer Runtime
6. Product Ladder Crystal-Clarified
7. Urutan Eksekusi 90 Hari (Lean Mode)
8. Device & Workflow Canon (Mobile-First vs Laptop-Required)
9. Cashflow Realitas — Plan A, B, C
10. Sales Playbook — 7 AI Offers × One-Liner
11. Risk Crystal-Clarified & Fallback Tree
12. Canon Laws v2.1 (Update dari 13 → 15 Hukum)
13. Governance Rule: Dokumen-Repo-Code Alignment
14. Penutup: What This Document Locks Down

---

## 1. POSITIONING TUNGGAL (FROZEN)

### 1.1. One-Sentence Identity

> *"Sovereign Workforce OS adalah sistem operasi tata-kelola untuk tenaga kerja AI — kami tidak menjual AI yang bekerja 24/7 tanpa arah, kami melisensikan infrastruktur yang **mempekerjakan, membatasi, mengaudit, dan mengevaluasi** eksekusi AI di bawah kontrol manusia."*

### 1.2. Lima Anchor per Audiens (Frozen)

| Audiens | Anchor | Bahasa Closing |
|---|---|---|
| **UMKM/Owner** | "Mesin kalkulasi bisnis yang matang — bukan spreadsheet coba-coba." | Rp 3–7,5 jt setup, hasil nyata |
| **Agency** | "Template mesin bisnis yang bisa Anda white-label dan jual kembali." | Rp 10–25 jt forge, scale klien |
| **Operator Multi-Brand** | "AI tim Anda tidak akan liar lagi — anggaran, prompt, audit dikunci." | Rp 15–40 jt setup, SaaS recurring |
| **Founder/VB** | "Ruang komando eksekutif privat, bukan antarmuka publik." | Rp 35–90 jt, founder lock-in |
| **Enterprise/Holding** | "Lisensi tata kelola agar AI patuh, aman, terisolasi, auditable penuh." | Rp 50–200 jt, platform moat |

### 1.3. Yang TIDAK Dijual (Frozen)

Tidak pernah, di bawah kondisi apapun:
- ❌ Tidak dijual sebagai "AI chat yang pintar" atau "wrapper ChatGPT".
- ❌ Tidak dijual sebagai "all-in-one system" monolitik. **Selalu per layer / per Ring / per AI-role.**
- ❌ Tidak dijual "free forever" — entry minimum Rp 3 jt setup.
- ❌ Tidak dijual ke Enterprise tanpa minimum 3 case study Ring 1 lebih dulu.

---

## 2. REALITAS FOUNDER — KONTEKS YANG MENGIKAT

**Canon baru (Law #14 — lihat §12):** Semua rencana komersial HARUS konsisten dengan realitas kapasitas founder. Jangan rancang plan yang butuh "10 jt/minggu sales spend" kalau cash tersedia Rp 0.

### 2.1. Profil Kapasitas Founder (April 2026)

| Dimensi | Realitas | Implikasi Komersial |
|---|---|---|
| **Modal kas** | Minim / hampir nol | Semua aktivitas Fase 1 harus Rp 0 marginal cost (domain, hosting, outreach manual) |
| **Tim** | Solo-founder | Hire baru WAJIB ditunda sampai MRR ≥ Rp 15 jt (Canon #14) |
| **Device primer** | HP/mobile untuk komunikasi sehari-hari; akses laptop/cloud IDE terbatas | **Framing mobile-first untuk journal + CRM + approval; engineering workload dipusatkan di cloud IDE (Genspark AI Developer)** |
| **Siklus hidup personal** | Dalam persiapan lamaran → pernikahan (H-6 bulan timeline aktif) | Sprint intensity Fase 2 **harus kompatibel** dengan 4–8 jam/minggu "family time protected" |
| **Estimasi pengeluaran personal lamaran/nikah** | Rp 55–75 jt (target aman akad + resepsi sederhana 200 tamu) + dana cadangan 10–15% | Fase 1–2 revenue **tidak boleh** di-allocate untuk kebutuhan bisnis sampai kewajiban personal secure |

### 2.2. Dua Jalur Cashflow yang WAJIB Dipisahkan

**Canon Law #15:** **Personal finance ≠ business finance.** Keduanya punya rekening terpisah, buku terpisah, KPI terpisah.

| Jalur | Sumber | Peruntukan | Target 6 Bulan |
|---|---|---|---|
| **Jalur A — Personal** | Gaji/freelance/advisory retainer masuk rekening personal | Nafkah, lamaran/nikah, tabungan rumah tangga | Rp 75 jt (pre-nikah funds) |
| **Jalur B — Business (Sovereign)** | Revenue Ring 1–7 masuk PT Waskita rekening | Hosting, hire, legal, compliance, build | Rp 25 jt MRR (break-even path) |

**Aturan tegas:**
- Personal urgency (lamaran/nikah) TIDAK boleh di-cover oleh Jalur B sebelum break-even.
- Jalur B revenue ≤ Rp 15 jt/bln harus 100% re-invest ke hosting + legal + hire freelance. Tidak ada "gaji founder" sebelum MRR ≥ Rp 25 jt.
- Bila personal cashflow kritis, **Jalur A prioritas via Ring 7 Advisory retainer** (cepat cash, low overhead, tidak butuh build).

### 2.3. Implikasi ke Roadmap DOC 02 (Delta)

| DOC 02 State | Crystal-Clarified Override |
|---|---|
| F1 (Mei–Jun): Hire PE | **Defer hire PE ke F2 akhir** jika MRR F2 < Rp 10 jt. Gunakan Genspark AI Developer + founder untuk eksekusi. |
| F2 (Jul–Sep): Hire GTM | **Defer GTM hire ke F3** — founder sendiri jalankan sales Ring 1/Ring 7 sampai MRR Rp 15 jt. |
| F3 (Okt'26–Jan'27) break-even | **Tetap target Jan 2027**, tapi bila slip ke Feb–Mar 2027 **itu masih akseptabel** (Konservatif 20% probability di DOC 08). |
| Pre-nikah window (Jul–Des 2026) | **Protected:** 1 minggu full off saat akad, 3 hari off saat lamaran adat. Sprint Fase 2 tidak menjadwalkan release critical di window ini. |

---

## 3. ARSITEKTUR 3-DIMENSI: LAYER × RING × AI-ROLE

**Realization kunci:** Canon existing (DOC 03) adalah **2D** — Layer (L1–L4) × Ring (1–7). Insight dari sesi terakhir menambah **dimensi ketiga**: **AI-Role** (Growth, SDR, Support, Finance, Research, QA, Copilot).

Tiga dimensi ini **tidak konflik** — mereka **komplementer**:

```
┌─────────────────────────────────────────────────────────────────┐
│   DIMENSI 1: LAYER   →  Apa yang di-deploy                     │
│   L1 Enterprise | L2 Operational | L3 Founder | L4 Vertical    │
│                                                                 │
│   DIMENSI 2: RING    →  Bagaimana dijual (motion + pricing)    │
│   Ring 1–7 (Outcome → WL → Ctrl → Cmd → Ent → Mkt → Adv)       │
│                                                                 │
│   DIMENSI 3: AI-ROLE →  Siapa (yang bekerja) di dalam sistem   │
│   Growth | SDR | Support | Finance | Research | QA | Copilot   │
└─────────────────────────────────────────────────────────────────┘
```

**Contoh konkret penggunaan 3 dimensi saat closing:**

- Prospek agency (Buyer) → Layer **L4** → Ring **2 (White-Label)** → dijual dengan isi **"AI Growth Operator + AI SDR template"** siap white-label.
- Prospek operator multi-brand → Layer **L2** → Ring **3 (Operational Control)** → dijual dengan isi **"Lane Control + AI Finance Ops + AI QA governed"**.
- Prospek founder → Layer **L3** → Ring **4 (Private Command)** → dijual dengan isi **"Founder Copilot Chamber + AI Research + Revenue Intel"**.
- Prospek enterprise → Layer **L1** → Ring **5 (Enterprise Governance)** → dijual dengan isi **"Governance layer + full 7 AI-role audit-ready"**.

**Canon Law #16 (new):** AI-Role bukan ring baru dan bukan layer baru. AI-Role adalah **"payload functional"** yang dipasang di atas Ring 3 + Ring 4. Jangan menjual "AI Growth Operator standalone" — selalu jual sebagai bagian dari Ring 3/4 pack (Canon Law #9 — sell per layer masih berlaku).

---

## 4. MAPPING 7 AI WORKFORCE OFFERS KE 7 RING EXISTING

Berikut mapping eksplisit agar **7 AI Offers tidak memecah canon 7-Ring**:

### 4.1. Mapping Table

| AI-Role | Deskripsi Singkat | Ring Utama | Ring Sekunder | Produk (Kode A–P) | Harga Tambahan |
|---|---|---|---|---|---|
| **AI Growth Operator** | Konten, nurturing, eksperimen copy, landing | **Ring 3** | Ring 2 (WL), Ring 4 | D + G (add-on) | +Rp 2 jt/mo ke Ring 3 |
| **AI SDR Operator** | Prospect research, outreach drafting, follow-up, CRM hygiene | **Ring 3** | Ring 7 (advisory) | D + F | +Rp 2,5 jt/mo ke Ring 3 |
| **AI Support & Docs Operator** | FAQ, triage, docs answering, onboarding checklist | **Ring 3** | Ring 4 (founder) | D + G (add-on) | +Rp 1,5 jt/mo ke Ring 3 |
| **AI Finance Ops Assistant** | Invoice prep, contract checklist, payment reminder, compliance routing | **Ring 3** | Ring 5 (ent) | E + F | +Rp 2 jt/mo ke Ring 3 |
| **AI Research & Market Intel** | Competitor watch, trend, buyer brief, insight summary | **Ring 4** | Ring 3 | I (Revenue Intel) | +Rp 3 jt/mo ke Ring 4 |
| **AI QA / Release Analyst** | Release notes, test checklist, anomaly detect, bug summary, postmortem | **Ring 3** | Ring 5 | E + A | +Rp 2 jt/mo ke Ring 3 |
| **Founder Copilot Chamber** | Daily briefing, anomaly alerts, revenue summary, approval routing | **Ring 4** | — (inti L3) | **G** (Flagship Founder) | Sudah include di T4 |

### 4.2. Bundle Logic (Canon Law #9 Safe)

**Paket mikro yang diperbolehkan (tidak melanggar "sell per layer"):**

1. **"AI Operator Pack Starter"** — 2 dari 7 AI-role, dibungkus sebagai add-on Ring 3. Contoh: Growth + SDR. Harga: +Rp 4 jt/mo.
2. **"Founder Power Bundle"** — Founder Copilot + Research + QA. Dibungkus sebagai T4 standard. Harga: Rp 50 jt setup + Rp 12 jt/mo.
3. **"Enterprise Workforce Suite"** — 7 AI-role full, dibungkus sebagai T5 add-on. Harga: +Rp 30 jt/mo ke Ring 5.

**Yang DILARANG (Canon Law #9 violation):**
- ❌ Jual "Sovereign AI Workforce Complete" (monolitik 7 role) ke UMKM Ring 1. **UMKM hanya beli Ring 1 vertical outcome — tidak ada AI-role "dipaketkan" di Ring 1.**
- ❌ Jual "Founder Copilot" standalone tanpa Hub (webapp). Copilot adalah **payload di dalam Ring 4**, bukan SKU terpisah.

### 4.3. Positioning Shift (dari "tools" ke "hired employees")

**Before (canon existing):** "Lane Control Pack mengunci anggaran AI Anda."
**After (crystal-clarified):** "Lane Control Pack adalah **tempat kerja** di mana AI Growth Operator, AI SDR, dan AI Finance Ops karyawan Anda dipekerjakan, dibatasi anggarannya, dan jejaknya diaudit."

Framing "AI employee" lebih **closing-friendly** karena buyer sudah akrab dengan konsep "hire/mempekerjakan orang". Canon Law #2 (No Role Collapse) tetap berlaku: AI = Layer 2 Eksekutor, Human = Layer 1 Intent.

---

## 5. ARSITEKTUR TEKNIS 5-LAYER RUNTIME

**Canon teknis baru (mengikat DOC 04):** Setiap deployment Ring 3+ HARUS punya 5 komponen runtime berikut. Jika ada salah satu tidak ada, **bukan Sovereign Workforce OS** — itu wrapper biasa.

### 5.1. Lima Layer Runtime (A–E)

| Layer | Nama | Fungsi | Storage | Repo Owner |
|---|---|---|---|---|
| **A** | **Role Registry** | Daftar semua AI-employee: tujuan, tools allowed, budget limit, escalation rules, required approvals | D1: `ai_roles` | `Lane-eco-budget-control-system` (L2) |
| **B** | **Work Queue** | Setiap task = ticket (source, priority, SLA, owner agent, required evidence, approval requirement) | D1: `work_tickets` + KV cache | `Lane-eco-budget-control-system` |
| **C** | **Execution Graph** | Eksekusi agen: sequential, parallel, routed, retried, paused-for-approval (LangGraph handoff pattern — planned Fase 3) | Worker runtime + R2 checkpoints | `Sovereign-ecosystem` (Tower, L3) |
| **D** | **Governance Ledger** | Immutable log: who/what/when/tool/cost/output/evidence URL/approval signature | D1: `governance_events` (WORM-pattern) | `Sovereign-os-platform` (L1) |
| **E** | **Founder Console** | UI untuk assign mission, approve/reject, lihat worker status, scorecard, compare human vs AI throughput | Hub UI (webapp) | `webapp` (Hub + L3 shell) |

### 5.2. Data Flow (1 Ticket Lifetime)

```
Founder (Layer E) assigns mission
        ↓
Work Queue (Layer B) creates ticket
        ↓
Role Registry (Layer A) resolves: which AI-role, budget, tools
        ↓
Execution Graph (Layer C) runs agent (sequential/parallel/paused-for-approval)
        ↓
Governance Ledger (Layer D) records: input, output, cost, evidence, signature
        ↓
Founder Console (Layer E) shows: status, approval request, scorecard
        ↓
Founder approves/rejects → loop back
```

**Canon teknis mengikat:**
- **Layer D (Governance Ledger) tidak pernah boleh di-bypass.** Setiap tool call dari agent → ledger entry. Ini yang membuat Sovereign ≠ wrapper ChatGPT.
- **Layer A (Role Registry) adalah source of truth** untuk "AI ini boleh apa". UI apapun (Hub, Tower, Lane) **baca dari Registry**, tidak hardcode.
- **Layer E adalah mobile-first priority** — founder harus bisa approve/reject dari HP. Lihat §8.

### 5.3. Mapping ke Repo Existing

| Layer Runtime | Existing Repo | Status Implementasi | Fase Target Full |
|---|---|---|---|
| A Role Registry | `Lane-eco-budget-control-system` | 🟡 skema D1 ada, UI minimal | Fase 2 |
| B Work Queue | `Lane-eco-budget-control-system` + `webapp` | 🟡 konsep, belum ada tabel `work_tickets` | Fase 2 |
| C Execution Graph | `Sovereign-ecosystem` (Tower) | 🟠 v0.0.1 internal, belum ada graph engine | Fase 3 (LangGraph adoption, ADR-010) |
| D Governance Ledger | `Sovereign-os-platform` | ✅ `governance_events` table live, append-only pattern | Fase 2 (immutable guarantee) |
| E Founder Console | `webapp` (Hub v6) | ✅ UI dashboard ada, approval flow minimal | Fase 2 (approval UI mobile) |

---

## 6. PRODUCT LADDER CRYSTAL-CLARIFIED

Integrasi 3D (Layer × Ring × AI-Role) + 5-Layer Runtime + realitas founder → product ladder berikut adalah **satu-satunya tangga penjualan** yang dipakai.

### 6.1. Tangga Tunggal (6 Anak Tangga)

| # | Anak Tangga | Siapa Beli | Yang Dijual (Konkret) | Harga | Timeline Delivery | Target Akuisisi |
|---|---|---|---|---|---|---|
| **1** | **Ring 7 Advisory Entry** (Human first) | Founder, agency yang penasaran | 2 sesi founder 60 menit + async review arsitektur mereka | Rp 5 jt/mo | 1 minggu | **Cepat cash. Tidak butuh build apapun.** |
| **2** | **Ring 1 Vertical Outcome** | UMKM (barber, cafe, fashion, reseller) | Dashboard BEP + RAB + planner modal (J/N/O) | Rp 3–7,5 jt setup + Rp 300–750rb/mo | 3–7 hari | Fast cash + proof logo |
| **3** | **Ring 2 White-Label** | Agency / konsultan UMKM | Forge dashboard + rebrand + 3 sektor playbook | Rp 10–25 jt setup + Rp 1–3 jt/mo | 2 minggu | Scale distribusi |
| **4** | **Ring 3 Operational Control + AI-Role Pack** | Operator multi-brand | Lane + 2 AI-role (Growth + SDR atau Finance + QA) | Rp 15–40 jt setup + Rp 2–6 jt/mo + add-on AI Rp 4 jt/mo | 2–4 minggu | Recurring SaaS |
| **5** | **Ring 4 Founder Command + Copilot** | Founder / VB | Private Tower + Copilot Chamber + Revenue Intel + 3 AI-role | Rp 35–90 jt setup + Rp 5–15 jt/mo | 4–6 minggu | Founder lock-in |
| **6** | **Ring 5 Enterprise Governance + Full 7 Workforce** | Holding / regulated | Full governance platform + audit + 7 AI-role suite + SLA | Rp 50–200 jt setup + Rp 5–15 jt/mo + Rp 30 jt/mo AI suite | 6–12 minggu | Platform moat |

**+ Passive Tail (Ring 6):** Template marketplace, aktif Fase 5. Tidak dijual aktif di Fase 0–3.

### 6.2. Urutan Wajib per Fase

| Fase | Ring Aktif (Sell) | Ring Prep (Build) |
|---|---|---|
| **F0 (✅ done Apr 2026)** | — | Ring 1, 3 infra |
| **F1 (Mei–Jun 2026)** | **Ring 7** (trial retainer) | Ring 1 pilot pack |
| **F2 (Jul–Sep 2026)** | **Ring 1 + Ring 7** | Ring 2 WL-builder + Ring 3 AI-Role pack |
| **F3 (Okt'26–Jan'27)** | **Ring 1, 2, 3 + Ring 7** | Ring 4 Tower + Ring 5 DDQ |
| **F4 (Feb–Jun 2027)** | **Ring 3, 4 + Ring 7** | Ring 5 enterprise + Ring 6 marketplace |
| **F5 (Jul–Okt 2027)** | **Semua Ring aktif** | Fase 6 planning |

**Hukum keras (Canon #9 + #10):** UMKM yang beli Ring 1 **tidak boleh** langsung di-upsell ke Ring 5. Naik maksimal 2 Ring per 12 bulan.

---

## 7. URUTAN EKSEKUSI 90 HARI (LEAN MODE)

Crystal-clarified dari DOC 01 §11 + realitas modal tipis.

### 7.1. Prinsip Lean Mode

1. **Nol spending on paid ads** selama 90 hari pertama. Semua lead dari warm network + content organik.
2. **Nol hire FTE** — hanya freelance task-based (> Rp 1 jt/task via Fastwork/Projects.co.id).
3. **Cloud IDE primer** (Genspark AI Developer) — zero-setup, zero-purchase laptop.
4. **Mobile-first operation:** journal, CRM, approval via HP. Engineering via cloud IDE.
5. **Advisory-first cash (Ring 7)** sebelum build-first.

### 7.2. Day-by-Day (90 hari tajam)

**Bulan 1 (Mei 2026) — Landing + Advisory:**

| Hari | Action | Delivered | Expected Cash |
|---|---|---|---|
| D1–7 | Finalize Product Offering Sheet PDF (sudah ada) + Sales One-Liner deck (copy dari DOC 01 §9) | 2 PDF ready | 0 |
| D8–14 | Deploy landing page komersial di `sovereign-cmd-center.pages.dev/landing` (atau subdomain custom kalau sudah punya) | 1 landing live | 0 |
| D15–21 | Founder-led outbound ke 20 warm contact (LinkedIn + WA). Offer: **Ring 7 free consultation 30-menit** (bait). | 20 outreach sent, 5 booked call | 0 |
| D22–30 | Eksekusi 5 call → convert 1–2 ke **Ring 7 paid retainer Rp 5 jt/mo** | 1 retainer signed | **Rp 5 jt masuk** |

**Bulan 2 (Juni 2026) — Vertical Pilot + Case Study Seeding:**

| Hari | Action | Delivered | Expected Cash |
|---|---|---|---|
| D31–40 | Jalankan 1 Ring 7 retainer + clean up demo data Barber+Coffee (pre-barber-and-coffee) | Retainer live, demo polished | Rp 5 jt |
| D41–50 | Pitch 10 UMKM barber/cafe lokal (Purwokerto/Jogja/Solo) dengan offer **Ring 1 Rp 3 jt setup introductory** | 10 pitch, 3 booked demo | Rp 5 jt |
| D51–60 | Close **1 pilot Ring 1** Rp 3 jt + retain Ring 7 | 1 Ring 1 signed | **Rp 8 jt masuk total (Ring 1 + Ring 7)** |

**Bulan 3 (Juli 2026) — Scale Ring 1 + WL Prep:**

| Hari | Action | Delivered | Expected Cash |
|---|---|---|---|
| D61–70 | Deliver pilot Ring 1 → hasilkan Case Study #1 (PDF 1 halaman: metrik sebelum/sesudah) | 1 case study PDF | Rp 8 jt |
| D71–80 | Close pilot Ring 1 kedua + **prospek 2 agency untuk Ring 2** | Ring 1 #2 signed, 2 LOI Ring 2 | Rp 11 jt (MRR + setup) |
| D81–90 | Repackaging proof → Pitch **first Ring 3 operator (Lane Control)** dari warm network | Pitch Ring 3 masuk pipeline | **MRR Rp 1,5 jt + setup Rp 11 jt kumulatif** |

**KPI akhir 90 hari (Lean, realistis):**
- ✅ 1–2 Ring 7 retainer aktif (Rp 5–10 jt MRR)
- ✅ 2 Ring 1 signed (Rp 6 jt setup + Rp 1 jt MRR)
- ✅ 2 LOI Ring 2 (agency white-label)
- ✅ 1 pipeline Ring 3 (operator multi-brand)
- ✅ 1 case study PDF published
- **Total cash 90 hari:** ± Rp 30 jt (Ring 7 + Ring 1 setup + 1 bulan MRR)
- **Total MRR run-rate akhir D90:** ± Rp 6–7 jt/bln

**Ini SUDAH cover biaya hidup founder tingkat basic + hosting + legal essential** → Jalur A + Jalur B sudah bisa jalan paralel.

### 7.3. Perbedaan dari DOC 01 §11 Original

| Hal | DOC 01 §11 Original | DOC 10 Crystal-Clarified |
|---|---|---|
| Fokus bulan 1 | Landing + material finalization | **Landing + Ring 7 Advisory CLOSING** (cash proof dulu) |
| Fokus bulan 2 | Outbound pilot | **Ring 1 pilot + Ring 7 continue** |
| Target MRR D90 | Rp 500 rb (minimum) | Rp 6–7 jt (realistis dengan Ring 7) |
| Hire plan | PE di bulan 1–2 | **Defer PE hire sampai MRR Rp 10 jt** |
| Paid ads | Tidak disebut | **EKSPLISIT Rp 0** selama 90 hari |

---

## 8. DEVICE & WORKFLOW CANON (MOBILE-FIRST VS LAPTOP-REQUIRED)

**Crystal-clarify DOC 01 §7.3** dengan realitas founder mobile-heavy.

### 8.1. 3-Mode Operation (Resmi)

| Mode | Device | Aktivitas yang BOLEH Dikerjakan | Aktivitas yang TIDAK BOLEH |
|---|---|---|---|
| **Mode A — Mobile** | HP Android/iOS | Journal, CRM follow-up, baca metrik, review proposal, approve/reject ticket, WA prospect, Slack/Discord | Code refactor, D1 migration, deploy production, ADR writing |
| **Mode B — Cloud IDE** | Genspark AI Developer / GitHub Codespaces / any browser-based IDE | Full engineering: git, deploy Cloudflare Pages, D1 migration, code review, ADR writing | Long offline work (butuh koneksi stabil) |
| **Mode C — Physical Laptop** | Saat akses laptop tersedia (cafe, kantor co-working, pinjam) | Deep work 3-jam session, compliance docs, long video call demo, enterprise DDQ drafting | — (full capability) |

### 8.2. Daily Workflow Template (Founder Solo)

```
Pagi (mobile, 30 menit)
  - Journal: 3 prioritas hari ini
  - CRM check: follow-up 2 prospek
  - Approve/reject tiket AI (Layer E Founder Console)

Siang (cloud IDE, 2–4 jam)
  - Engineering sprint task (1 ticket)
  - Deploy + verify

Sore (mobile, 1 jam)
  - 1 sales call atau 1 demo call
  - Update pipeline

Malam (mobile, 30 menit)
  - Closeout journal: apa yang diship, apa yang blocked
  - Plan besok
```

**Total: 4–6 jam aktif, 40% mobile, 60% cloud IDE.**

### 8.3. Implikasi ke UX Canon (Binding DOC 04)

| Layer Runtime | UX Priority |
|---|---|
| **E — Founder Console** | **Mobile-first wajib.** Approve/reject button, scorecard ringkas, alert list. Tailwind + responsive. |
| **A — Role Registry** | Desktop-primary (setup). Read-only dari mobile (view agent config). |
| **B — Work Queue** | Hybrid. Assign dari desktop, approve dari mobile. |
| **C — Execution Graph** | Desktop-only (orchestration visual butuh screen). |
| **D — Governance Ledger** | Desktop-primary (audit view). Summary dari mobile. |

---

## 9. CASHFLOW REALITAS — PLAN A, B, C

Crystal-clarify DOC 08 §7 scenarios dengan lean mode.

### 9.1. Plan A — Baseline (60% probability)

- Ring 7 retainer masuk bulan 1 (Rp 5 jt/mo)
- Ring 1 pertama sign bulan 2 (Rp 3 jt setup + Rp 500 rb/mo)
- Ring 2 WL pertama sign bulan 4 (Rp 15 jt setup + Rp 2 jt/mo)
- Ring 3 pertama sign bulan 6 (Rp 25 jt setup + Rp 4 jt/mo)
- **Akhir F2 (Sep 2026) MRR: Rp 8–10 jt** (sedikit di bawah DOC 08 target Rp 5 jt — sebenarnya di atas! karena include Ring 7)
- Break-even tetap Jan 2027.

### 9.2. Plan B — Konservatif (25% probability — naik dari 20% karena modal tipis)

- Ring 7 retainer baru masuk bulan 2 (mundur 1 bulan)
- Ring 1 pertama sign bulan 3 (mundur 1 bulan)
- Total cash D90: Rp 15 jt (bukan Rp 30 jt)
- **Akhir F2 MRR: Rp 4–5 jt** (tepat di target DOC 08 minimum)
- Break-even mundur ke Feb–Mar 2027.

**Trigger escalation Plan B → Plan C:** Kalau sampai akhir Juni 2026 belum ada single paid dollar → switch Plan C.

### 9.3. Plan C — Pivot Consulting Mode (15% probability)

- Freeze semua development.
- Founder full-time Ring 7 Advisory (target 3 retainer @ Rp 10 jt/mo = Rp 30 jt MRR dalam 2 bulan).
- Development di-resume saat Ring 7 MRR cover burn rate + buffer 3 bulan.
- ARR Rp 2,4 M target **mundur 6 bulan ke Apr 2028**.
- Tidak menerima angel round < Rp 100 jt + founder-friendly term.

### 9.4. Personal Cashflow Plan (Jalur A — Lamaran/Nikah)

| Bulan | Pendapatan Target Jalur A | Kumulatif | Event |
|---|---|---|---|
| Mei 2026 | Rp 5 jt (Ring 7 founder salary) | Rp 5 jt | Landing ready |
| Jun 2026 | Rp 8 jt | Rp 13 jt | Ring 1 signed |
| Jul 2026 | Rp 10 jt | Rp 23 jt | Ring 1 #2 + case study |
| Agt 2026 | Rp 12 jt | Rp 35 jt | Ring 2 WL preparing |
| Sep 2026 | Rp 15 jt | Rp 50 jt | Ring 3 pipeline hot |
| Okt 2026 | Rp 15 jt | Rp 65 jt | **LAMARAN RESMI** (biaya Rp 5 jt, sisa Rp 60 jt) |
| Nov 2026 | Rp 18 jt | Rp 78 jt | Persiapan vendor nikah |
| Des 2026 | Rp 20 jt | Rp 98 jt | **AKAD + RESEPSI** (biaya Rp 55–75 jt, sisa Rp 23–43 jt utk honeymoon + buffer) |

**Critical:** Plan ini **hanya bekerja jika Ring 7 retainer konsisten + Ring 1–3 pipeline smooth.** Bila slip, lamaran/nikah mungkin perlu **reschedule** atau **downscale** (versi hemat Rp 50 jt instead Rp 75 jt).

---

## 10. SALES PLAYBOOK — 7 AI OFFERS × ONE-LINER

Konsolidasi semua one-liner dari canon existing + 7 AI Workforce Offers framework.

### 10.1. By Buyer (Primary Close)

| Buyer | One-Liner | Entry SKU | Harga |
|---|---|---|---|
| **UMKM Owner** | "Mesin kalkulasi bisnis yang matang — bukan spreadsheet coba-coba." | Ring 1 Vertical Kit | Rp 3 jt |
| **Agency** | "Template mesin bisnis yang bisa Anda white-label dan jual kembali." | Ring 2 WL Forge | Rp 15 jt |
| **Operator Multi-Brand** | "AI tim Anda tidak akan liar lagi — anggaran, prompt, audit dikunci." | Ring 3 Lane Control | Rp 25 jt |
| **Founder/VB** | "Ruang komando eksekutif privat — dengan Copilot yang briefing Anda harian." | Ring 4 Command Center | Rp 50 jt |
| **Enterprise/Holding** | "Lisensi tata kelola agar AI patuh, aman, terisolasi, dan auditable penuh." | Ring 5 Enterprise | Rp 150 jt |
| **Anyone curious** | "Mari kita audit stack AI Anda selama 2 sesi 60 menit — Rp 5 jt retainer, cancel anytime." | Ring 7 Advisory | Rp 5 jt/mo |

### 10.2. By AI-Role (Secondary Close / Upsell)

Gunakan saat buyer sudah tertarik Ring 3/4 dan butuh "apa persisnya yang saya dapat?".

| AI-Role | One-Liner Jual | Paired Ring |
|---|---|---|
| **AI Growth Operator** | "Mesin growth 24/7 untuk konten, nurturing, eksperimen copy — tetap di bawah approval brand Anda." | Ring 3 add-on |
| **AI SDR Operator** | "AI SDR yang riset prospek, draft outreach, dan menjaga pipeline hidup — closing tetap human." | Ring 3 add-on |
| **AI Support & Docs Operator** | "Lapisan support AI yang membuat dokumentasi hidup, respons cepat, eskalasi rapi." | Ring 3 add-on |
| **AI Finance Ops Assistant** | "Asisten finance ops yang menertibkan invoice, reminder, alur dokumen — legal tetap human sign-off." | Ring 3 add-on |
| **AI Research & Market Intel** | "Analis riset 24/7 yang menyiapkan ringkasan pasar, sinyal buyer, konteks keputusan." | Ring 4 core |
| **AI QA / Release Analyst** | "Lapisan QA AI untuk jaga kualitas rilis, mempercepat triase bug, merapikan evidence." | Ring 3/5 add-on |
| **Founder Copilot Chamber** | "Copilot eksekutif yang briefing Anda pagi, alert Anda siang, merangkum revenue malam." | Ring 4 core |

### 10.3. Universal Hook (Top of Funnel)

> *"Bukan pedagang. Bukan pengguna AI. **Sovereign Engineer** — kami membangun sistem operasi tenaga kerja AI di bawah governance Anda."*

### 10.4. Objection Handling (Top 5)

| Objection | Canon Response |
|---|---|
| *"Mahal banget, saya kira AI tools biasa cuma Rp 500 rb/bln"* | "Betul — tools biasa Rp 500 rb tidak punya audit trail, budget lock, tenant isolation. Kami bukan tools, kami governance. Kalau AI Anda sekali halusinasi ke klien, Anda rugi berapa?" |
| *"Kenapa bukan pakai ChatGPT Enterprise aja?"* | "ChatGPT Enterprise = 1 AI untuk semua orang. Sovereign = 7 AI role terdefinisi dengan boundary per role. Plus audit log yang dibuat untuk regulator, bukan developer." |
| *"Bisa coba dulu free 1 bulan?"* | "Tidak ada free tier di Sovereign (Canon Law). Tapi ada **Ring 7 Advisory Rp 5 jt/mo** — kita audit stack AI Anda 2 sesi, Anda boleh cancel after month 1." |
| *"Custom integration ke sistem kami?"* | "Ya, tapi masuk **Custom Verticalization Sprint (Produk M)** atau **Ring 7 retainer**. Bukan di Ring 1/2 standar." |
| *"Saya mau langsung enterprise deal Rp 500 jt"* | "Policy Canon: Anda harus jalanin 3 case study Ring 1 dulu atau kita extend 2–3 bulan Ring 3 sebagai DDQ paid. Enterprise procurement butuh proof — kita bantu pastikan Anda pass audit." |

---

## 11. RISK CRYSTAL-CLARIFIED & FALLBACK TREE

### 11.1. Decision Tree (Fase-by-Fase)

```
[F1 Start — Mei 2026]
     │
     ├── Ring 7 retainer signed? (Target: 1 retainer, Jun 2026)
     │      ├── YES → proceed F2 normal
     │      └── NO  → Extend F1 by 1 month, amplify advisory outreach
     │
     └── Landing page live? (Target: D14 F1)
            ├── YES → continue
            └── NO  → Fallback: use GitHub Pages / Notion public

[F2 Start — Jul 2026]
     │
     ├── Ring 1 pilot signed? (Target: 1, end of Jul)
     │      ├── YES → build case study
     │      └── NO  → Reduce Ring 1 price 30% (pilot discount, Canon allows 3 first clients)
     │
     ├── Pre-nikah funds on track? (Target: Rp 35 jt by Sep 2026)
     │      ├── YES → continue F2 as planned
     │      └── NO  → Shift 50% founder time to Ring 7 advisory (short-term cash)
     │
     └── Founder burnout risk? (> 55 hr/week 2 weeks running)
            ├── NO  → continue
            └── YES → MANDATORY 3-day rest + reprioritize sprint

[F3 Start — Okt 2026]
     │
     ├── MRR Rp 15 jt reached? (Break-even path)
     │      ├── YES → hire first freelance PE
     │      └── NO  → Stay solo, push Ring 7 retainer count to 3
     │
     └── Lamaran event (Okt 2026)?
            └── MANDATORY 3-day founder OFF (no sprint)

[Lamaran Complete → F3 Mid]
     │
     ├── Wedding prep on schedule? (Des 2026 akad)
     │      ├── YES → continue
     │      └── NO  → Consider reschedule Q1 2027 + reallocate budget
     │
     └── Enterprise pipeline? (Ring 5 DDQ prep)
            ├── HOT → start DDQ docs
            └── COLD → Focus Ring 3 scale
```

### 11.2. Top 7 Risks (Prioritized)

| Rank | Risk | Probability | Impact | Mitigation |
|---|---|---|---|---|
| 1 | Zero paid pilot by Agt 2026 | Medium | Critical | Switch to Plan C (consulting mode), re-audit positioning |
| 2 | Pre-nikah fund shortfall | Medium-High | Personal-Critical | Downscale wedding to hemat (Rp 50 jt) + reschedule if needed |
| 3 | Founder burnout (combination business + personal life) | High | Critical | Mandatory weekly review of hours; Ring 7 priority (low effort, high margin) |
| 4 | Canon drift — team/AI dev start deviating from positioning | Medium | High | DOC 09 Master Architect Prompt enforced in every sprint; weekly canon review |
| 5 | Enterprise pilot delays to late 2027 | High | Medium | Accepted — focus Ring 3-4 scale, Ring 5 bonus |
| 6 | Device/connectivity issue (mobile-only fail) | Low | Medium | Backup: cafe/co-working 1x/week mandatory |
| 7 | Competitor replicates Ring 1 template | Medium | Low | Canon — Ring 1 is gateway, moat is Ring 5 |

### 11.3. Trigger for Angel/External Funding

**Hanya ambil funding jika SEMUA kondisi berikut true:**

1. MRR ≥ Rp 15 jt (product-market fit proven)
2. 3+ case study published
3. Lamaran/nikah event selesai (reduce personal volatility)
4. Deal terms: founder ownership ≥ 80% post-money, board seat tidak wajib, SAFE or convertible preferred
5. Check size Rp 100 jt – Rp 500 jt (jangan di bawah, tidak worth cap table friction)

**Sebaiknya TIDAK ambil funding jika:**
- MRR masih di bawah Rp 10 jt
- Belum ada case study
- Term sheet minta board seat + preferred shares
- Investor push ke "enterprise-first" (conflict dengan canon)

---

## 12. CANON LAWS v2.1 — UPDATE DARI 13 → 15 HUKUM

**Tambahan 2 hukum baru** dari DOC 10 (Law #14–#15) + klarifikasi Law #16 untuk AI-Role.

### 12.1. 15 Canon Laws v2.1

| # | Canon Law | Sumber | Implikasi |
|---|---|---|---|
| 1 | **Human Intent Remains Layer 1** | DOC 01 | AI tidak ambil keputusan legal/finansial final tanpa Human Gate |
| 2 | **No Role Collapse, Selamanya** | DOC 01 | Manusia ≠ mesin. AI murni Layer 2 Assist |
| 3 | **Canon Harus Earned, Bukan Claimed** | DOC 01 | Tidak hardcode "SOC2-ready" tanpa audit asli |
| 4 | **Live State dari Database, Bukan Memori** | DOC 01 | Fase 2+: semua state critical dari D1/KV |
| 5 | **Status Harus Jujur / Terverifikasi** | DOC 01 | Tidak ada "✅ LIVE" tanpa health-check otomatis |
| 6 | **Governance > Gimmick AI** | DOC 01 | Jual kendali, bukan hype generatif |
| 7 | **Proof Sebelum Scale** | DOC 01 | Validasi unit economics di PoC sebelum enterprise |
| 8 | **Tenant Isolation Non-Negotiable** | DOC 01 | Query D1 WAJIB ber-`tenant_id` |
| 9 | **Sell Per Layer, Not All-at-Once** | DOC 01 | Satu problem, satu layer, satu offer |
| 10 | **Entry Products are Gateway, Not Moat** | DOC 01 | Barber/FashionKas = akuisisi, bukan IP inti |
| 11 | **Governance Platform is Moat, Not Commodity** | DOC 01 | L1 lisensi tidak boleh didiskon > 20% |
| 12 | **Human Confirmation Gate Mandatory** | DOC 01 | Setiap mutation butuh `confirmed_by` |
| 13 | **Dokumen = Produk. Evidence = Proof** | DOC 01 | Setiap fitur ship butuh README + journal + verify URL |
| **14** | **Personal Finance ≠ Business Finance** | **DOC 10 §2** | Dua rekening terpisah. Personal urgency tidak di-cover Jalur B sebelum break-even |
| **15** | **Lean Before Lavish** | **DOC 10 §7** | Hire/paid ads dilarang sampai MRR cover cost + 3-bulan buffer |
| **16** | **AI-Role is Payload, Not SKU** | **DOC 10 §4** | 7 AI-Role dijual sebagai add-on ke Ring 3/4 — tidak pernah standalone |

### 12.2. Enforcement Mechanism

- **Weekly founder review:** cek 15 law compliance via checklist 1-halaman (Sabtu pagi, 15 menit).
- **AI Developer system prompt** (DOC 09) WAJIB include Law #14–#16.
- **Setiap ADR baru** harus cite "Canon law #X respected" atau "Delta request Law #X" (dengan founder approval).

---

## 13. GOVERNANCE RULE — DOKUMEN ↔ REPO ↔ CODE ALIGNMENT

Aturan tegas (non-negotiable) untuk menjaga konsistensi artefak:

### 13.1. Hierarchy of Truth

```
Tingkat 1 (Top Authority):  DOC 10 (ini) + DOC 01 Blueprint
Tingkat 2 (Architecture):   DOC 03 Architecture + DOC 06 Repo Hierarchy
Tingkat 3 (Execution):      DOC 02 Roadmap + DOC 04 Implementation + DOC 08 Estimate
Tingkat 4 (Reference):      DOC 05 Offering Ring + DOC 07 Team Building
Tingkat 5 (Tooling):        DOC 00 Master Index + DOC 09 AI Dev Prompt + BOUNDARIES × 5 + JSON maps
Tingkat 6 (Code):           Setiap repo (boundaries harus sync dengan DOC 03 & BOUNDARIES-*.md)
```

**Aturan:** Bila Tingkat N konflik dengan Tingkat N+1 → Tingkat N menang. Bila Tingkat 6 (code) melanggar Tingkat 1–5 → **rollback code**, bukan ubah dokumen.

### 13.2. Change Process (Delta Protocol)

| Kategori Perubahan | Proses |
|---|---|
| **Typo / clarification (no semantic change)** | Direct edit + commit note "typo" |
| **Price change** | ADR baru + update DOC 05 + offering-ring-map.json + PDF offering sheet regenerate + 7-day notice ke pipeline existing |
| **Canon law change** | Founder sign-off only + update DOC 01 + DOC 10 + DOC 09 AI prompt + internal all-hands note |
| **New repo / layer / ring** | ADR + update DOC 00 + DOC 03 + DOC 06 + JSON maps + BOUNDARIES new file |
| **Crystal-clarified update (this doc)** | v1.1, v1.2, … — bukan override DOC 01. Tambahkan delta notes §0 setiap versi baru |

### 13.3. Artifact Sync Rules

- Setiap kali DOC 05 Offering Ring diupdate → **WAJIB regenerate** `maps/offering-ring-map.json`.
- Setiap kali DOC 03 Architecture diupdate → **WAJIB regenerate** `maps/repo-product-map.json`.
- Setiap repo commit utama WAJIB reference "canon: DOC XX §Y".

---

## 14. PENUTUP — WHAT THIS DOCUMENT LOCKS DOWN

### 14.1. Yang Di-Lock (Tidak Boleh Berubah Tanpa Founder Sign-off)

1. **Positioning tunggal** (§1) — "Sovereign Engineer, governance-first workforce OS".
2. **Arsitektur 3-Dimensi** (§3) — Layer × Ring × AI-Role.
3. **Mapping 7 AI-Role ke Ring existing** (§4) — bukan ring baru.
4. **5-Layer Runtime** (§5) — Role Registry + Work Queue + Execution Graph + Governance Ledger + Founder Console.
5. **15 Canon Laws v2.1** (§12) — termasuk Law #14–#16 baru.
6. **Urutan eksekusi 90 hari Lean Mode** (§7) — Ring 7 first, Ring 1 second.
7. **Personal vs Business finance separation** (§2 + Law #14).

### 14.2. Yang Masih Fleksibel (Adaptable)

1. **Pricing specific dalam range** — DOC 05 §4.1 kasih range (mis. Ring 1 Rp 3–7,5 jt). Pilih poin dalam range berdasarkan negotiation context.
2. **Sprint backlog prioritization** — boleh reshuffle dalam satu fase.
3. **Hire timing** — boleh geser ± 1 fase berdasarkan MRR actual.
4. **Device workflow** — Mode A/B/C bisa dicampur berdasarkan ketersediaan.
5. **Plan A/B/C switching** — trigger-based (§9), bukan kalender.

### 14.3. What This Document Is NOT

- ❌ Ini bukan **code spec** (pakai DOC 04 + BOUNDARIES).
- ❌ Ini bukan **sales deck** (pakai Product Offering Sheet HTML).
- ❌ Ini bukan **investor pitch** (belum dibuat, tunggu MRR Rp 15 jt).
- ❌ Ini bukan **team hiring manual** (pakai DOC 07).

### 14.4. Review Cadence

| Versi | Trigger Review | Owner |
|---|---|---|
| v1.0 → v1.1 | End of F1 (Juni 2026) — review realism of lean mode | Founder |
| v1.1 → v1.2 | End of F2 (Sep 2026) — apakah AI-Role mapping actually sold? | Founder + first hire |
| v2.0 | End of F3 (Jan 2027) — post break-even, re-architect Ring 5 sprint | Founder + advisor |
| v3.0 | End of F5 (Okt 2027) — 18-bulan post-mortem, new cycle planning | Full team |

### 14.5. Final Frozen Statement

> *"Sovereign Workforce OS dibangun **cloud-first, bisa dioperasikan lean, bisa dimonitor mobile, tetapi governance-grade build tetap dijalankan lewat workflow engineering yang disiplin**. Kami tidak menjual AI. Kami menjual kepastian kontrol. Kami tidak mengikuti hype. Kami mendirikan canon. Bukan pedagang. Bukan pengguna AI. **Sovereign Engineer**."*

---

## 📎 APPENDIX A — QUICK REFERENCE CARD (1 HALAMAN CETAK)

```
┌────────────────────────────────────────────────────────────────┐
│ SOVEREIGN WORKFORCE OS · CRYSTAL-CLARIFIED QUICK CARD          │
├────────────────────────────────────────────────────────────────┤
│ POSITIONING:  Governance-first Workforce OS untuk AI.          │
│ TAGLINE:      Bukan pedagang. Bukan pengguna AI.               │
│               Sovereign Engineer.                              │
├────────────────────────────────────────────────────────────────┤
│ ARSITEKTUR 3-DIM:                                              │
│  Layer (L1–L4) × Ring (1–7) × AI-Role (7 employees)            │
├────────────────────────────────────────────────────────────────┤
│ 7 AI-ROLE (Payload, bukan SKU):                                │
│  1. AI Growth Operator       → Ring 3 add-on                   │
│  2. AI SDR Operator          → Ring 3 add-on                   │
│  3. AI Support Operator      → Ring 3 add-on                   │
│  4. AI Finance Ops           → Ring 3 add-on                   │
│  5. AI Research & Intel      → Ring 4 core                     │
│  6. AI QA Analyst            → Ring 3/5 add-on                 │
│  7. Founder Copilot Chamber  → Ring 4 core (Produk G)          │
├────────────────────────────────────────────────────────────────┤
│ 5-LAYER RUNTIME:                                                │
│  A. Role Registry       (Lane-eco)                              │
│  B. Work Queue          (Lane-eco + webapp)                     │
│  C. Execution Graph     (Tower, LangGraph Fase 3)               │
│  D. Governance Ledger   (Sovereign-os-platform)                 │
│  E. Founder Console     (webapp, mobile-first)                  │
├────────────────────────────────────────────────────────────────┤
│ URUTAN EKSEKUSI 90 HARI (LEAN):                                │
│  Bln 1: Ring 7 Advisory @ Rp 5jt/mo (1 retainer)                │
│  Bln 2: Ring 1 Vertical Pilot @ Rp 3jt                          │
│  Bln 3: Ring 1 scale + Ring 3 pipeline                          │
│  Target MRR D90: Rp 6–7 jt                                      │
├────────────────────────────────────────────────────────────────┤
│ CANON LAWS:  15 (v2.1) — §12 DOC 10                            │
│ NEW LAWS:    #14 Personal≠Business · #15 Lean Before Lavish    │
│              · #16 AI-Role is Payload, Not SKU                 │
├────────────────────────────────────────────────────────────────┤
│ NORTH STAR 18-BLN: ARR Rp 2,4 M · 50+ customer · 2 ent logo   │
│ BREAK-EVEN:  Jan 2027 (baseline) · Feb–Mar 2027 (konservatif)  │
└────────────────────────────────────────────────────────────────┘
```

---

**Haidar Faras Maulia**
*Arsitek Utama / Founder*
*PT Waskita Cakrawarti Digital*

**Dokumen ini:** ✅ LIVE v1.0 · 23 April 2026
**Canon classification:** FOUNDER LEVEL · CONFIDENTIAL · INTERNAL ONLY
**Linked canon:** DOC 00 Master Index v2.0 · DOC 01 Blueprint v1.0 · DOC 03 Architecture v1.0 · DOC 05 Offering Ring v1.0 · DOC 08 Estimate v2.0 · DOC 09 Master Architect Prompt v2.0
**Review next:** End of F1 (Juni 2026) untuk validate lean mode realism

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Governance-first. Lean-first. Founder-first. Crystal-clear.*
