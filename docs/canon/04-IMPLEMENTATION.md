# 🛠️ DOC 04 — IMPLEMENTATION & TECH ARCHITECTURE (v2)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama:** Haidar Faras Maulia
**Versi Dokumen:** 2.0 · 22 April 2026
**Sebelumnya:** v1.0 (22 Apr 2026, lingkup 5 repo existing)

> *Tech stack, ADR, dan deployment canon yang mengikat seluruh 8 repo × 4 layer × 7 Ring.*

---

## 0. PERUBAHAN v1 → v2

| # | Perubahan | Dampak |
|---|---|---|
| 1 | Tambah 3 repo planned (`sovereign-vertical-wl-builder`, `sovereign-marketplace`, `sovereign-advisory-crm`) ke matrix tech stack | §3 Tech Stack + §6 Deployment |
| 2 | Tambah ADR-009 (JSON maps sebagai machine-readable mirror DOC 03) | §12 ADR |
| 3 | Tambah ADR-010 (Cloudflare Queues untuk inter-repo event, Fase 3+) | §12 ADR |
| 4 | Perjelas data store per layer (mirror DOC 03 §5.3) | §4 Data Model |
| 5 | Pindahkan migrasi L4 FashionKas/ResellerKas dari Fase 2 ke Fase 3 | §11 Migration Roadmap |
| 6 | Tambahkan DoD item: "update `maps/*.json` saat rename/tambah produk" | §13 Definition of Done |

---

## 1. SYSTEM ARCHITECTURE

### 1.1. Overview (Multi-Repo · Edge-First)

Sovereign Workforce OS berjalan **sepenuhnya di Cloudflare edge** (Pages + Workers + D1 + KV + R2). Tidak ada Node.js runtime server, tidak ada container, tidak ada VM. Semua repo adalah Hono + Cloudflare Pages.

```
                     ┌─────────────────────────────────────┐
                     │ Hub · webapp (Sovereign Cmd Center) │
                     │ Hono + Vite + localStorage (→ D1)   │
                     └──────────────┬──────────────────────┘
                                    │
      ┌─────────────────┬───────────┴───────────┬──────────────────┐
      │                 │                       │                  │
┌─────▼─────┐    ┌──────▼────────┐       ┌──────▼─────┐     ┌──────▼──────┐
│ L1 SOP    │    │ L2 Lane-Eco   │       │ L3 Tower   │     │ L4 B+C / WL │
│ D1+KV+R2  │    │ D1+KV+R2      │       │ D1+R2      │     │ D1 (Fase2+) │
└───────────┘    └───────────────┘       └────────────┘     └─────────────┘
```

### 1.2. Prinsip Arsitektur Teknis

1. **Edge-only runtime** — Tidak ada Node API, tidak ada filesystem, tidak ada process manager.
2. **Polyrepo** — Setiap repo deploy independen, D1/KV/R2 binding terpisah.
3. **Stateless Workers** — Semua state di D1/KV/R2, tidak di memori proses.
4. **Human-in-the-loop** — Keputusan finansial/legal tidak boleh otomatis.
5. **Tenant-first** — `tenant_id` wajib di schema L1/L2 sejak Day 1.

---

## 2. REPO INVENTORY (8 REPO)

| # | Repo | Owner | Live? | Layer | Tech |
|---|---|---|---|---|---|
| 1 | `webapp` | ganihypha | ✅ v6 | Hub → L3 | Hono · Vite · Tailwind CDN · localStorage |
| 2 | `Sovereign-os-platform` | ganihypha | ✅ v2.2-P22 | L1 | Hono · D1 · KV · R2 · JWT |
| 3 | `Lane-eco-budget-control-system` | ganihypha | ✅ v1.6-H24 | L2 | Hono · D1 · KV · webhook · SSE |
| 4 | `Sovereign-ecosystem` | ganihypha | 🟠 v0.0.1 | L3 | Hono · D1 · R2 · single-tenant |
| 5 | `pre-barber-and-coffee` | ganihypha | ✅ v1.0.0 | L4 | Hono · Vite · PWA · localStorage |
| 6 | `sovereign-vertical-wl-builder` | (planned) | 🔲 Fase 2 | L4 | Hono · D1 · R2 (template bundle) |
| 7 | `sovereign-marketplace` | (planned) | 🔲 Fase 5 | Hub | Hono · D1 · KV · R2 · Stripe/Xendit |
| 8 | `sovereign-advisory-crm` | (planned) | 🔲 Fase 3 | Hub (internal) | Hono · D1 · webhook (Slack/email) |

