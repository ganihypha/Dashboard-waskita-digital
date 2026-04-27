# 📜 CANON LAW REGISTRY — 19 HUKUM SOVEREIGN WORKFORCE OS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 2.3 (Canon #1–#18 dari DOC 11 v1.0 + Canon #19 dari ADR-016)
**Tanggal:** 24 April 2026
**Arsitek:** Haidar Faras Maulia
**Status Canon #19:** 🟡 PROPOSED — pending ADR-016 sign-off

> *"18+1 Canon Laws. Tidak ada exception. Tidak ada 'tapi'. Sovereign Engineer."*

---

## 📑 FORMAT ENTRY

Setiap canon: **Nama · Nomor · Teks · Implikasi Teknis · Cara Enforce · Violation Consequence**

---

## ⚖️ CANON LAW #1 — HUMAN LAYER 1

**Nomor:** 1
**Nama:** Human Layer 1 (No AI Autonomy)
**Teks Kanonis:**
> *"Setiap keputusan final — arsitektur, pricing, firing, eksekusi hukum kontrak — milik Layer 1 (human founder). AI Developer (Layer 2) mengeksekusi, bukan memutuskan."*

**Implikasi Teknis:**
- Semua action AI yang mengubah external state (publish, send, pay, sign) WAJIB `approval_required = true`.
- AI tidak pernah auto-execute action yang bersifat irreversible tanpa `approval_signature`.
- W7 Copilot hanya propose, tidak pernah execute.

**Cara Enforce:**
- `approval_required` default `TRUE` di semua worker.
- `human_confirmed` kolom wajib di `governance_events`.
- Chaos test: attempt write tanpa approval → harus 403.

**Violation Consequence:**
- Jika AI auto-execute tanpa approval → immediate pause semua worker + founder emergency alert.
- Insiden dicatat di ledger sebagai `canon_violation` event.

---

## ⚖️ CANON LAW #2 — NO ROLE COLLAPSE

**Nomor:** 2
**Nama:** No Role Collapse
**Teks Kanonis:**
> *"Satu AI-role hanya melakukan satu hal. AI Growth tidak jadi AI SDR. AI Finance tidak jadi AI Support. Tidak ada all-in-one agent."*

**Implikasi Teknis:**
- Setiap worker repo hanya expose endpoint untuk role spesifiknya.
- `tools_allowed` dan `tools_forbidden` harus per-role, tidak shared.
- Handoff antar-role harus via Tower (Layer C), bukan direct call.

**Cara Enforce:**
- BOUNDARIES.md per repo mendefinisikan scope secara eksplisit.
- Tool registry per worker hanya berisi tools yang relevan untuk role tersebut.
- Code review: PR yang menambah tools di luar scope = rejected.

**Violation Consequence:**
- Feature removal + sprint rollback jika terbukti role collapse.

---

## ⚖️ CANON LAW #3 — PROOF BEFORE SCALE

**Nomor:** 3
**Nama:** Proof Before Scale
**Teks Kanonis:**
> *"Tidak ada ring berikutnya tanpa case study dari ring sebelumnya. Tidak ada Enterprise tanpa 3 Ring 1 proven."*

**Implikasi Teknis:**
- Pricing tidak berubah sampai target Ring N terpenuhi.
- DOC 02 Roadmap adalah authority — tidak ada skip ring.
- Code: tidak deploy Ring 5 features sampai Ring 3 live.

**Cara Enforce:**
- DOC 08 Estimate punya milestone gates per ring.
- Founder manual check sebelum Ring upgrade.

---

## ⚖️ CANON LAW #4 — LIVE STATE FROM DB

**Nomor:** 4
**Nama:** Live State from DB (No In-Memory State)
**Teks Kanonis:**
> *"Source of truth adalah D1 database. Tidak ada state yang di-keep di memori Worker (karena stateless). Semua state di D1/KV/R2."*

**Implikasi Teknis:**
- Workers are stateless — tidak boleh pakai module-level variables untuk state.
- KV hanya untuk cache (TTL < 60s), bukan source of truth.
- Durable Objects untuk session state (Fase 3+), tapi dengan checkpoint ke R2.

**Cara Enforce:**
- Code review: module-level mutable state = rejected.
- Vitest: test dengan worker restart harus return same state.

---

## ⚖️ CANON LAW #5 — STATUS JUJUR

