# Sovereign Workforce OS — Command Dashboard & Ecosystem Platform

## Project Overview
- **Name**: Sovereign Workforce OS Command Dashboard
- **Version**: v11.0 · Session 11
- **Goal**: Full ecosystem visualization platform for PT Waskita Cakrawarti Digital's 8-repo × 4-layer × 7-ring × 16-product Sovereign Workforce OS
- **Architect**: Haidar Faras Maulia

## Features (10 Sections)

### ✅ Completed (v11.0)
1. **Hero & Navigation** — Fixed nav, 8 metric cards, mobile menu, CTA buttons
2. **8-Repo Ecosystem Map** — Interactive topology, status badges, repo detail modals
3. **4-Layer Architecture** — L1-L4 stack, product binding, 8 Canon Laws (P1-P8)
4. **18-Month Roadmap** — 6 phases (Fase 0-5), milestones, revenue targets
5. **7-Ring Offering** — Monetization ladder, ring cards, detail modals
6. **16-Product Catalog** — Filterable table, repo ownership, LIVE badges
7. **7 AI Workers** — 5-layer execution architecture, task chips, flagship indicators
8. **Revenue Calculator** — 7 sliders (Ring 1-5 + 7), 3-line chart (MRR + Setup + Cumulative)
9. **Unit Economics** — 5-ring margin table with progress bars
10. **Guided Sales Conversation** — 6 buyer paths → Ring recommendation

### Live Products
- Product J (Barber+Coffee): `barber-coffee-pwt.pages.dev` ✅ LIVE
- Command Center (Hub v6): `sovereign-cmd-center.pages.dev` ✅ LIVE
- Sovereign OS Platform: `sovereign-os-platform.pages.dev` ✅ LIVE
- Lane Eco Budget: `lane-eco-budget-control.pages.dev` ✅ LIVE

## URLs
- **Sandbox**: http://localhost:3000
- **Production**: Deploy via `npm run build && npx wrangler pages deploy dist`

## API Endpoints
| Method | Path | Description |
|---|---|---|
| GET | `/` | Main dashboard HTML |
| GET | `/api/data` | All data (7 entities) |
| GET | `/api/rings` | 7 Rings |
| GET | `/api/products` | 16 Products |
| GET | `/api/repos` | 8 Repositories |
| GET | `/api/workers` | 7 AI Workers |
| GET | `/api/phases` | 6 Roadmap Phases |
| GET | `/api/layers` | 4 Product Layers |
| GET | `/api/calculate-revenue` | Revenue projection (query params) |
| GET | `/api/stats` | Aggregate statistics |

## Data Architecture
- **7 Data Entities**: Rings (7), Products (16), Repos (8), Workers (7), Margins (5), Phases (6), Layers (4)
- **Storage**: Inline JSON (server-rendered, no database needed)
- **Source**: Canon docs DOC 02, 03, 05, 06, 12, 24, 27, 28, 29

## Tech Stack
- **Backend**: Hono (Cloudflare Workers)
- **Frontend**: Tailwind CSS (CDN), Chart.js 4.x, Font Awesome 6.x, Inter font
- **Build**: Vite + @hono/vite-build
- **Deploy**: Cloudflare Pages (Wrangler)
- **Dev Server**: PM2 + Wrangler Pages Dev

## Quick Start
```bash
cd /home/user/webapp
npm run build
pm2 start ecosystem.config.cjs
curl http://localhost:3000
```

## Documentation
- **DOC-31**: `docs/ai-employee/DOC-31-COMMAND-DASHBOARD-ECOSYSTEM-PLATFORM.md`
- **INDEX**: `docs/ai-employee/INDEX.md` (v11.0)
- **CHANGELOG**: `docs/ai-employee/CHANGELOG.md` (v11.0)
- **Total docs**: 67 files, ~19,500+ lines

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ Active (sandbox)
- **Source**: `src/index.tsx` (~93 KB, ~2,100+ LOC)
- **Bundle**: `dist/_worker.js` (~112 KB)
- **Last Updated**: 27 April 2026 · Session 11