---

## 3. TECH STACK PER LAYER

### 3.1. Versi Terkunci (Fase 0–2)

| Komponen | Versi | Layer(s) |
|---|---|---|
| Hono | 4.12.12 | Semua |
| Cloudflare Workers/Pages | Runtime 2024-01-01 compat | Semua |
| Vite | 6.4.2 | Hub, L4 |
| `@hono/vite-cloudflare-pages` | ^0.4.2 | Semua |
| Wrangler | 4.84.1 | Semua |
| Tailwind CSS | CDN 3.x (build-integrated di Fase 2) | Semua frontend |
| TypeScript | 5.x strict | Semua |
| D1 (SQLite) | managed | L1, L2, L3, L4 (Fase 2+), Hub (Fase 2+) |
| KV Namespace | managed | L1, L2, Marketplace |
| R2 Storage | managed | L1, L2, L3, Marketplace, WL Builder |
| PM2 (dev only) | latest | Local sandbox |

### 3.2. Matrix Stack per Layer

| Layer | Framework | Storage | Auth | Realtime | Static Assets |
|---|---|---|---|---|---|
| **Hub** | Hono + Vite | localStorage → D1 | none (Fase 0–1) → JWT (Fase 2+) | — | `public/static/*` via `hono/cloudflare-workers` |
| **L1** | Hono | D1 + KV + R2 | JWT + tenant_id | SSE (events) | `public/static/*` |
| **L2** | Hono | D1 + KV | JWT (inherit L1) | webhook ingress + SSE | `public/static/*` |
| **L3** | Hono | D1 + R2 | magic-link / single-user | — | `public/static/*` |
| **L4** | Hono | localStorage → D1 | anonymous / magic-link | — | PWA manifest + service worker (Fase 2) |

### 3.3. Forbidden (Blacklist)

- ❌ Node APIs: `fs`, `path`, `child_process`, `net`, `os`, `cluster`, dll.
- ❌ Server stateful (Express, Fastify, Koa, NestJS).
- ❌ Database server (Postgres, MySQL, MongoDB) selain via HTTPS API.
- ❌ WebSocket server (pakai SSE di Workers).
- ❌ Shared D1 across repo (setiap repo punya D1 sendiri).
- ❌ Monorepo tools (Nx, Turborepo) untuk menggabungkan repo produksi.

---

## 4. DATA MODEL

### 4.1. localStorage Keys (Hub v6)

| Key | Tujuan | Migrasi |
|---|---|---|
| `sovereign_sprint_v2` | Sprint tracker Hub | → D1 `sprints` (ADR-006 Fase 2) |
| `sovereign_scorecard_v5` | Scorecard 7-Ring | → D1 `scorecards` |
| `sovereign_briefs_v1` | Founder briefs | → D1 `founder_briefs` |
| `sovereign_leads_v2` | Lead pipeline | → D1 `leads` |

### 4.2. D1 Schema (L1 Sovereign-os-platform — canonical)

```sql
CREATE TABLE IF NOT EXISTS tenants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('T1','T2','T3','T4','T5')),
  status TEXT NOT NULL DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS governance_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  actor TEXT NOT NULL,                -- 'human' | 'ai:<model>'
  human_confirmed INTEGER NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES tenants(id)
);

CREATE INDEX IF NOT EXISTS idx_gov_events_tenant ON governance_events(tenant_id, created_at);
```

### 4.3. D1 Schema (L2 Lane-Eco — canonical)

```sql
CREATE TABLE IF NOT EXISTS lanes (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  name TEXT NOT NULL,
  budget_monthly_idr INTEGER NOT NULL,
  spend_mtd_idr INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS budget_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lane_id TEXT NOT NULL,
  amount_idr INTEGER NOT NULL,
  reason TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lane_id) REFERENCES lanes(id)
);
```

### 4.4. D1 Schema (L3 Sovereign-ecosystem / Tower)