**Nomor:** 5
**Nama:** Status Jujur (No Fake Progress)
**Teks Kanonis:**
> *"Status yang ditampilkan ke founder adalah status real dari DB. Tidak ada hardcoded 'success', tidak ada mock data di production, tidak ada 'coming soon' yang bersembunyi di balik spinner."*

**Implikasi Teknis:**
- `/health` harus query real DB (`SELECT 1`) — jika D1 down, return 503.
- Dashboard tidak boleh show mock/static data di production.
- Error states harus visible, tidak di-hide dengan "loading...".

**Cara Enforce:**
- Integration test: D1 down → /health returns 503 (not 200).
- Code review: hardcoded status strings = rejected.

---

## ⚖️ CANON LAW #6 — LAYER ISOLATION

**Nomor:** 6
**Nama:** Layer Isolation (One Repo, One Layer)
**Teks Kanonis:**
> *"Satu repo = satu layer dominan. Tidak ada repo yang menyentuh lebih dari 2 layer berdekatan. Tidak ada cross-layer DB access."*

**Implikasi Teknis:**
- `Sovereign-os-platform` (L1) tidak boleh query D1 milik `Lane-eco` (L2).
- Worker repos (C-W) tidak boleh query D1 milik Layer D langsung — hanya via Governance Queue.
- Cross-repo communication HANYA via HTTP (signed JWT/HMAC) atau Cloudflare Queues.

**Cara Enforce:**
- BOUNDARIES.md §3: Allowed Integrations (whitelist).
- Code review: D1 binding dari repo lain = immediate reject.
- Static analysis: grep for cross-layer direct DB calls.

---

## ⚖️ CANON LAW #7 — CASH FIRST

**Nomor:** 7
**Nama:** Cash First (Revenue Before Engineering Elegance)
**Teks Kanonis:**
> *"Feature yang menghasilkan cash dalam 30 hari diprioritaskan. No engineering untuk engineering. No refactor tanpa revenue justification."*

**Implikasi Teknis:**
- Sprint planning: revenue-tied features = priority P0.
- Technical debt allowed if it doesn't block revenue.
- Infrastructure upgrade = post-revenue justification.

**Cara Enforce:**
- DOC 08 Estimate: setiap sprint harus punya "expected cash impact".
- Founder weekly review: revenue progress vs sprint goal.

---

## ⚖️ CANON LAW #8 — TENANT ISOLATION

**Nomor:** 8
**Nama:** Tenant Isolation (No Cross-Tenant Data Leak)
**Teks Kanonis:**
> *"Setiap DB query WAJIB `WHERE tenant_id = ?`. Tidak ada global query tanpa `tenant_id`. Tidak ada data satu tenant yang accessible oleh tenant lain."*

**Implikasi Teknis:**
- D1 schema: `tenant_id TEXT NOT NULL` di semua tabel utama.
- API: JWT claim `tenant_id` mandatory, extracted per request.
- No `SELECT * FROM table` without `WHERE tenant_id = ?`.

**Cara Enforce:**
- Static analysis: grep untuk query tanpa `tenant_id` filter.
- Integration test: tenant A tidak bisa read data tenant B.
- Code review: any DB query without tenant scope = rejected.

---

## ⚖️ CANON LAW #9 — SELL PER LAYER

**Nomor:** 9
**Nama:** Sell Per Layer (No Bundle Across Layers)
**Teks Kanonis:**
> *"Tidak boleh bundling produk lintas layer dalam 1 SKU. Ring 3 tidak bundled dengan Ring 5 dalam 1 invoice. Worker repo tidak dijual sebagai add-on standalone."*

**Implikasi Teknis:**
- Invoice selalu per Ring, tidak cross-Ring bundle.
- AI-role pricing adalah add-on ke Ring 3/4/5 yang memanggil mereka.
- Worker repos tidak pernah jadi line-item invoice.

**Cara Enforce:**
- Sales Playbook (DOC 14): SKU matrix (42 allowed SKUs only).
- Founder review: any new SKU proposal = ADR mini.

---

## ⚖️ CANON LAW #10 — ENTRY GATEWAY (SMALLEST RING FIRST)

**Nomor:** 10
**Nama:** Entry Gateway
**Teks Kanonis:**
> *"Semua klien mulai dari ring terkecil yang relevan. Tidak ada klien yang langsung ke Ring 5 tanpa due diligence 60 hari (enterprise exception)."*

