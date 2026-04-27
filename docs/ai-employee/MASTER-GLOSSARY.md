# 📖 MASTER GLOSSARY — SOVEREIGN WORKFORCE OS · AI EMPLOYEE

**PT Waskita Cakrawarti Digital**
**Versi:** 3.0 · 26 April 2026 (Session 8 — Updated with DOC 27-28 + enhanced terms)

---

## A

| Term | Definition |
|---|---|
| **ADR** | Architecture Decision Record — dokumen formal untuk keputusan arsitektur. Contoh: ADR-016. |
| **ADR Sign-off** | Founder secara resmi menyetujui ADR via git commit dengan `--trailer "Decision: OPSI-A"`. |
| **AI-Role** | Satu peran AI spesifik (Growth, SDR, Support, Finance, Research, QA, Copilot). DOC 11 §3. |
| **Approval Gate** | Checkpoint dimana human harus approve sebelum action dijalankan. Canon #1 + #12. |
| **Atomic Deploy** | Deployment yang langsung aktif tanpa downtime. Cloudflare Workers default behavior. |
| **auto_ok** | Status approval: worker boleh langsung eksekusi tanpa tunggu human (read-only actions). |
| **awaiting_approval** | Status: output sudah ada tapi butuh human klik "Approve" sebelum downstream action. |

## B

| Term | Definition |
|---|---|
| **BOUNDARIES.md** | Dokumen wajib per-repo: scope, batasan, integrasi, hak akses. Canon #13. |
| **Break-Even** | Titik impas: setup fee terbayar penuh dari margin bulanan (DOC 24 §5). |
| **Budget (Per-Worker)** | Batas biaya harian/bulanan per AI-role. W1=$3/day, W7=$5/day. Enforced Layer A + worker. |

## C

| Term | Definition |
|---|---|
| **Canon Law** | Hukum arsitektur yang tidak boleh dilanggar (19 total). DOC 11 §13 + CANON-LAW-REGISTRY. |
| **Canon #19** | "Worker Repos are Implementation, Never SKU." Worker tidak pernah dijual standalone. |
| **CF (Cloudflare)** | Platform deployment utama: Workers, Pages, D1, KV, R2, Queues. |
| **CI/CD** | Continuous Integration / Continuous Deployment. GitHub Actions → Wrangler deploy (DOC 26). |
| **Chaos Testing** | Test resiliensi: simulasi failure (LLM timeout, DB down, dll). DOC 22 §7. |
| **Circuit Breaker** | Mekanisme darurat: jika revenue/metric dibawah threshold → pause/pivot. DOC 28 §11. |
| **Confidence Gate** | W3 Support: auto-reply hanya jika confidence ≥ 95%. Dibawah itu = human. |
| **Copilot Chamber** | W7 — flagship worker, propose-only, read all layers, NEVER execute. |
| **Cost Attribution** | Formula per-tenant per-worker: `total = llm_cost + tool_cost + infra_cost`. DOC 20 §6 + DOC 24. |

## D