```sql
CREATE TABLE IF NOT EXISTS founder_briefs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  content_md TEXT,
  ring INTEGER CHECK (ring BETWEEN 1 AND 7),
  status TEXT DEFAULT 'draft',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### 4.5. D1 Schema (Hub webapp — Fase 2+)

```sql
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  ring INTEGER,
  tier TEXT,
  source TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sprints (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sprint_no INTEGER NOT NULL,
  phase TEXT,
  goal TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. SECURITY MODEL

1. **JWT + tenant_id** — semua API L1/L2 wajib validasi token + scope tenant.
2. **Secrets via `wrangler secret put`** — pernah masuk commit = rotate immediately.
3. **CORS whitelist** — per repo, hanya domain sister yang diizinkan.
4. **Cloudflare Turnstile** — rate-limit form public di landing page.
5. **Immutable audit** — `governance_events` append-only, backup D1 → R2 harian.
6. **No secret exposure** — dokumen, PR, journal, slide tidak pernah memuat API key / hash.

---

## 6. DEPLOYMENT PIPELINE

### 6.1. Current (Fase 0–1)

```
dev laptop → git push origin main → Cloudflare Pages auto-deploy
```

### 6.2. Target (Fase 2+)

```
PR → GitHub Actions:
  1. npm ci
  2. npm run build
  3. npm test (Vitest)
  4. Wrangler preview deploy → <pr>.repo.pages.dev
  5. Manual approval (founder)
  6. Merge ke main → production deploy
```

### 6.3. Environment Matrix

| Env | Branch | Domain | D1 Binding |
|---|---|---|---|
| Local | any | `localhost:3000` | `--local` SQLite |
| Preview | PR branch | `<pr>.repo.pages.dev` | preview D1 |
| Staging | `staging` | `staging.repo.pages.dev` | staging D1 |
| Production | `main` | `repo.pages.dev` | production D1 |

---

## 7. INTEGRATION INVENTORY

### 7.1. Active (Fase 0–1)

- Cloudflare Pages (deploy)
- GitHub (source control)
- Wrangler (CLI)

### 7.2. Planned Fase 2

- Resend (transactional email)
- Xendit / Midtrans / Stripe (pembayaran pilot)
- Sentry (error tracking L1/L2)
- PostHog (product analytics)

### 7.3. Planned Fase 3+

- Slack / Discord webhook (ops alert)
- Clerk / Auth0 (multi-tenant auth)
- Intercom (customer support)
- Segment (CDP)

---

## 8. CODING STANDARDS

- TypeScript **strict** mode di semua repo.
- Handler Hono ≤ **50 LOC**. Lebih → pecah ke service/module.
- Static assets di `public/static/*`, import via `hono/cloudflare-workers` `serveStatic`.
- Tidak ada Node.js API di runtime Workers.
- Commit message format: `feat|fix|chore|docs(<scope>): <subject>` (conventional commits).
- Branch: `main` = produksi. Feature: `feat/<short>`, Fix: `fix/<short>`.
- Semua PR wajib review founder (sampai Fase 3).

---

## 9. TESTING STRATEGY

| Level | Tool | Target Coverage | Status |
|---|---|---|---|
| Unit | Vitest | ≥ 70% (Fase 2+) | Baseline Fase 2 |
| Integration | Vitest + Miniflare | Happy path | Fase 2 |
| E2E | Playwright | Top-5 user flow | Fase 3 |
| Visual regression | Percy/Chromatic | Landing page | Fase 3 |
| Load | k6 | 100 rps @ P95 < 200ms | Fase 4 |

---

## 10. OBSERVABILITY & SLO

| Metric | Target | Measurement |
|---|---|---|
| Availability | 99.5% | Cloudflare Analytics |
| P95 Latency | < 200 ms | Cloudflare + Sentry |
| Error Rate | < 0.5% | Sentry |
| Incident Response | < 15 min ack | PagerDuty (Fase 3) |
| D1 Backup Success | 100% daily | Cron job + R2 check |

---

## 11. MIGRATION ROADMAP

| # | Item | Dari | Ke | Fase | Owner Repo |
|---|---|---|---|---|---|
| M1 | Tailwind CDN → build-integrated | CDN | Vite plugin | Fase 2 | Semua frontend |
| M2 | localStorage → D1 sync (Hub) | client-only | D1 + client cache | Fase 2 | `webapp` |
| M3 | Monolith `index.tsx` → module split | 1 file | routes/ + services/ | Fase 2 | `webapp` |
| M4 | Anonymous → JWT auth | none | JWT + tenant_id | Fase 2 | L1, L2 |
| M5 | Mobile UI scroll fix | broken | responsive | Fase 1 | `webapp` |
| M6 | Chart integration | none | Chart.js CDN | Fase 2 | Hub, L3 |
| M7 | D1 migration scripts | manual | `wrangler d1 migrations` | Fase 2 | Semua D1-enabled |
| M8 | PWA service worker | none | workbox | Fase 2 | L4 |
| M9 | FashionKas / ResellerKas fork | — | fork `pre-barber-and-coffee` | **Fase 3** *(moved from Fase 2)* | new L4 repos |
| M10 | Cloudflare Queues (inter-repo event) | — | Queues | Fase 3 | L1 → L2 |

---

## 12. ARCHITECTURE DECISION RECORDS (ADR)

### ADR-001 · Cloudflare Workers/Pages over Vercel/Netlify
**Decision:** Cloudflare. **Rationale:** global edge, D1 native, cost efficient, satu stack. **Status:** Accepted.

### ADR-002 · Client-side localStorage first (Hub)
**Decision:** localStorage di Fase 0–1, D1 sync Fase 2+. **Rationale:** velocity solo-founder. **Status:** Accepted, sunset Fase 2.

### ADR-003 · Multi-repo (polyrepo), bukan monorepo
**Decision:** Polyrepo. **Rationale:** Canon #9 (jual per layer), isolasi deploy, layer independen. **Status:** Accepted, frozen.

### ADR-004 · JSX Hono untuk SSR ringan
**Decision:** JSX di Hono (bukan React SSR). **Rationale:** zero-runtime overhead, cocok dengan Pages. **Status:** Accepted.

### ADR-005 · 5-tier pricing frozen 6 bulan
**Decision:** T1–T5 tidak boleh diubah sampai Okt 2026. **Rationale:** positioning stability. **Status:** Accepted, escalation-only.

### ADR-006 · localStorage → D1 sync (Hub), bukan rewrite
**Decision:** Sync, bukan rewrite. **Rationale:** preserve Fase 0 artifact. **Status:** Accepted, jadwal Fase 2.

### ADR-007 · Tenant isolation WAJIB sejak Day 1 di L1
**Decision:** Tidak ada "single-tenant first" di L1. **Rationale:** Canon #4 tenant isolation, hindari rewrite. **Status:** Accepted.

### ADR-008 · Canon Laws sebagai commit-gate
**Decision:** PR yang melanggar Canon di-reject otomatis (checklist di DoD). **Rationale:** governance-first. **Status:** Accepted.

### ADR-009 · JSON maps sebagai machine-readable mirror DOC 03 *(NEW v2)*
**Decision:** `maps/repo-product-map.json` dan `maps/offering-ring-map.json` adalah mirror machine-readable dari DOC 03. DOC 03 tetap source of truth. JSON wajib diupdate tiap delta DOC 03. **Rationale:** enable tooling (landing page, sales deck generator) tanpa parse Markdown. **Status:** Accepted.

### ADR-010 · Cloudflare Queues untuk inter-repo event (Fase 3+) *(NEW v2)*
**Decision:** Inter-repo event bus via Cloudflare Queues, bukan HTTP polling atau webhook langsung. **Rationale:** reliability, backpressure, retry built-in. **Status:** Accepted, aktivasi Fase 3.

---

## 13. DEFINITION OF DONE (v2)

PR dianggap "done" bila semua checklist terpenuhi:

- [ ] Build berhasil (`npm run build`).
- [ ] Deploy preview sukses.
- [ ] Production URL diverifikasi (curl 200 OK).
- [ ] README.md updated jika ada URL/fitur baru.
- [ ] Journal entry dibuat (DOC 02).
- [ ] Commit format sesuai conventional commits.
- [ ] Test coverage ≥ 70% untuk modul baru (Fase 2+).
- [ ] Changelog entry untuk Phase 2+.
- [ ] **JSON maps diupdate jika ada rename/tambah produk / repo** *(v2 NEW)*.
- [ ] **DOC 03 + BOUNDARIES terdampak diupdate jika ada perubahan topologi** *(v2 NEW)*.
- [ ] Canon Laws checked — tidak ada pelanggaran P1–P8 (DOC 03 §2).
- [ ] Tidak ada secret/kunci API di diff.

---

**Dokumen terkait:**
- DOC 03 — Architecture (topologi 8-repo)
- DOC 09 — Master Architect Prompt (execution canon)
- `boundaries/BOUNDARIES-*.md` (operational boundary per repo)

**Status Dokumen:** ✅ FROZEN v2.0 · 22 April 2026

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