**Implikasi Teknis:**
- Sales: tidak ada "skip ring" discount tanpa founder approval.
- Exception: enterprise DDQ process yang ketat (60 hari minimum).

---

## ⚖️ CANON LAW #11 — NO HEAVY DISCOUNT

**Nomor:** 11
**Nama:** No Heavy Discount (Pricing Integrity)
**Teks Kanonis:**
> *"Diskon maksimal 20% untuk Ring 5 (Enterprise). Diskon pilot pricing (50% setup fee) hanya untuk 3 klien pertama per ring. Founder WAJIB approve semua diskon."*

**Implikasi Teknis:**
- Sistem billing tidak boleh generate invoice dengan diskon > 20% tanpa founder JWT signature.
- Pilot pricing flag harus expire setelah 1 bulan.

---

## ⚖️ CANON LAW #12 — HUMAN CONFIRMATION GATE

**Nomor:** 12
**Nama:** Human Confirmation Gate
**Teks Kanonis:**
> *"Setiap action AI yang mengubah external state (kirim email, publish content, modifikasi akun, transfer dana) WAJIB confirmation dari manusia sebelum dieksekusi."*

**Implikasi Teknis:**
- `approval_required = true` default untuk semua external-state-changing tools.
- `email_send`, `social_post`, `payment_execute`, `contract_sign` = selalu require human.
- Hanya `email_draft`, `content_draft`, `alert_internal` yang boleh auto-run.

**Cara Enforce:**
- Tool registry: `requires_approval: true` flag di semua external tools.
- Governance events: `human_confirmed = 0` = belum boleh execute.
- Chaos test: attempt execute without `approval_signature` → 403.

---

## ⚖️ CANON LAW #13 — DOKUMEN = PRODUK

**Nomor:** 13
**Nama:** Dokumen = Produk (Evidence = Proof)
**Teks Kanonis:**
> *"Dokumentasi adalah deliverable, bukan afterthought. Tidak ada fitur yang shipped tanpa BOUNDARIES.md + CHANGELOG entry. Evidence di R2 = bukti nyata, bukan screenshot."*

**Implikasi Teknis:**
- Deploy checklist: README updated? BOUNDARIES updated? CHANGELOG entry?
- Governance events: `evidence_url` di R2 mandatory untuk semua agent actions.
- DOC 00 Master Index = living document, update per milestone.

**Cara Enforce:**
- CI: check CHANGELOG updated on main push (soft check, warn only).
- Code review: PR tanpa description yang jelas = request changes.

---

## ⚖️ CANON LAW #14 — MOBILE FIRST

**Nomor:** 14
**Nama:** Mobile First (Thumb-Reachable UI)
**Teks Kanonis:**
> *"Semua founder-facing UI harus mobile-first (320px → up). Founder adalah operator tunggal — HP adalah perangkat primer. Desktop adalah bonus."*

**Implikasi Teknis:**
- Tailwind: `sm:` breakpoint = default. `md:` dan `lg:` = enhancement only.
- Critical actions (approve/reject) harus bisa dilakukan dengan 1 tap dari iPhone SE.
- No horizontal scroll on mobile for main content.

**Cara Enforce:**
- PR review: test di 375px viewport width.
- Playwright test: screenshot di 375px × 667px untuk all critical flows.

---

## ⚖️ CANON LAW #15 — LEAN BEFORE LAVISH

**Nomor:** 15
**Nama:** Lean Before Lavish (No Paid Infra Prematur)
**Teks Kanonis:**
> *"Tidak ada upgrade infra berbayar sampai revenue cukup. Cloudflare Free tier dulu. $5/mo hanya jika > 100k req/day terbukti. No overengineering."*

**Implikasi Teknis:**
- F2 (Mei-Sep 2026): semua Cloudflare free tier.
- LLM cost adalah satu-satunya variable cost (bukan infra).
- No Kubernetes, no multi-region, no custom servers sampai F4+.

**Cara Enforce:**
- Monthly infra review: cost vs revenue comparison.
- Founder approval for any paid infra addition.

---

## ⚖️ CANON LAW #16 — AI-ROLE IS PAYLOAD, NOT SKU

**Nomor:** 16
**Nama:** AI-Role is Payload, Not SKU
**Teks Kanonis:**
> *"AI-role (Growth, SDR, Support, Finance, Research, QA, Copilot) adalah payload yang attach ke Ring 3/4/5, bukan produk standalone. Tidak pernah dijual sebagai produk sendiri."*