| Term | Definition |
|---|---|
| **D1** | Cloudflare D1 — SQLite terdistribusi. Source of truth (Canon #4). |
| **DDQ** | Due Diligence Questionnaire — verifikasi enterprise (Ring 5+). |
| **Durable Objects** | Cloudflare Durable Objects — stateful agent session (Fase 3+). |

## E-F

| Term | Definition |
|---|---|
| **Evidence** | Raw prompt + output disimpan di R2. Wajib per execution (Canon #17). |
| **Execution Playbook** | Dokumen step-by-step setelah keputusan diambil. DOC-28 = ADR-016 playbook. |
| **Fase (F0–F5)** | Tahap: F0 Seed, F1 Pre-Revenue, F2 First Revenue, F3 Scale, F4 Enterprise, F5 Marketplace. |

## G

| Term | Definition |
|---|---|
| **Governance Event** | Event immutable ditulis ke Layer D. Canon #17. |
| **Governance Ledger** | Audit trail WORM di sovereign-os-platform (Layer D). |
| **Governance Queue** | Cloudflare Queue `sovereign-governance-events`. Transport governance events. |
| **Gross Margin** | Revenue - Variable Cost. Ring 3: 91.9%, Ring 4: 93.7%, Ring 5: 97.7% (DOC 24). |

## H

| Term | Definition |
|---|---|
| **Handoff** | Transfer konteks dari satu worker ke worker lain melalui Tower. |
| **Hono** | Framework web ringan untuk Cloudflare Workers/Pages. |
| **Human Gate** | = Approval Gate. Canon #1 + #12. |

## I-J

| Term | Definition |
|---|---|
| **ICP** | Ideal Customer Profile — target prospek untuk outreach (W2 SDR). |
| **JWT** | JSON Web Token — autentikasi antar-service. Short-TTL (5 min). DOC 23 §2. |

## K

| Term | Definition |
|---|---|
| **KPI** | Key Performance Indicator per worker. W1: ≥20 drafts/week. DOC 20 §5. |
| **KV** | Cloudflare Workers KV — key-value store untuk cache (bukan source of truth). |
| **Kill Switch** | Emergency: stop semua workers sekaligus. DOC 21 §2. |

## L

| Term | Definition |
|---|---|
| **Lane-eco** | `Lane-eco-budget-control-system` — repo Layer A (Role Registry) + Layer B (Work Queue). |
| **Layer A** | Role Registry & Budget — konfigurasi AI-role per tenant. |
| **Layer B** | Work Queue — antrian ticket untuk dikerjakan worker. |
| **Layer C** | Execution Graph — Tower/orchestrator (`sovereign-ecosystem`). |
| **Layer C-W** | Worker Sub-Layer — 7 AI Employee worker repos. NEW dari ADR-016. |
| **Layer D** | Governance Ledger — audit trail immutable (`sovereign-os-platform`). |
| **Layer E** | Founder Console — webapp (`sovereign-cmd-center`). |

## M-N

| Term | Definition |
|---|---|
| **Miniflare** | Local emulator untuk Cloudflare Workers. Digunakan untuk testing (DOC 22 §3). |
| **MRR** | Monthly Recurring Revenue — target pendapatan per bulan. |
| **MVR** | Minimum Viable Revenue — pendapatan minimum berulang yang membuktikan PMF. Target: Rp 15 jt/mo. DOC 27 §2. |

## O-P

| Term | Definition |
|---|---|
| **Onboarding** | 5-phase proses aktivasi tenant baru. DOC 25. |
| **PDP** | Perlindungan Data Pribadi — UU No. 27/2022 Indonesia. |
| **Payload** | AI-role sebagai payload (bukan produk standalone). Canon #16. |
| **PII Sanitizer** | Modul yang mendeteksi + hash (SHA256) data pribadi sebelum masuk LLM. W3 + W4. |
| **Polyrepo** | Strategi 1 repo = 1 concern. |

## R

| Term | Definition |
|---|---|
| **R2** | Cloudflare R2 — object storage S3-compatible. Untuk evidence. |
| **Retention Policy** | Kebijakan penyimpanan data. W4 Finance: 7 tahun (UU Perpajakan Pasal 28). |
| **Ring (1–7)** | Tier produk: R1 Landing → R7 Advisory. |
| **Ring 7 Advisory** | Paket konsultasi tanpa kode — monetize founder knowledge. Revenue pertama. DOC 27 §4. |
| **ROPA** | Record of Processing Activities — GDPR requirement. |
| **Rollback** | Revert deployment ke versi sebelumnya. DOC 26 §7. |

## S

| Term | Definition |
|---|---|
| **SKU** | Stock Keeping Unit — unit produk dijual. Canon #19: worker bukan SKU. |
| **SLO** | Service Level Objective — target formal per worker: availability ≥99.5%, latency p95 ≤15s, error ≤2%. DOC 20 §2. |
| **SOP** | `Sovereign-os-platform` — repo Layer D (Governance Ledger). |
| **Sprint A0–A8** | 9 sprint build 7 AI Employee. A0=Approval → A8=Hardening. |
| **STRIDE** | Threat model: Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation. |

## T

| Term | Definition |
|---|---|
| **Tax Calendar** | Engine reminder deadline pajak Indonesia (PPh 21/23/25, PPN, SPT). W4 Finance. DOC W4 §9. |
| **Telemetry Middleware** | Hono middleware yang auto-log setiap request: duration, cost, tokens, canon checks. DOC 20 §8. |
| **Tenant** | Klien yang menggunakan OS. Ter-isolasi (Canon #8). |
| **Tier (T1–T5)** | Tier tenant: T1 UMKM → T5 Global. |
| **Tower** | `Sovereign-ecosystem` — orchestrator Layer C. |
| **TTL** | Time-to-Live — durasi validitas token/cache. JWT = 5 min. |
| **Trunk-based Dev** | Branch strategy: short-lived branches, merge ke `main` ASAP. DOC 26 §2. |

## U

| Term | Definition |
|---|---|
| **Unit Economics** | Revenue minus cost per tenant per Ring. DOC 24 §4. |
| **UU Perpajakan** | Undang-undang perpajakan Indonesia. Pasal 28: wajib simpan data 7 tahun. |

## V

| Term | Definition |
|---|---|
| **Vitest** | Test framework JavaScript/TypeScript. Digunakan dengan Miniflare (DOC 22 §3). |

## W

| Term | Definition |
|---|---|
| **W1–W7** | 7 AI Employee worker: W1 Growth, W2 SDR, W3 Support, W4 Finance, W5 Research, W6 QA, W7 Copilot. |
| **webapp** | `sovereign-cmd-center` — Founder Console (Layer E). Port 3000 (local). |
| **Worker** | Cloudflare Worker — serverless function. Or AI Employee worker repo. |
| **WorkerRequest** | Standard request schema untuk semua worker. DOC 23 §3. |
| **WorkerResponse** | Standard response schema dari worker. DOC 23 §3. |
| **Workforce Health Score** | Composite SLO score 0-100. 90+= 🟢, 70-89= 🟡, <70= 🔴. DOC 20 §2.2. |
| **WORM** | Write Once Read Many — trigger Layer D yang mencegah UPDATE/DELETE. |
| **Wrangler** | CLI tool Cloudflare untuk development dan deployment. |

---

**Dokumen ini:** `docs/ai-employee/MASTER-GLOSSARY.md` v3.0

> *"Bahasa yang sama = pemahaman yang sama = eksekusi yang sinkron."*