**Implikasi Teknis:**
- Invoice: tidak pernah ada line-item "AI Growth Operator" tanpa "Lane Control Pack" di invoice yang sama.
- Pricing: AI-role pricing adalah add-on ke Ring price, bukan standalone.
- Worker repos: tidak pernah accessible tanpa JWT dari allowed callers.

**Cara Enforce:**
- Sales Playbook: SKU matrix hanya 42 approved SKUs.
- Worker repos: `/api/*` hanya accessible dengan valid Tower JWT.
- Canon #19 guard middleware.

---

## ⚖️ CANON LAW #17 — EVERY AGENT ACTION LOGS TO LEDGER

**Nomor:** 17
**Nama:** Every Agent Action Logs to Ledger
**Teks Kanonis:**
> *"Setiap action AI (LLM call, tool call, handoff, approval request) WAJIB emit governance event ke Layer D (immutable ledger). Tidak ada silent execution."*

**Implikasi Teknis:**
- `GOVERNANCE_QUEUE` binding wajib di semua worker.
- Setiap eksekusi: pre-action log + post-action log (success/fail/approval).
- Evidence (raw I/O) wajib di R2, referenced via `evidence_url`.
- `input_hash` + `output_hash` (SHA256) untuk integrity verification.

**Cara Enforce:**
- Code review: executor code tanpa `emitGovernanceEvent()` call = reject.
- Integration test: verify governance_events table populated after every execution.
- Daily cron: check for executions without corresponding governance events.

---

## ⚖️ CANON LAW #18 — FRAMEWORK IS COMMODITY

**Nomor:** 18
**Nama:** Framework is Commodity (No Framework Lock-in)
**Teks Kanonis:**
> *"Framework AI (LangGraph, OpenAI SDK, CrewAI, smolagents) adalah komoditas yang bisa di-swap. Moat kita adalah Canon Laws + Governance Ledger, bukan framework choice."*

**Implikasi Teknis:**
- F0-F2: Plain Hono + direct LLM call. Tidak pakai AI framework.
- F3: LangGraph + OpenAI Agents SDK, dengan ADR terdokumentasi.
- F4+: CrewAI optional. Semua swap via ADR, tidak ad-hoc.
- Framework tidak boleh mengubah governance event contract.

**Cara Enforce:**
- ADR wajib untuk setiap framework adoption.
- Integration test: governance events intact setelah framework swap.
- No framework-specific types di `@sovereign/worker-contracts` (pure TypeScript interfaces).

---

## ⚖️ CANON LAW #19 — WORKER REPOS ARE IMPLEMENTATION, NEVER SKU

**Nomor:** 19
**Nama:** Worker Repos are Implementation, Never SKU
**Teks Kanonis (PROPOSED via ADR-016):**
> *"Setiap worker repo yang mengimplementasikan 1 AI-role adalah sub-layer teknis di bawah Layer C Execution Graph (Layer C-W). Worker repo:*
> *1. Tidak pernah menjadi line-item invoice.*
> *2. Tidak pernah di-listing di marketplace sebagai standalone product.*
> *3. Tidak pernah punya domain publik terbuka — WAJIB JWT-signed dari Lane-eco / webapp / SOP.*
> *4. Tidak pernah dijual lisensi kode sumber.*
> *5. Setiap action worker WAJIB emit governance event (Canon #17 diperkuat)."*

**Status:** 🟡 PROPOSED — menunggu ADR-016 Opsi A sign-off

**Implikasi Teknis:**
- `/api/*` routes di semua worker: JWT validation mandatory (caller = Tower/Lane-eco/webapp/SOP).
- `x-caller-repo` header wajib dari caller, divalidasi oleh Canon #19 middleware.
- Worker domain (`ai-growth-operator.pages.dev`) tidak dipublikasikan ke klien.
- Sales material tidak pernah menyebut "AI Growth Operator repo" sebagai produk.

**Cara Enforce (kode):**
```typescript
// src/canon/rules.ts
const ALLOWED_CALLERS = ['sovereign-ecosystem', 'lane-eco-budget-control', 'sovereign-cmd-center', 'sovereign-os-platform']

app.use('/api/*', (c, next) => {
  const caller = c.req.header('x-caller-repo')
  if (!caller || !ALLOWED_CALLERS.includes(caller)) {
    return c.json({ error: 'Canon #19 violation: unauthorized caller' }, 403)
  }
  return next()
})
```

**Violation Consequence:**
- Worker accessible tanpa JWT → immediate takedown + incident report ke governance ledger.
- Worker sold as standalone SKU → sales rollback + ADR violation review.

---

## 🗂️ CANON LAW SUMMARY TABLE

| # | Nama | Domain | Enforcement Level |
|---|---|---|---|
| 1 | Human Layer 1 | Governance | CRITICAL |
| 2 | No Role Collapse | Architecture | HIGH |
| 3 | Proof Before Scale | Business | HIGH |
| 4 | Live State from DB | Technical | HIGH |
| 5 | Status Jujur | UI/API | MEDIUM |
| 6 | Layer Isolation | Architecture | CRITICAL |
| 7 | Cash First | Business | HIGH |
| 8 | Tenant Isolation | Security | CRITICAL |
| 9 | Sell Per Layer | Sales | HIGH |
| 10 | Entry Gateway | Sales | MEDIUM |
| 11 | No Heavy Discount | Finance | MEDIUM |
| 12 | Human Confirmation Gate | AI Safety | CRITICAL |
| 13 | Dokumen = Produk | Process | MEDIUM |
| 14 | Mobile First | UI/UX | MEDIUM |
| 15 | Lean Before Lavish | Finance | MEDIUM |
| 16 | AI-Role is Payload | Sales/Architecture | HIGH |
| 17 | Every Action Logs | AI Safety/Compliance | CRITICAL |
| 18 | Framework is Commodity | Technical | MEDIUM |
| 19 | Worker Repos = Implementation | Architecture/Sales | HIGH (PROPOSED) |

**Enforcement Levels:**
- **CRITICAL:** Violation = immediate stop + incident report. No exception.
- **HIGH:** Violation = PR rejection + ADR mini required for exception.
- **MEDIUM:** Violation = warning + document exception reason.

---

## 📊 CANON LAW × WORKER REPO MAPPING

| Canon | W1 Growth | W2 SDR | W3 Support | W4 Finance | W5 Research | W6 QA | W7 Copilot |
|---|---|---|---|---|---|---|---|
| #1 Human Gate | ✅ approval_req | ✅ first-touch | ✅ T3+ | ✅ ALL | ✅ publish only | ✅ release note | ✅ propose-only |
| #2 No Collapse | ✅ GTM only | ✅ SDR only | ✅ support only | ✅ finance only | ✅ research only | ✅ QA/read only | ✅ read/propose |
| #6 Layer Iso | ✅ C-W only | ✅ C-W only | ✅ C-W only | ✅ C-W only | ✅ C-W only | ✅ C-W only | ✅ C-W only |
| #8 Tenant Iso | ✅ tenant_id | ✅ tenant_id | ✅ tenant_id | ✅ tenant_id | ✅ tenant_id | ✅ tenant_id | ✅ tenant_id |
| #12 Human Gate | ✅ publish gate | ✅ first-send | ✅ T3+ gate | ✅ ALL finance | ➖ read-only | ✅ release gate | ✅ ALL actions |
| #16 Payload | ✅ Ring 3 add-on | ✅ Ring 3 add-on | ✅ Ring 3 add-on | ✅ Ring 3/5 | ✅ Ring 4 CORE | ✅ Ring 3/5 | ✅ Ring 4 only |
| #17 Log All | ✅ governance | ✅ governance | ✅ governance | ✅ governance | ✅ governance | ✅ governance | ✅ governance |
| #19 Not SKU | ✅ JWT-gated | ✅ JWT-gated | ✅ JWT-gated | ✅ JWT-gated | ✅ JWT-gated | ✅ JWT-gated | ✅ JWT-gated |

---

**Dokumen ini:** `docs/ai-employee/CANON-LAW-REGISTRY.md` v2.3
**Update trigger:** ADR sign-off, Canon Law addition, atau violation incident.
**Authority:** Dokumen ini adalah mirror dari DOC 01 §10, DOC 10 §13, DOC 11 §13 — update DOC 01/10/11 DULU, baru mirror ke sini.

---

> *"18+1 Canon Laws. Tidak ada exception. Tidak ada 'tapi'. Sovereign Engineer."*
> *— Baca ini setiap minggu. Hapalkan yang CRITICAL. Sisanya, gunakan sebagai checklist.*
