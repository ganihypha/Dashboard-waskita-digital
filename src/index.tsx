import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()
app.use('/api/*', cors())

// ============================================================
// DATA MODEL v12.0 — Complete Sovereign Workforce OS
// Source: DOC 02, 03, 05, 06, 12, 14, 24, 27, 28, 29, 30, 31
// ============================================================

const RINGS = [
  { id:1, name:'Vertical Outcome', layer:'L4', emoji:'\u{1F3EA}', tagline:'Fast Cash \u00B7 Proof of Value', desc:'Dashboard bisnis vertikal siap pakai untuk UMKM. BEP calculator, RAB, cashflow projection. Produk entry-level yang langsung menghasilkan revenue.', buyer:'UMKM, Calon Owner', tier:'T1 Entry', setup:{min:3,max:7.5,unit:'jt'}, monthly:{min:300,max:750,unit:'rb'}, delivery:'3-7 hari + 1 sesi onboarding', products:['J','N','O'], color:'#10b981', icon:'fa-store', upsell:'Ring 2 \u2192 Ring 3', phase:0, status:'live', kpiTarget:'close rate \u226520%, churn \u226410%', contractMin:'3 bulan' },
  { id:2, name:'White-Label Replication', layer:'L4', emoji:'\u{1F3ED}', tagline:'Agency Scale \u00B7 Distribution', desc:'Forge dashboard + rebrand + domain klien. Playbook sektor siap pakai untuk agency. Generalisasi pola vertical ke multi-sektor.', buyer:'Agency, Konsultan', tier:'T2 White-Label', setup:{min:10,max:25,unit:'jt'}, monthly:{min:1,max:3,unit:'jt'}, delivery:'2 minggu + handover + training', products:['K','L','M'], color:'#6366f1', icon:'fa-industry', upsell:'Ring 3 \u2192 Ring 7', phase:2, status:'planned', kpiTarget:'\u22655 WL aktif per agency/6bln', contractMin:'6 bulan' },
  { id:3, name:'Operational Control', layer:'L2', emoji:'\u2699\uFE0F', tagline:'Recurring SaaS \u00B7 AI Operations', desc:'Lane isolation per brand, budget cap, prompt guardrails, audit log. AI workforce control system untuk operator multi-brand.', buyer:'Operator Multi-Brand', tier:'T3 Control', setup:{min:15,max:40,unit:'jt'}, monthly:{min:2,max:6,unit:'jt'}, delivery:'2-4 minggu discovery + setup', products:['D','E','F'], color:'#f59e0b', icon:'fa-cogs', upsell:'Ring 4 \u2192 Ring 5', phase:1, status:'live', kpiTarget:'cost savings AI \u226530% in 2bln', contractMin:'12 bulan' },
  { id:4, name:'Private Command', layer:'L3', emoji:'\u{1F3F0}', tagline:'Founder Lock-in \u00B7 High-Ticket', desc:'Hub eksekutif privat: scorecard, AI briefs, revenue intelligence, sprint 7-Ring. Command center untuk founder & venture builder.', buyer:'Founder, Venture Builder', tier:'T4 Founder', setup:{min:35,max:90,unit:'jt'}, monthly:{min:5,max:15,unit:'jt'}, delivery:'4-6 minggu discovery + deploy', products:['G','H','I'], color:'#ef4444', icon:'fa-chess-king', upsell:'Ring 5 \u2192 Ring 7', phase:2, status:'internal', kpiTarget:'founder aktif \u22655x/week', contractMin:'12 bulan' },
  { id:5, name:'Enterprise Governance', layer:'L1', emoji:'\u{1F3DB}\uFE0F', tagline:'Platform Moat \u00B7 Audit-Ready', desc:'Multi-tenant governance platform. JWT isolation, immutable audit, SOC2 docs. Platform level enterprise untuk holding & regulated.', buyer:'Holding, Regulated', tier:'T5 Enterprise', setup:{min:50,max:200,unit:'jt'}, monthly:{min:5,max:15,unit:'jt'}, delivery:'6-12 minggu procurement + deploy', products:['A','B','C'], color:'#8b5cf6', icon:'fa-landmark', upsell:'Ring 7 add-on', phase:3, status:'live', kpiTarget:'NRR \u2265110%, 0 audit finding', contractMin:'24 bulan' },
  { id:6, name:'Marketplace / Template', layer:'Hub', emoji:'\u{1F6D2}', tagline:'Passive Tail \u00B7 Self-Serve', desc:'Template library: dashboard, playbook, connector. 1-click install. Revenue passif dari katalog template & connector.', buyer:'Semua (passive)', tier:'T1-T2', setup:{min:0,max:3,unit:'jt'}, monthly:{min:0,max:500,unit:'rb'}, delivery:'Instant (self-serve)', products:['P'], color:'#06b6d4', icon:'fa-shopping-cart', upsell:'Ring 1 / Ring 2', phase:5, status:'planned', kpiTarget:'\u226550 transaksi/mo', contractMin:'-' },
  { id:7, name:'Advisory & Retainer', layer:'Hub', emoji:'\u{1F393}', tagline:'Human Premium \u00B7 Strategic', desc:'Retainer founder-level: 2-4 sesi/bulan, ADR custom, strategic guidance. Revenue tertinggi per jam kerja.', buyer:'Semua tier', tier:'Add-on', setup:{min:5,max:20,unit:'jt/mo'}, monthly:{min:0,max:0,unit:''}, delivery:'Sesi sync 60-90 menit + async', products:['F-advisory','M-advisory'], color:'#ec4899', icon:'fa-graduation-cap', upsell:'Strategic advisor', phase:1, status:'active', kpiTarget:'retention \u226580% after 6mo', contractMin:'3 bulan' }
]

const PRODUCTS = [
  { code:'A', name:'Sovereign Governance Core', ring:5, layer:'L1', desc:'Core tenant platform + policy engine + audit trail.', repo:'Sovereign-os-platform', tier:'T5', priority:'Enterprise' },
  { code:'B', name:'AI Governance Operating Layer', ring:5, layer:'L1', desc:'Runtime guardrail untuk seluruh agent AI di tenant.', repo:'Sovereign-os-platform', tier:'T5', priority:'Enterprise' },
  { code:'C', name:'Multi-Tenant Control Platform', ring:5, layer:'L1', desc:'Multi-tenant provisioning + SLA + kontrak management.', repo:'Sovereign-os-platform', tier:'T5', priority:'Enterprise' },
  { code:'D', name:'Lane Control Pack', ring:3, layer:'L2', desc:'Lane isolation per brand + budget cap harian/bulanan + audit log.', repo:'Lane-eco-budget-control-system', tier:'T3', priority:'Flagship Operational', flagship:true },
  { code:'E', name:'Prompt Budget Governance Pack', ring:3, layer:'L2', desc:'Prompt register + budget per prompt + violation alert system.', repo:'Lane-eco-budget-control-system', tier:'T3', priority:'Operational' },
  { code:'F', name:'Master Architect Context Pack', ring:3, layer:'L2', desc:'Context library + ADR + advisory sesi. Dual-mode: ops + advisory.', repo:'Lane-eco-budget-control-system', tier:'T3/Add-on', priority:'Operational/Advisory' },
  { code:'G', name:'Founder Command Center', ring:4, layer:'L3', desc:'Hub eksekutif founder: scorecard, briefs, sprint 7-Ring.', repo:'webapp', tier:'T4', priority:'Flagship Founder', flagship:true },
  { code:'H', name:'Private Sovereign Tower', ring:4, layer:'L3', desc:'Private single-tenant tower + custom domain.', repo:'Sovereign-ecosystem', tier:'T4', priority:'Founder' },
  { code:'I', name:'Revenue Intelligence Chamber', ring:4, layer:'L3', desc:'Revenue dashboard + pipeline + LTV/CAC per Ring.', repo:'Sovereign-ecosystem', tier:'T4', priority:'Founder' },
  { code:'J', name:'Barber + Coffee Business Planner', ring:1, layer:'L4', desc:'BEP + RAB + planner modal untuk barbershop + cafe.', repo:'pre-barber-and-coffee', tier:'T1', priority:'Entry / PoC', flagship:true, live:true, url:'barber-coffee-pwt.pages.dev' },
  { code:'K', name:'Vertical Dashboard White-Label Pack', ring:2, layer:'L4', desc:'Forge dashboard + rebrand + domain klien.', repo:'sovereign-vertical-wl-builder', tier:'T2', priority:'Agency' },
  { code:'L', name:'Sector Playbook Pack', ring:2, layer:'L4', desc:'Playbook sektor siap pakai (\u226510 sektor).', repo:'sovereign-vertical-wl-builder', tier:'T2', priority:'Multi-brand/Marketplace' },
  { code:'M', name:'Custom Verticalization Sprint', ring:2, layer:'L4', desc:'Sprint 2-minggu custom vertical + handover.', repo:'sovereign-vertical-wl-builder', tier:'T2/Add-on', priority:'Holding/Advisory' },
  { code:'N', name:'FashionKas Commerce Engine', ring:1, layer:'L4', desc:'Dashboard fesyen: modal + stok + margin calculator.', repo:'pre-barber-and-coffee (fork)', tier:'T1', priority:'Vertical' },
  { code:'O', name:'ResellerKas Distribution Layer', ring:1, layer:'L4', desc:'Dashboard reseller: komisi + order + retensi.', repo:'pre-barber-and-coffee (fork)', tier:'T1', priority:'Vertical' },
  { code:'P', name:'Connector / Template Marketplace', ring:6, layer:'Hub', desc:'Katalog template + 1-click install + revenue share.', repo:'sovereign-marketplace', tier:'T1-T2', priority:'Passive' }
]

const REPOS = [
  { id:1, name:'webapp', fullName:'Sovereign Command Center', layer:'Hub \u2192 L3', rings:[4,6,7], status:'live', version:'v6', domain:'sovereign-cmd-center.pages.dev', products:['G','P'], github:'github.com/ganihypha/webapp', desc:'Hub referensi tunggal + Founder Command Center + katalog + orchestrator.', color:'#ef4444', phase:0, d1:'webapp-production (Fase 2+)', kv:'-', r2:'-', techStack:'Hono + Vite + CF Pages' },
  { id:2, name:'Sovereign-os-platform', fullName:'Enterprise Governance Platform', layer:'L1', rings:[5], status:'live', version:'v2.2-P22', domain:'sovereign-os-platform.pages.dev', products:['A','B','C'], github:'github.com/ganihypha/Sovereign-os-platform', desc:'Multi-tenant governance, policy engine, audit trail, SOC2 ready.', color:'#8b5cf6', phase:0, d1:'sop-production', kv:'policy cache', r2:'audit-backup', techStack:'Hono + D1 + KV + R2' },
  { id:3, name:'Lane-eco-budget-control-system', fullName:'Operational Control System', layer:'L2', rings:[3], status:'live', version:'v1.6-H24', domain:'lane-eco-budget-control.pages.dev', products:['D','E','F'], github:'github.com/ganihypha/Lane-eco-budget-control-system', desc:'Lane isolation, budget cap, prompt guardrails, audit log.', color:'#f59e0b', phase:0, d1:'lane-production', kv:'budget counter', r2:'lane-snapshot', techStack:'Hono + D1 + KV + R2' },
  { id:4, name:'Sovereign-ecosystem', fullName:'Private Sovereign Tower', layer:'L3', rings:[4], status:'internal', version:'v0.0.1', domain:'sovereign-orchestrator.pages.dev', products:['H','I'], github:'github.com/ganihypha/Sovereign-ecosystem', desc:'Private tower + Revenue Intelligence Chamber.', color:'#ef4444', phase:0, d1:'tower-production', kv:'-', r2:'export', techStack:'Hono + D1 + R2' },
  { id:5, name:'pre-barber-and-coffee', fullName:'Barber + Coffee Planner', layer:'L4', rings:[1,2], status:'live', version:'v1.0.0', domain:'barber-coffee-pwt.pages.dev', products:['J','N','O'], github:'github.com/ganihypha/pre-barber-and-coffee', desc:'Dashboard BEP + RAB + cashflow. Produk LIVE pertama.', color:'#10b981', phase:0, d1:'bc-production (Fase 2+)', kv:'-', r2:'-', techStack:'Hono + Vite + CF Pages' },
  { id:6, name:'sovereign-vertical-wl-builder', fullName:'White-Label Builder', layer:'L4', rings:[2,6], status:'planned', version:'Fase 2', domain:'TBD', products:['K','L','M'], github:'TBD', desc:'Generalisasi pola vertical \u2192 forge white-label per sektor.', color:'#6366f1', phase:2, d1:'wl-production', kv:'-', r2:'template-bundle', techStack:'Hono + D1 + R2' },
  { id:7, name:'sovereign-marketplace', fullName:'Template Marketplace', layer:'Hub', rings:[6], status:'planned', version:'Fase 5', domain:'TBD', products:['P'], github:'TBD', desc:'Marketplace publik template + connector. Self-serve.', color:'#06b6d4', phase:5, d1:'marketplace-production', kv:'catalog cache', r2:'template-download', techStack:'Hono + D1 + KV + R2' },
  { id:8, name:'sovereign-advisory-crm', fullName:'Advisory CRM', layer:'Hub', rings:[7], status:'planned', version:'Fase 3', domain:'TBD', products:['F-adv','M-adv'], github:'TBD', desc:'CRM retainer advisory privat. Founder-level sesi management.', color:'#ec4899', phase:3, d1:'advisory-production', kv:'-', r2:'-', techStack:'Hono + D1' }
]

const WORKERS = [
  { id:'W1', name:'AI Growth Operator', emoji:'\u{1F4C8}', desc:'Blog draft, SEO scoring, email campaign, landing page copy.', ring:3, budget:'$5/day', tasks:['Content generation','SEO optimization','Email campaigns','Landing page copy'], status:'designed' },
  { id:'W2', name:'AI SDR Operator', emoji:'\u{1F4DE}', desc:'Prospect research, outreach draft, ICP matching, pipeline.', ring:3, budget:'$3/day', tasks:['Lead research','Outreach drafts','ICP matching','Pipeline management'], status:'designed' },
  { id:'W3', name:'AI Support & Docs', emoji:'\u{1F4AC}', desc:'Tier-based auto-reply, KB search, ticket routing.', ring:3, budget:'$2/day', tasks:['Auto-reply Tier 1-3','Knowledge base','Ticket routing','FAQ generation'], status:'designed' },
  { id:'W4', name:'AI Finance Ops', emoji:'\u{1F4B0}', desc:'Invoice draft, anomaly detection, cashflow alerts. DRAFT only.', ring:3, budget:'$3/day', tasks:['Invoice drafting','Anomaly detection','Cashflow alerts','Budget reports'], status:'designed' },
  { id:'W5', name:'AI Research & Intel', emoji:'\u{1F50D}', desc:'Daily digest, competitor tracking, market intelligence.', ring:4, budget:'$5/day', tasks:['Market intelligence','Competitor tracking','Daily digest','Trend analysis'], status:'designed' },
  { id:'W6', name:'AI QA Research', emoji:'\u{1F9EA}', desc:'Release notes draft, Sentry monitoring, postmortem templates.', ring:4, budget:'$2/day', tasks:['Release notes','Bug monitoring','Postmortem drafts','Quality metrics'], status:'designed' },
  { id:'W7', name:'Founder Copilot', emoji:'\u{1F9E0}', desc:'Morning brief, anomaly alerts, strategic proposals. Propose-only.', ring:4, budget:'$10/day', tasks:['Morning briefing','Anomaly alerts','Strategic proposals','Decision support'], flagship:true, status:'designed' }
]

const MARGINS = [
  { ring:1, label:'Ring 1 (Vertical)', revenue:0.5, cost:0.05, margin:90.0, bep:1.5, setup:5, color:'#10b981' },
  { ring:2, label:'Ring 2 (White-Label)', revenue:2, cost:0.15, margin:92.5, bep:2.5, setup:15, color:'#6366f1' },
  { ring:3, label:'Ring 3 (Operational)', revenue:8.5, cost:0.69, margin:91.9, bep:3.2, setup:25, color:'#f59e0b' },
  { ring:4, label:'Ring 4 (Command)', revenue:12, cost:0.751, margin:93.7, bep:4.4, setup:50, color:'#ef4444' },
  { ring:5, label:'Ring 5 (Enterprise)', revenue:40, cost:0.908, margin:97.7, bep:3.8, setup:150, color:'#8b5cf6' },
  { ring:7, label:'Ring 7 (Advisory)', revenue:10, cost:0.5, margin:95.0, bep:0, setup:0, color:'#ec4899' }
]

const PHASES = [
  { id:0, name:'Foundation Freeze', period:'Apr 2026', status:'done', color:'#10b981', icon:'fa-check-circle', milestones:['v6.0 Command Center LIVE','Barber+Coffee LIVE','Sovereign OS Platform LIVE','Lane Eco Budget LIVE','16 produk formalisasi','Price Architecture 5-Tier frozen','Master Secret Blueprint v1.0','7-Ring Offering finalisasi','Rebranding \u2192 Sovereign Workforce OS'], rings:[1,3,5], deliverables:'4 produk LIVE, 14 DOC canon, 5 BOUNDARIES', kpi:'P5 LIVE-VERIFIED / HUB-24 MATURE' },
  { id:1, name:'Pre-Revenue Readiness', period:'Mei\u2013Jun 2026', status:'current', color:'#f59e0b', icon:'fa-rocket', milestones:['Landing page waskita.id','Pilot Pack Generator auto-PDF','Sales One-Liner Deck','Ring 7 Advisory retainer pertama','ADR-016 signing','Ring 1 L4 sales (3-5 klien)','FashionKas fork start'], rings:[1,7], deliverables:'MVR Rp 5-15 jt setup, Ring 7 retainer Rp 5 jt/mo', kpi:'3 pilot calls, 2 LOI, 0 rev target' },
  { id:2, name:'First Recurring Revenue', period:'Jul\u2013Sep 2026', status:'upcoming', color:'#6366f1', icon:'fa-chart-line', milestones:['Ring 3 demo ke 3 operator','Ring 3 first close (Rp 25 jt setup)','WL Builder scaffold','FashionKas + ResellerKas LIVE','Ring 2 first agency deal'], rings:[2,3], deliverables:'MRR \u2265Rp 5 jt, TCV \u2265Rp 50 jt, 3 client aktif', kpi:'MRR Rp 15 jt target' },
  { id:3, name:'Scale & Diversify', period:'Okt 2026\u2013Jan 2027', status:'upcoming', color:'#ef4444', icon:'fa-expand-arrows-alt', milestones:['5 White-Label clients Ring 2','3 Lane Control clients Ring 3','1 Founder System T4 closed','Sector Playbook Pack v1','Advisory Retainer 2-3 aktif','Advisory CRM scaffold'], rings:[2,3,4,7], deliverables:'MRR \u2265Rp 25 jt, 8 client aktif, ARR \u2265Rp 300 jt', kpi:'BREAK-EVEN achieved (Bulan 9)' },
  { id:4, name:'Enterprise Breakthrough', period:'Feb\u2013Jun 2027', status:'future', color:'#8b5cf6', icon:'fa-shield-alt', milestones:['Enterprise discovery 3 prospect','SOC2-ready docs + audit trail','Tower Private v1 deployment','1 Enterprise logo T5 signed','Advisory board formed (3 orang)','Ring 7 advisory \u2192 5 aktif'], rings:[4,5,7], deliverables:'MRR \u2265Rp 60 jt, ARR \u2265Rp 720 jt, NRR \u2265110%', kpi:'1 Enterprise logo Ring 5' },
  { id:5, name:'Ecosystem Marketplace', period:'Jul\u2013Okt 2027', status:'future', color:'#06b6d4', icon:'fa-globe', milestones:['Marketplace publik launch','10 Partner/Reseller aktif','Enterprise logo ke-2','Series A readiness deck','Ring 7 advisory \u2192 8-10 aktif','50+ customer total lintas tier'], rings:[5,6,7], deliverables:'MRR \u2265Rp 200 jt, ARR \u2265Rp 2.4M (NORTH STAR)', kpi:'ARR Rp 2.4M, 50+ customers' }
]

const LAYERS = [
  { id:'L1', name:'Enterprise Governance', color:'#8b5cf6', icon:'fa-landmark', desc:'Tata kelola institusional, policy layer, tenant platform', entity:'Enterprise / Holding / Regulated', repos:['Sovereign-os-platform'], products:['A','B','C'], priceRange:'Rp 50-200 jt', clients:'1-3 client', dataStore:'D1 (tenants, governance_events) + R2 (audit backup)' },
  { id:'L2', name:'Operational Control', color:'#f59e0b', icon:'fa-cogs', desc:'Budget guardrails, lane isolation, prompt discipline', entity:'Operator Multi-Brand / AI-Heavy Team', repos:['Lane-eco-budget-control-system'], products:['D','E','F'], priceRange:'Rp 15-40 jt', clients:'3-10 client', dataStore:'D1 (budgets, lanes) + KV (counters) + R2 (snapshots)' },
  { id:'L3', name:'Private Command Center', color:'#ef4444', icon:'fa-chess-king', desc:'Ruang komando eksekutif privat founder', entity:'Founder / Venture Builder', repos:['webapp (G)','Sovereign-ecosystem (H, I)'], products:['G','H','I'], priceRange:'Rp 35-90 jt', clients:'2-5 client', dataStore:'D1 (founder_briefs) + localStorage + R2 (export)' },
  { id:'L4', name:'Vertical Business', color:'#10b981', icon:'fa-store', desc:'Dashboard siap pakai per sektor, PoC fast-cash', entity:'UMKM / Agency / Calon Owner', repos:['pre-barber-and-coffee','sovereign-vertical-wl-builder'], products:['J','K','L','M','N','O'], priceRange:'Rp 3-25 jt', clients:'30-50 client', dataStore:'D1 (vertical_dashboards) + localStorage + R2 (PDF)' }
]

const INFRA_CHECKLIST = [
  { category:'Deployment', items:[
    { name:'Cloudflare Pages deploy pipeline', status:'done', detail:'wrangler pages deploy dist --project-name <name>' },
    { name:'Git \u2192 GitHub \u2192 auto-deploy (main branch)', status:'ready', detail:'Push to main triggers CF Pages auto-build' },
    { name:'.dev.vars untuk local secrets', status:'done', detail:'Tidak pernah commit ke git' },
    { name:'wrangler secret put untuk prod', status:'ready', detail:'Per-repo secrets management' },
    { name:'Environment matrix (local/preview/staging/prod)', status:'done', detail:'DOC 03 \u00A78.2' }
  ]},
  { category:'Database & Storage', items:[
    { name:'D1 SQLite per repo (tenant-scoped)', status:'done', detail:'Setiap repo punya D1 sendiri' },
    { name:'KV untuk real-time counters (L2)', status:'done', detail:'Budget counter + policy cache' },
    { name:'R2 untuk audit backup & exports', status:'done', detail:'Append-only, WORM ledger' },
    { name:'Migration files per repo', status:'ready', detail:'migrations/*.sql' },
    { name:'Seed data untuk development', status:'ready', detail:'seed.sql per repo' }
  ]},
  { category:'Security & Compliance', items:[
    { name:'Tenant isolation (JWT + tenant_id)', status:'done', detail:'L1/L2 wajib tenant-scoped' },
    { name:'Immutable audit trail (append-only)', status:'done', detail:'Canon P6 non-negotiable' },
    { name:'Secret management (no hardcode)', status:'done', detail:'Canon \u00A79.3' },
    { name:'SOC2 documentation (Fase 4)', status:'planned', detail:'Ring 5 requirement' },
    { name:'CORS + rate limiting', status:'ready', detail:'Hono middleware' }
  ]},
  { category:'Monitoring & Reliability', items:[
    { name:'Cloudflare Analytics (built-in)', status:'done', detail:'Auto-enabled per Pages project' },
    { name:'Uptime monitoring (99.5% target)', status:'ready', detail:'CF Status + external ping' },
    { name:'Error tracking (Sentry Fase 2+)', status:'planned', detail:'DOC-20 Observability Guide' },
    { name:'Disaster Recovery runbook', status:'done', detail:'DOC-21 DR Runbook' },
    { name:'Daily D1 dump to R2', status:'planned', detail:'Cron trigger (Fase 2+)' }
  ]}
]

const CANON_LAWS = [
  { id:'P1', law:'Layer Isolation', desc:'Satu repo = satu layer dominan. Tidak ada repo lintas L1\u2194L4.', severity:'critical' },
  { id:'P2', law:'Ring Boundary', desc:'Satu repo melayani maksimal 2 Ring berdekatan.', severity:'critical' },
  { id:'P3', law:'Hub Tunggal', desc:'webapp adalah satu-satunya Hub. Repo lain tidak boleh jadi hub alternatif.', severity:'critical' },
  { id:'P4', law:'Human Confirmation Gate', desc:'Keputusan final milik Layer 1 (Human). AI hanya eksekusi Layer 2.', severity:'critical' },
  { id:'P5', law:'Tenant Isolation', desc:'Semua repo L1/L2 WAJIB tenant-scoped; tidak ada query global tanpa tenant_id.', severity:'critical' },
  { id:'P6', law:'Audit Trail Immutable', desc:'Setiap governance event wajib append-only ke D1 + backup R2.', severity:'critical' },
  { id:'P7', law:'Sell Per Layer', desc:'Tidak boleh bundling lintas layer di satu SKU. Bundle = add-on terdokumentasi.', severity:'high' },
  { id:'P8', law:'Repo = Produk', desc:'Fitur besar \u2192 jadi repo baru. Fitur kecil \u2192 folder/module.', severity:'high' }
]

// ============================================================
// API ROUTES
// ============================================================
app.get('/api/data', (c) => c.json({ rings:RINGS, products:PRODUCTS, repos:REPOS, workers:WORKERS, margins:MARGINS, phases:PHASES, layers:LAYERS, infraChecklist:INFRA_CHECKLIST, canonLaws:CANON_LAWS }))
app.get('/api/rings', (c) => c.json(RINGS))
app.get('/api/products', (c) => c.json(PRODUCTS))
app.get('/api/repos', (c) => c.json(REPOS))
app.get('/api/workers', (c) => c.json(WORKERS))
app.get('/api/phases', (c) => c.json(PHASES))
app.get('/api/layers', (c) => c.json(LAYERS))
app.get('/api/infra', (c) => c.json(INFRA_CHECKLIST))
app.get('/api/canon', (c) => c.json(CANON_LAWS))

app.get('/api/calculate-revenue', (c) => {
  const months = parseInt(c.req.query('months') || '12')
  const r1 = parseInt(c.req.query('ring1') || '3')
  const r2 = parseInt(c.req.query('ring2') || '0')
  const r3 = parseInt(c.req.query('ring3') || '1')
  const r4 = parseInt(c.req.query('ring4') || '1')
  const r5 = parseInt(c.req.query('ring5') || '0')
  const r7 = parseInt(c.req.query('ring7') || '1')
  let cumulative = 0
  const monthly: { month:number; mrr:number; setup:number; cumulative:number }[] = []
  for (let m = 1; m <= months; m++) {
    let mrr = 0, setup = 0
    mrr += r1 * 0.5; if (m === 1) setup += r1 * 5
    if (m >= 3) mrr += r2 * 2; if (m === 3) setup += r2 * 15
    if (m >= 2) mrr += r7 * 10; if (m === 2) setup += r7 * 5
    if (m >= 4) mrr += r3 * 8.5; if (m === 4) setup += r3 * 25
    if (m >= 6) mrr += r4 * 12; if (m === 6) setup += r4 * 50
    if (m >= 8) mrr += r5 * 40; if (m === 8) setup += r5 * 150
    cumulative += mrr + setup
    monthly.push({ month:m, mrr, setup, cumulative })
  }
  return c.json({ months, monthly, totalCumulative: cumulative })
})

app.get('/api/stats', (c) => {
  return c.json({ liveRepos:REPOS.filter(r => r.status === 'live').length, totalProducts:PRODUCTS.length, totalWorkers:WORKERS.length, totalDocs:40, totalSessions:12, totalLines:21000, totalRepos:REPOS.length, totalRings:RINGS.length, totalPhases:PHASES.length, totalCanonLaws:CANON_LAWS.length, infraReadiness:Math.round(INFRA_CHECKLIST.reduce((acc, cat) => acc + cat.items.filter(i => i.status === 'done').length, 0) / INFRA_CHECKLIST.reduce((acc, cat) => acc + cat.items.length, 0) * 100) })
})

app.get('/api/health', (c) => c.json({ status:'ok', version:'12.0', uptime:Date.now(), env:'production' }))

// ============================================================
// MAIN HTML — v12.0 Production-Ready Command Dashboard
// ============================================================
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Sovereign Workforce OS \u2014 Command Dashboard v12.0</title>
<meta name="description" content="8 Repo \u00D7 4 Layer \u00D7 7 Ring \u00D7 16 Produk \u00D7 7 AI Workers \u2014 Indonesia's AI Governance Infrastructure">
<meta name="theme-color" content="#060a14">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>\u{1F451}</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<script>tailwind.config={theme:{extend:{colors:{sv:{50:'#f0f4ff',100:'#dbe4ff',200:'#bac8ff',300:'#91a7ff',400:'#748ffc',500:'#5c7cfa',600:'#4c6ef5',700:'#4263eb',800:'#3b5bdb',900:'#364fc7',950:'#1e2a5e'}}}}}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
*{font-family:'Inter',system-ui,sans-serif;box-sizing:border-box}
body{background:#060a14;color:#e2e8f0;overflow-x:hidden}
::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(255,255,255,.1);border-radius:3px}
.g{background:rgba(255,255,255,.025);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.05)}
.gb{background:rgba(255,255,255,.05);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.08)}
.gh:hover{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.15);transform:translateY(-2px)}
.gt{background:linear-gradient(135deg,#748ffc,#5c7cfa,#91a7ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.gg{background:linear-gradient(135deg,#f59e0b,#fbbf24,#f97316);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.ge{background:linear-gradient(135deg,#10b981,#34d399,#6ee7b7);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hg{background:radial-gradient(ellipse 80% 50% at 50% -20%,rgba(92,124,250,.12),transparent)}
.sd{height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent)}
.ta{background:rgba(92,124,250,.2);border-color:#5c7cfa;color:#fff}
.ti{background:transparent;border-color:rgba(255,255,255,.08);color:#94a3b8}
.ti:hover{border-color:rgba(255,255,255,.2);color:#cbd5e1}
.ch{transition:all .3s ease;cursor:pointer}.ch:hover{transform:translateY(-4px)}
.si{animation:si .5s ease-out}@keyframes si{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.fi{animation:fi .6s ease-out}@keyframes fi{from{opacity:0}to{opacity:1}}
.pl{animation:pl 2s infinite}@keyframes pl{0%,100%{opacity:1}50%{opacity:.5}}
.cb{border-radius:18px 18px 18px 4px}.cr{border-radius:18px 18px 4px 18px}
input[type=range]{-webkit-appearance:none;appearance:none;height:6px;background:rgba(255,255,255,.1);border-radius:5px;outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:18px;height:18px;border-radius:50%;background:#5c7cfa;cursor:pointer;box-shadow:0 0 10px rgba(92,124,250,.5)}
.sl{color:#10b981;background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.2)}
.sn{color:#f59e0b;background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.2)}
.sp{color:#6366f1;background:rgba(99,102,241,.1);border:1px solid rgba(99,102,241,.2)}
.sr{color:#ef4444;background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.2)}
.rc{position:relative;overflow:hidden}.rc::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--c)}
.pb{transition:width 1s ease-out}
.sect{scroll-margin-top:4rem}
@media print{body{background:#fff;color:#000}.np{display:none!important}.g,.gb{background:#fff;border:1px solid #e5e7eb}}
</style>
</head>
<body class="min-h-screen">

<!-- NAV -->
<nav class="fixed top-0 left-0 right-0 z-50 g border-b border-white/5 np">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex items-center justify-between h-14">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-sv-500 to-sv-700 flex items-center justify-center shadow-lg shadow-sv-500/20"><i class="fas fa-crown text-white text-xs"></i></div>
<div class="hidden sm:block"><span class="font-bold text-white text-sm">Sovereign Workforce OS</span><span class="text-[10px] text-slate-500 ml-2">v12.0</span></div>
</div>
<div class="hidden xl:flex items-center gap-0.5" id="desktopNav">
<a href="#ecosystem" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">Ecosystem</a>
<a href="#layers" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">4 Layer</a>
<a href="#infra" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">Infra</a>
<a href="#roadmap" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">Roadmap</a>
<a href="#rings" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">7 Ring</a>
<a href="#products" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">16 Produk</a>
<a href="#workers" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">Workers</a>
<a href="#calculator" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">Kalkulator</a>
<a href="#conversation" class="px-2 py-1 text-[11px] text-slate-400 hover:text-white rounded-md hover:bg-white/5 transition">Sales</a>
</div>
<div class="flex items-center gap-2">
<button onclick="document.getElementById('mm').classList.toggle('hidden')" class="xl:hidden px-2 py-1 text-slate-400 hover:text-white"><i class="fas fa-bars"></i></button>
<button onclick="window.print()" class="px-3 py-1.5 text-xs g rounded-lg text-slate-400 hover:text-white transition np"><i class="fas fa-print mr-1"></i><span class="hidden sm:inline">Print</span></button>
</div>
</div>
<div id="mm" class="hidden xl:hidden pb-4 border-t border-white/5 mt-2 pt-3">
<div class="grid grid-cols-3 gap-1">
<a href="#ecosystem" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">Ecosystem</a>
<a href="#layers" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">4 Layer</a>
<a href="#infra" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">Infra</a>
<a href="#roadmap" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">Roadmap</a>
<a href="#rings" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">7 Ring</a>
<a href="#products" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">16 Produk</a>
<a href="#workers" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">Workers</a>
<a href="#calculator" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">Kalkulator</a>
<a href="#conversation" onclick="document.getElementById('mm').classList.add('hidden')" class="px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5">Sales</a>
</div>
</div>
</div>
</nav>

<!-- HERO -->
<header class="relative pt-20 pb-16 hg overflow-hidden">
<div class="absolute inset-0 overflow-hidden pointer-events-none"><div class="absolute top-20 left-10 w-72 h-72 bg-sv-500/5 rounded-full blur-3xl"></div><div class="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div></div>
<div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gb mb-6 text-xs"><span class="w-2 h-2 rounded-full bg-emerald-400 pl"></span><span class="text-slate-300">v12.0 \u00B7 Production-Ready \u00B7 Command Dashboard & Ecosystem Platform</span></div>
<h1 class="text-4xl sm:text-5xl md:text-6xl font-black mb-4 leading-tight"><span class="gt">Sovereign Workforce OS</span></h1>
<p class="text-base sm:text-lg text-slate-400 mb-2 max-w-3xl mx-auto">8 Repo \u00D7 4 Layer \u00D7 7 Ring \u00D7 16 Produk \u00D7 5 Tier \u00D7 7 AI Workers</p>
<p class="text-sm text-slate-500 mb-8 max-w-2xl mx-auto">Infrastruktur kendali AI paling dipercaya di Indonesia. <em>"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."</em></p>
<div class="flex flex-wrap items-center justify-center gap-3 mb-10">
<a href="#conversation" class="px-5 py-2.5 bg-gradient-to-r from-sv-600 to-sv-700 text-white font-semibold rounded-xl hover:from-sv-500 hover:to-sv-600 transition shadow-lg shadow-sv-500/25 text-sm"><i class="fas fa-comments mr-2"></i>Mulai Konsultasi</a>
<a href="#ecosystem" class="px-5 py-2.5 gb text-white font-medium rounded-xl hover:bg-white/10 transition text-sm"><i class="fas fa-project-diagram mr-2"></i>Lihat Ecosystem</a>
<a href="https://barber-coffee-pwt.pages.dev" target="_blank" rel="noopener" class="px-5 py-2.5 g text-emerald-400 font-medium rounded-xl hover:bg-emerald-500/10 transition text-sm"><i class="fas fa-external-link-alt mr-2"></i>Demo LIVE</a>
</div>
<div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 max-w-6xl mx-auto">
<div class="g rounded-xl p-3 text-center"><div class="text-xl font-black gg">8</div><div class="text-[10px] text-slate-500">Repositori</div></div>
<div class="g rounded-xl p-3 text-center"><div class="text-xl font-black gg">4</div><div class="text-[10px] text-slate-500">Layer</div></div>
<div class="g rounded-xl p-3 text-center"><div class="text-xl font-black gg">7</div><div class="text-[10px] text-slate-500">Ring</div></div>
<div class="g rounded-xl p-3 text-center"><div class="text-xl font-black gg">16</div><div class="text-[10px] text-slate-500">Produk</div></div>
<div class="g rounded-xl p-3 text-center"><div class="text-xl font-black gg">5</div><div class="text-[10px] text-slate-500">Tier</div></div>
<div class="g rounded-xl p-3 text-center"><div class="text-xl font-black gg">7</div><div class="text-[10px] text-slate-500">AI Workers</div></div>
<div class="g rounded-xl p-3 text-center"><div class="text-xl font-black ge">91-97%</div><div class="text-[10px] text-slate-500">Margin</div></div>
<div class="g rounded-xl p-3 text-center"><div class="text-xl font-black ge">6</div><div class="text-[10px] text-slate-500">Fase</div></div>
</div>
</div>
</header>

<div class="sd"></div>

<!-- ECOSYSTEM -->
<section id="ecosystem" class="sect py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">8-Repo Ecosystem Map</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">Polyrepo architecture: setiap repo = satu layer dominan, deploy Cloudflare Pages independen.</p></div>
<div class="g rounded-2xl p-6 mb-8">
<h3 class="text-xs font-semibold text-slate-300 mb-5 flex items-center gap-2"><i class="fas fa-project-diagram text-sv-400"></i>Topology: Hub + 4 Layer (klik untuk detail)</h3>
<div class="overflow-x-auto"><div class="min-w-[700px]">
<div class="flex justify-center mb-6">
<div class="rc g rounded-xl p-4 w-80 text-center ch" style="--c:#ef4444" onclick="showRepo(1)">
<div class="flex items-center justify-center gap-2 mb-2"><i class="fas fa-crown text-red-400"></i><span class="text-sm font-bold text-white">webapp</span><span class="text-[9px] px-1.5 py-0.5 rounded sl font-bold">LIVE v6</span></div>
<div class="text-[10px] text-slate-400">Sovereign Command Center \u00B7 Hub \u2192 L3</div>
<div class="text-[10px] text-slate-500 mt-1">Ring 4, 6, 7 \u00B7 sovereign-cmd-center.pages.dev</div>
</div>
</div>
<div class="flex justify-center mb-2"><div class="w-px h-8 bg-gradient-to-b from-red-500/30 to-transparent"></div></div>
<div class="flex justify-center mb-6"><div class="w-3/4 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div></div>
<div class="grid grid-cols-4 gap-3 mb-6">
${REPOS.filter(r => r.id >= 2 && r.id <= 5).map(r => `
<div class="rc g rounded-xl p-3 ch" style="--c:${r.color}" onclick="showRepo(${r.id})">
<div class="flex items-center gap-2 mb-1.5"><span class="text-[9px] px-1.5 py-0.5 rounded font-bold ${r.status==='live'?'sl':r.status==='internal'?'sn':'sp'}">${r.status==='live'?'LIVE':r.status==='internal'?'INTERNAL':'PLANNED'}</span><span class="text-[10px] text-slate-500">${r.version}</span></div>
<div class="text-xs font-bold text-white mb-0.5 truncate">${r.name}</div>
<div class="text-[10px] text-slate-400">${r.layer} \u00B7 Ring ${r.rings.join(', ')}</div>
<div class="flex flex-wrap gap-1 mt-2">${r.products.map((p: string) => `<span class="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-slate-300">${p}</span>`).join('')}</div>
</div>`).join('')}
</div>
<div class="flex justify-center mb-2"><div class="w-1/2 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div></div>
<div class="grid grid-cols-3 gap-3">
${REPOS.filter(r => r.id >= 6).map(r => `
<div class="rc g rounded-xl p-3 ch border-dashed" style="--c:${r.color}" onclick="showRepo(${r.id})">
<div class="flex items-center gap-2 mb-1.5"><span class="text-[9px] px-1.5 py-0.5 rounded sp font-bold">PLANNED</span><span class="text-[10px] text-slate-500">${r.version}</span></div>
<div class="text-xs font-bold text-white mb-0.5">${r.name}</div>
<div class="text-[10px] text-slate-400">${r.layer} \u00B7 Ring ${r.rings.join(', ')}</div>
</div>`).join('')}
</div>
</div></div>
</div>
<div class="grid grid-cols-2 md:grid-cols-4 gap-3">
<div class="g rounded-xl p-4 text-center"><div class="text-2xl font-black text-emerald-400">${REPOS.filter(r=>r.status==='live').length}</div><div class="text-xs text-slate-400">Repo LIVE</div></div>
<div class="g rounded-xl p-4 text-center"><div class="text-2xl font-black text-amber-400">${REPOS.filter(r=>r.status==='internal').length}</div><div class="text-xs text-slate-400">Internal</div></div>
<div class="g rounded-xl p-4 text-center"><div class="text-2xl font-black text-indigo-400">${REPOS.filter(r=>r.status==='planned').length}</div><div class="text-xs text-slate-400">Planned</div></div>
<div class="g rounded-xl p-4 text-center"><div class="text-2xl font-black text-white">${REPOS.length}</div><div class="text-xs text-slate-400">Total</div></div>
</div>
</div>
</section>
<div class="sd"></div>

<!-- 4-LAYER ARCHITECTURE -->
<section id="layers" class="sect py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">4-Layer Product Architecture</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">Stack vertikal dari Enterprise Governance (L1) sampai Vertical Business (L4). Setiap layer = produk mandiri.</p></div>
<div class="space-y-4">
${LAYERS.map(l => `
<div class="g rounded-2xl p-5 relative overflow-hidden">
<div class="absolute left-0 top-0 bottom-0 w-1" style="background:${l.color}"></div>
<div class="flex flex-col lg:flex-row lg:items-center gap-4">
<div class="flex items-center gap-4 lg:w-56 shrink-0">
<div class="w-12 h-12 rounded-xl flex items-center justify-center text-lg" style="background:${l.color}15;color:${l.color}"><i class="fas ${l.icon}"></i></div>
<div><div class="flex items-center gap-2"><span class="text-xs font-bold px-2 py-0.5 rounded" style="background:${l.color}15;color:${l.color}">${l.id}</span><span class="text-sm font-bold text-white">${l.name}</span></div><div class="text-[10px] text-slate-500 mt-0.5">${l.entity}</div></div>
</div>
<div class="flex-1 text-xs text-slate-400">${l.desc}</div>
<div class="flex flex-wrap gap-1.5 lg:w-44 shrink-0">${l.products.map((p: string) => {const prod=PRODUCTS.find(pr=>pr.code===p);return `<span class="text-[10px] px-2 py-0.5 rounded" style="background:${l.color}10;color:${l.color}">${p}${prod?.flagship?' \u2B50':''}</span>`}).join('')}</div>
<div class="text-right lg:w-32 shrink-0"><div class="text-sm font-bold text-white">${l.priceRange}</div><div class="text-[10px] text-slate-500">${l.clients}</div></div>
</div>
<div class="mt-3 pt-3 border-t border-white/5 flex flex-wrap gap-2 items-center">
${l.repos.map((repo: string) => `<span class="text-[10px] px-2 py-1 rounded g text-slate-300"><i class="fas fa-code-branch mr-1" style="color:${l.color}"></i>${repo}</span>`).join('')}
<span class="text-[10px] text-slate-500 ml-auto">${l.dataStore}</span>
</div>
</div>`).join('')}
</div>
<div class="g rounded-2xl p-5 mt-6">
<h3 class="text-xs font-semibold text-slate-300 mb-3"><i class="fas fa-gavel mr-2 text-amber-400"></i>8 Canon Laws (Non-Negotiable)</h3>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
${CANON_LAWS.map(c => `<div class="flex items-start gap-2 text-xs text-slate-400"><span class="${c.severity==='critical'?'text-red-400':'text-amber-400'} mt-0.5 font-bold">${c.id}</span><div><span class="text-white font-medium">${c.law}</span> \u2014 ${c.desc}</div></div>`).join('')}
</div>
</div>
</div>
</section>
<div class="sd"></div>

<!-- INFRASTRUCTURE READINESS -->
<section id="infra" class="sect py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">Infrastructure Readiness</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">Production deployment checklist. Cloudflare Pages + D1 + KV + R2. Status per kategori.</p></div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
${INFRA_CHECKLIST.map(cat => {
  const done = cat.items.filter(i => i.status === 'done').length
  const total = cat.items.length
  const pct = Math.round(done / total * 100)
  return `
<div class="g rounded-2xl p-5">
<div class="flex items-center justify-between mb-4">
<h3 class="text-sm font-bold text-white"><i class="fas ${cat.category==='Deployment'?'fa-cloud-upload-alt':cat.category==='Database & Storage'?'fa-database':cat.category==='Security & Compliance'?'fa-shield-alt':'fa-heartbeat'} mr-2" style="color:${pct>=80?'#10b981':pct>=50?'#f59e0b':'#ef4444'}"></i>${cat.category}</h3>
<span class="text-[10px] px-2 py-0.5 rounded font-bold ${pct>=80?'sl':pct>=50?'sn':'sr'}">${done}/${total} (${pct}%)</span>
</div>
<div class="w-full bg-white/5 rounded-full h-1.5 mb-4"><div class="h-1.5 rounded-full pb" style="width:${pct}%;background:${pct>=80?'#10b981':pct>=50?'#f59e0b':'#ef4444'}"></div></div>
<div class="space-y-2">
${cat.items.map(item => `
<div class="flex items-start gap-2 text-[11px]">
<i class="fas ${item.status==='done'?'fa-check-circle text-emerald-500':item.status==='ready'?'fa-circle text-amber-500':'fa-circle text-slate-600'} mt-0.5 text-[10px]"></i>
<div class="flex-1"><span class="${item.status==='done'?'text-slate-300':'text-slate-400'}">${item.name}</span><div class="text-[10px] text-slate-600 mt-0.5">${item.detail}</div></div>
</div>`).join('')}
</div>
</div>`}).join('')}
</div>
<div class="g rounded-2xl p-5 mt-6">
<h3 class="text-xs font-semibold text-slate-300 mb-3"><i class="fas fa-server mr-2 text-sv-400"></i>Deployment Topology per Repo</h3>
<div class="overflow-x-auto"><table class="w-full"><thead><tr class="border-b border-white/5">
<th class="text-left text-[10px] font-semibold text-slate-400 px-3 py-2">Repo</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-3 py-2">Domain</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-3 py-2 hidden md:table-cell">D1</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-3 py-2 hidden lg:table-cell">KV</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-3 py-2 hidden lg:table-cell">R2</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-3 py-2">Status</th>
</tr></thead><tbody>
${REPOS.map(r => `<tr class="border-b border-white/3 hover:bg-white/3">
<td class="px-3 py-2 text-[11px] font-mono text-white">${r.name}</td>
<td class="px-3 py-2 text-[11px] ${r.domain!=='TBD'?'text-sv-400':'text-slate-500'}">${r.domain}</td>
<td class="px-3 py-2 text-[10px] text-slate-400 hidden md:table-cell">${r.d1}</td>
<td class="px-3 py-2 text-[10px] text-slate-400 hidden lg:table-cell">${r.kv}</td>
<td class="px-3 py-2 text-[10px] text-slate-400 hidden lg:table-cell">${r.r2}</td>
<td class="px-3 py-2"><span class="text-[9px] px-1.5 py-0.5 rounded font-bold ${r.status==='live'?'sl':r.status==='internal'?'sn':'sp'}">${r.status.toUpperCase()}</span></td>
</tr>`).join('')}
</tbody></table></div>
</div>
</div>
</section>
<div class="sd"></div>

<!-- ROADMAP -->
<section id="roadmap" class="sect py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">18-Month Roadmap</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">6 fase dari Foundation Freeze ke Marketplace Scale. Target: ARR Rp 2.4M.</p></div>
<div class="hidden md:block g rounded-2xl p-4 mb-6">
<div class="relative h-2 bg-white/5 rounded-full mb-1"><div class="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-transparent rounded-full pb" style="width:22%"></div></div>
<div class="flex justify-between text-[9px] text-slate-500"><span>Fase 0 (Done)</span><span>Fase 1 (Current)</span><span>Fase 2</span><span>Fase 3</span><span>Fase 4</span><span>Fase 5 (North Star)</span></div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
${PHASES.map(p => `
<div class="g rounded-2xl p-5 ${p.status==='current'?'ring-2 ring-amber-500/30':''}">
<div class="flex items-center gap-3 mb-3">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:${p.color}15;color:${p.color}"><i class="fas ${p.icon}"></i></div>
<div><div class="flex items-center gap-2"><span class="text-xs font-bold" style="color:${p.color}">Fase ${p.id}</span>
${p.status==='done'?'<span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">\u2713 DONE</span>':p.status==='current'?'<span class="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold pl">CURRENT</span>':'<span class="text-[9px] px-1.5 py-0.5 rounded bg-white/10 text-slate-400">'+(p.status==='upcoming'?'UPCOMING':'FUTURE')+'</span>'}
</div><div class="text-sm font-bold text-white">${p.name}</div></div>
</div>
<div class="text-[10px] text-slate-500 mb-3">${p.period}</div>
<ul class="space-y-1 mb-3">${p.milestones.slice(0,5).map(m => `<li class="flex items-start gap-1.5 text-[11px] text-slate-400"><i class="fas ${p.status==='done'?'fa-check text-emerald-500':'fa-circle text-slate-600'} text-[7px] mt-1"></i>${m}</li>`).join('')}${p.milestones.length>5?`<li class="text-[10px] text-slate-500">+${p.milestones.length-5} more</li>`:''}</ul>
<div class="border-t border-white/5 pt-2">
<div class="flex gap-1 mb-1">${p.rings.map(r => `<span class="text-[9px] px-1.5 py-0.5 rounded" style="background:${RINGS[r-1]?.color||'#666'}15;color:${RINGS[r-1]?.color||'#666'}">R${r}</span>`).join('')}</div>
<div class="text-[10px] text-slate-500">${p.kpi}</div>
</div>
</div>`).join('')}
</div>
<div class="g rounded-2xl p-5 mt-6">
<h3 class="text-xs font-semibold text-slate-300 mb-4"><i class="fas fa-chart-line mr-2 text-emerald-400"></i>Revenue Milestones</h3>
<div class="grid grid-cols-2 md:grid-cols-4 gap-3">
<div class="rounded-xl bg-emerald-500/5 border border-emerald-500/10 p-3 text-center"><div class="text-lg font-black text-emerald-400">Rp 5 jt</div><div class="text-[10px] text-slate-400">MRR Fase 2 (Sep)</div></div>
<div class="rounded-xl bg-amber-500/5 border border-amber-500/10 p-3 text-center"><div class="text-lg font-black text-amber-400">Rp 25 jt</div><div class="text-[10px] text-slate-400">MRR Fase 3 (Jan)</div></div>
<div class="rounded-xl bg-indigo-500/5 border border-indigo-500/10 p-3 text-center"><div class="text-lg font-black text-indigo-400">Rp 60 jt</div><div class="text-[10px] text-slate-400">MRR Fase 4 (Jun)</div></div>
<div class="rounded-xl bg-purple-500/5 border border-purple-500/10 p-3 text-center"><div class="text-lg font-black text-purple-400">Rp 2.4 M</div><div class="text-[10px] text-slate-400">ARR Fase 5 (\u2B50)</div></div>
</div>
</div>
</div>
</section>
<div class="sd"></div>

<!-- 7 RINGS -->
<section id="rings" class="sect py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">7-Ring Offering Architecture</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">Tangga penawaran horizontal lintas 4 layer. Klien naik Ring sesuai kedewasaan buyer.</p></div>
<div class="g rounded-2xl p-6 mb-8 overflow-x-auto">
<h3 class="text-xs font-semibold text-slate-300 mb-4"><i class="fas fa-layer-group mr-2"></i>Monetization Ladder (klik untuk detail)</h3>
<div class="flex items-end gap-3 justify-center min-w-[650px]">
${RINGS.map((r, i) => `<div class="flex flex-col items-center cursor-pointer group" onclick="showRing(${r.id})">
<div class="text-lg mb-1 group-hover:scale-110 transition">${r.emoji}</div>
<div class="rounded-lg text-center px-4 py-2 text-[11px] font-bold text-white transition-all group-hover:scale-105" style="background:${r.color}25;border:1px solid ${r.color}50;height:${36+i*18}px;display:flex;align-items:center;justify-content:center;min-width:75px">R${r.id}</div>
<div class="text-[9px] text-slate-500 mt-1.5 text-center">${r.setup.min}-${r.setup.max} ${r.setup.unit}</div>
<div class="text-[8px] mt-0.5 font-semibold" style="color:${r.color}">${r.layer}</div>
</div>`).join('')}
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
${RINGS.map(r => `<div class="ch g rounded-2xl p-5 relative overflow-hidden group" onclick="showRing(${r.id})">
<div class="absolute top-0 left-0 right-0 h-1" style="background:${r.color}"></div>
<div class="flex items-start justify-between mb-3">
<div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style="background:${r.color}15;color:${r.color}"><i class="fas ${r.icon}"></i></div>
<div class="flex items-center gap-1.5"><span class="text-[9px] px-1.5 py-0.5 rounded font-bold ${r.status==='live'||r.status==='active'?'sl':r.status==='internal'?'sn':'sp'}">${r.status.toUpperCase()}</span><span class="text-xs font-bold px-2 py-0.5 rounded" style="background:${r.color}15;color:${r.color}">R${r.id}</span></div>
</div>
<h3 class="font-bold text-white mb-1 text-sm">${r.name}</h3>
<p class="text-[11px] text-slate-400 mb-3">${r.tagline}</p>
<div class="flex items-center gap-2 mb-3"><span class="text-[10px] px-2 py-0.5 rounded" style="background:${r.color}10;color:${r.color}">${r.layer}</span><span class="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400">${r.tier}</span></div>
<div class="border-t border-white/5 pt-3 space-y-1">
<div class="flex justify-between text-[11px]"><span class="text-slate-500">Setup</span><span class="text-white font-medium">Rp ${r.setup.min}-${r.setup.max} ${r.setup.unit}</span></div>
${r.monthly.max>0?`<div class="flex justify-between text-[11px]"><span class="text-slate-500">Monthly</span><span class="text-white font-medium">Rp ${r.monthly.min}-${r.monthly.max} ${r.monthly.unit}/mo</span></div>`:''}
<div class="flex justify-between text-[11px]"><span class="text-slate-500">Buyer</span><span class="text-slate-300">${r.buyer}</span></div>
</div>
</div>`).join('')}
</div>
</div>
</section>
<div class="sd"></div>

<!-- 16 PRODUCTS -->
<section id="products" class="sect py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">16 Produk Formal (A\u2013P)</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">Setiap produk punya kode, Ring, Layer, Tier, repo pemilik, dan pricing terdokumentasi.</p></div>
<div class="flex flex-wrap gap-2 justify-center mb-6 np">
<button onclick="fp('all')" class="pf ta px-3 py-1.5 rounded-lg text-[11px] font-medium border transition" data-f="all">Semua (16)</button>
${RINGS.map(r => `<button onclick="fp(${r.id})" class="pf ti px-3 py-1.5 rounded-lg text-[11px] font-medium border transition" data-f="${r.id}">${r.emoji} R${r.id}</button>`).join('')}
</div>
<div class="g rounded-2xl overflow-hidden"><div class="overflow-x-auto"><table class="w-full"><thead><tr class="border-b border-white/5">
<th class="text-left text-[10px] font-semibold text-slate-400 px-4 py-2.5">Kode</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-4 py-2.5">Produk</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-4 py-2.5 hidden sm:table-cell">Layer</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-4 py-2.5">Ring</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-4 py-2.5 hidden md:table-cell">Repo</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-4 py-2.5 hidden lg:table-cell">Deskripsi</th>
<th class="text-left text-[10px] font-semibold text-slate-400 px-4 py-2.5">Status</th>
</tr></thead><tbody>
${PRODUCTS.map(p => {const ring=RINGS.find(r=>r.id===p.ring)!;return `
<tr class="pr border-b border-white/3 hover:bg-white/3 transition" data-r="${p.ring}">
<td class="px-4 py-2.5"><span class="inline-flex items-center justify-center w-7 h-7 rounded-lg font-black text-xs" style="background:${ring.color}15;color:${ring.color}">${p.code}</span></td>
<td class="px-4 py-2.5"><div class="font-semibold text-white text-xs">${p.name}</div><div class="flex gap-1 mt-0.5">${(p as any).flagship?'<span class="text-[8px] px-1 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold">\u2B50</span>':''}<span class="text-[8px] px-1 py-0.5 rounded bg-white/5 text-slate-500">${p.tier}</span></div></td>
<td class="px-4 py-2.5 hidden sm:table-cell"><span class="text-[10px] px-2 py-0.5 rounded" style="background:${ring.color}10;color:${ring.color}">${p.layer}</span></td>
<td class="px-4 py-2.5"><span class="text-[10px] font-bold" style="color:${ring.color}">R${p.ring}</span></td>
<td class="px-4 py-2.5 hidden md:table-cell"><span class="text-[10px] text-slate-400 font-mono">${p.repo}</span></td>
<td class="px-4 py-2.5 hidden lg:table-cell"><span class="text-[10px] text-slate-400">${p.desc}</span></td>
<td class="px-4 py-2.5">${(p as any).live?'<a href="https://'+(p as any).url+'" target="_blank" rel="noopener" class="inline-flex items-center gap-1 text-[10px] text-emerald-400 hover:underline"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 pl"></span>LIVE</a>':'<span class="text-[10px] text-slate-500">'+(p.ring<=2?'Fase 2-3':p.ring<=4?'Fase 1-2':'Fase 3+')+'</span>'}</td>
</tr>`}).join('')}
</tbody></table></div></div>
</div>
</section>
<div class="sd"></div>

<!-- WORKERS -->
<section id="workers" class="sect py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">7 AI Workers</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">Karyawan AI 24/7. Worker = dapur, Ring = restoran. Buyer membeli Ring, bukan worker langsung.</p></div>
<div class="g rounded-2xl p-5 mb-8">
<h3 class="text-xs font-semibold text-slate-300 mb-4 text-center"><i class="fas fa-layer-group mr-2"></i>5-Layer Execution Architecture</h3>
<div class="max-w-3xl mx-auto space-y-2">
<div class="flex items-center gap-3 p-3 rounded-xl bg-purple-500/5 border border-purple-500/10"><div class="w-10 text-center"><span class="text-xs font-bold text-purple-400">L1</span></div><div class="flex-1 text-xs text-slate-300">Human Intent \u2014 Founder</div><span class="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300">Decision</span></div>
<div class="flex items-center gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/10"><div class="w-10 text-center"><span class="text-xs font-bold text-red-400">E</span></div><div class="flex-1 text-xs text-slate-300">Console Hub \u2014 <code class="text-sv-400">webapp</code></div><span class="text-[9px] px-1.5 py-0.5 rounded bg-red-500/10 text-red-300">Orchestrator</span></div>
<div class="flex items-center gap-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10"><div class="w-10 text-center"><span class="text-xs font-bold text-amber-400">B</span></div><div class="flex-1 text-xs text-slate-300">Work Queue \u2014 <code class="text-sv-400">Lane-eco</code></div><span class="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300">Dispatcher</span></div>
<div class="flex items-center gap-3 p-3 rounded-xl bg-sv-500/10 border border-sv-500/20"><div class="w-10 text-center"><span class="text-xs font-bold text-sv-400">W</span></div><div class="flex-1"><div class="text-xs text-white font-semibold mb-2">7 Workers \u2014 Execution</div><div class="flex flex-wrap gap-1.5">${WORKERS.map(w=>`<span class="text-[9px] px-2 py-1 rounded-md ${w.flagship?'bg-amber-500/20 text-amber-300 border border-amber-500/30':'bg-white/5 text-slate-300 border border-white/10'}">${w.emoji} ${w.id}</span>`).join('')}</div></div><span class="text-[9px] px-1.5 py-0.5 rounded bg-sv-500/10 text-sv-300">Executors</span></div>
<div class="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50"><div class="w-10 text-center"><span class="text-xs font-bold text-orange-400">D</span></div><div class="flex-1 text-xs text-slate-300">Governance Ledger \u2014 WORM audit trail</div><span class="text-[9px] px-1.5 py-0.5 rounded bg-slate-700/50 text-slate-300">Append-Only</span></div>
</div>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
${WORKERS.map(w => `<div class="g rounded-2xl p-5 ${w.flagship?'ring-2 ring-amber-500/20':''}">
<div class="flex items-start justify-between mb-3"><span class="text-2xl">${w.emoji}</span><div class="flex items-center gap-1.5"><span class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-400">${w.id}</span>${w.flagship?'<span class="text-[8px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold">\u2B50</span>':''}</div></div>
<h3 class="font-bold text-white text-sm mb-1">${w.name}</h3>
<p class="text-[11px] text-slate-400 mb-3 leading-relaxed">${w.desc}</p>
<div class="flex flex-wrap gap-1 mb-3">${w.tasks.map(t=>`<span class="text-[9px] px-1.5 py-0.5 rounded bg-white/3 text-slate-400">${t}</span>`).join('')}</div>
<div class="border-t border-white/5 pt-3 space-y-1">
<div class="flex items-center justify-between text-[11px]"><span class="text-slate-500">Budget</span><span class="font-mono text-sv-400">${w.budget}</span></div>
<div class="flex items-center justify-between text-[11px]"><span class="text-slate-500">Ring</span><span class="font-semibold" style="color:${RINGS[w.ring-1].color}">Ring ${w.ring}+</span></div>
</div>
</div>`).join('')}
</div>
<div class="g rounded-2xl p-5 mt-8">
<h3 class="text-xs font-semibold text-slate-300 mb-4"><i class="fas fa-chart-pie mr-2 text-emerald-400"></i>Unit Economics (Gross Margin per Ring)</h3>
<div class="overflow-x-auto"><table class="w-full"><thead><tr class="border-b border-white/5">
<th class="text-left text-[10px] text-slate-400 px-4 py-2">Ring</th>
<th class="text-right text-[10px] text-slate-400 px-4 py-2">Setup</th>
<th class="text-right text-[10px] text-slate-400 px-4 py-2">Rev/mo</th>
<th class="text-right text-[10px] text-slate-400 px-4 py-2">Cost/mo</th>
<th class="text-right text-[10px] text-slate-400 px-4 py-2">Margin</th>
<th class="text-right text-[10px] text-slate-400 px-4 py-2">BEP</th>
</tr></thead><tbody>
${MARGINS.map(m=>`<tr class="border-b border-white/3 hover:bg-white/3"><td class="px-4 py-2"><span class="text-[11px] font-bold" style="color:${m.color}">${m.label}</span></td><td class="px-4 py-2 text-right text-[11px] text-slate-300">Rp ${m.setup} jt</td><td class="px-4 py-2 text-right text-[11px] text-white font-medium">Rp ${m.revenue} jt</td><td class="px-4 py-2 text-right text-[11px] text-slate-400">Rp ${m.cost} jt</td><td class="px-4 py-2 text-right"><span class="text-[11px] font-bold text-emerald-400">${m.margin}%</span><div class="w-full bg-white/5 rounded-full h-1 mt-1"><div class="h-1 rounded-full bg-emerald-500" style="width:${m.margin}%"></div></div></td><td class="px-4 py-2 text-right text-[11px] text-slate-300">${m.bep>0?m.bep+' bln':'Instant'}</td></tr>`).join('')}
</tbody></table></div>
</div>
</div>
</section>
<div class="sd"></div>

<!-- CALCULATOR -->
<section id="calculator" class="sect py-16">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">Revenue Projection Simulator</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">Hitung proyeksi revenue. Data dari DOC-27 + DOC-29.</p></div>
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
<div class="g rounded-2xl p-6">
<h3 class="text-xs font-semibold text-white mb-5"><i class="fas fa-sliders-h mr-2 text-sv-400"></i>Parameter Input</h3>
<div class="space-y-4">
${[{id:'ring1',label:'Ring 1 \u2014 Vertical',color:'#10b981',max:20,val:3},{id:'ring2',label:'Ring 2 \u2014 White-Label',color:'#6366f1',max:10,val:0},{id:'ring3',label:'Ring 3 \u2014 Operational',color:'#f59e0b',max:10,val:1},{id:'ring4',label:'Ring 4 \u2014 Command',color:'#ef4444',max:5,val:1},{id:'ring5',label:'Ring 5 \u2014 Enterprise',color:'#8b5cf6',max:3,val:0},{id:'ring7',label:'Ring 7 \u2014 Advisory',color:'#ec4899',max:10,val:1}].map(s => `
<div><div class="flex justify-between text-[11px] mb-1.5"><span class="text-slate-400"><span style="color:${s.color}">\u25CF</span> ${s.label}</span><span id="${s.id}V" class="text-white font-bold">${s.val}</span></div><input type="range" id="${s.id}S" min="0" max="${s.max}" value="${s.val}" class="w-full" oninput="uc()"></div>`).join('')}
<div><div class="flex justify-between text-[11px] mb-1.5"><span class="text-slate-400"><i class="fas fa-calendar mr-1"></i>Periode (bulan)</span><span id="moV" class="text-white font-bold">12</span></div><input type="range" id="moS" min="3" max="18" value="12" class="w-full" oninput="uc()"></div>
</div>
<div class="grid grid-cols-2 gap-3 mt-5">
<div class="rounded-xl bg-gradient-to-br from-sv-500/10 to-sv-600/10 p-3 border border-sv-500/20"><div class="text-[10px] text-slate-400 mb-0.5">MRR (akhir)</div><div id="mrrR" class="text-lg font-black text-white">-</div></div>
<div class="rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 p-3 border border-emerald-500/20"><div class="text-[10px] text-slate-400 mb-0.5">Kumulatif</div><div id="cumR" class="text-lg font-black text-emerald-400">-</div></div>
</div>
</div>
<div class="g rounded-2xl p-6"><h3 class="text-xs font-semibold text-white mb-4"><i class="fas fa-chart-area mr-2 text-sv-400"></i>Proyeksi</h3><div style="height:420px"><canvas id="rc"></canvas></div></div>
</div>
</div>
</section>
<div class="sd"></div>

<!-- SALES CONVERSATION -->
<section id="conversation" class="sect py-16">
<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="text-center mb-10"><h2 class="text-3xl font-black mb-3"><span class="gt">Guided Sales Conversation</span></h2><p class="text-slate-400 max-w-2xl mx-auto text-sm">Temukan Ring yang tepat untuk kebutuhan Anda.</p></div>
<div id="ca" class="g rounded-2xl p-6 min-h-[400px]"></div>
</div>
</section>
<div class="sd"></div>

<!-- MODALS -->
<div id="ringM" class="fixed inset-0 z-[60] hidden" style="display:none"><div class="absolute inset-0 bg-black/70 backdrop-blur-sm" onclick="cm('ringM')"></div><div class="absolute inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-xl sm:w-full gb rounded-2xl overflow-y-auto max-h-[85vh] p-6 si"><button onclick="cm('ringM')" class="absolute top-4 right-4 text-slate-400 hover:text-white z-10"><i class="fas fa-times"></i></button><div id="ringMC"></div></div></div>
<div id="repoM" class="fixed inset-0 z-[60] hidden" style="display:none"><div class="absolute inset-0 bg-black/70 backdrop-blur-sm" onclick="cm('repoM')"></div><div class="absolute inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-xl sm:w-full gb rounded-2xl overflow-y-auto max-h-[85vh] p-6 si"><button onclick="cm('repoM')" class="absolute top-4 right-4 text-slate-400 hover:text-white z-10"><i class="fas fa-times"></i></button><div id="repoMC"></div></div></div>

<!-- FOOTER -->
<footer class="py-10 border-t border-white/5">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
<div class="flex items-center justify-center gap-3 mb-3"><div class="w-6 h-6 rounded-md bg-gradient-to-br from-sv-500 to-sv-700 flex items-center justify-center"><i class="fas fa-crown text-white text-[10px]"></i></div><span class="font-bold text-sm text-white">Sovereign Workforce OS</span></div>
<p class="text-[11px] text-slate-500 mb-1">PT Waskita Cakrawarti Digital \u00B7 Arsitek: Haidar Faras Maulia</p>
<p class="text-[10px] text-slate-600 italic">"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."</p>
<p class="text-[10px] text-slate-600 mt-3">v12.0 \u00B7 Session 12 \u00B7 Production-Ready \u00B7 8 repo \u00B7 16 produk \u00B7 7 workers \u00B7 40+ dokumen</p>
</div>
</footer>

<script>
var R=${JSON.stringify(RINGS)},P=${JSON.stringify(PRODUCTS)},W=${JSON.stringify(WORKERS)},RE=${JSON.stringify(REPOS)};

function fp(r){document.querySelectorAll('.pf').forEach(function(b){b.className=b.className.replace(b.dataset.f==r?'ti':'ta',b.dataset.f==r?'ta':'ti')});document.querySelectorAll('.pr').forEach(function(row){row.style.display=(r==='all'||row.dataset.r==r)?'':'none'})}

function showRing(id){var r=R.find(function(x){return x.id===id});if(!r)return;var ps=P.filter(function(p){return p.ring===id});
document.getElementById('ringMC').innerHTML='<div class="mb-3"><span class="text-3xl">'+r.emoji+'</span></div><div class="inline-flex items-center gap-2 mb-3"><span class="text-xs font-bold px-2 py-1 rounded" style="background:'+r.color+'15;color:'+r.color+'">Ring '+r.id+' \\u00B7 '+r.layer+' \\u00B7 '+r.tier+'</span><span class="text-[9px] px-1.5 py-0.5 rounded '+(r.status==='live'||r.status==='active'?'sl':r.status==='internal'?'sn':'sp')+' font-bold">'+r.status.toUpperCase()+'</span></div><h3 class="text-xl font-black text-white mb-2">'+r.name+'</h3><p class="text-sm text-slate-400 mb-4">'+r.desc+'</p><div class="grid grid-cols-2 gap-3 mb-4"><div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Setup</div><div class="text-sm font-bold text-white">Rp '+r.setup.min+'-'+r.setup.max+' '+r.setup.unit+'</div></div>'+(r.monthly.max>0?'<div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Monthly</div><div class="text-sm font-bold text-white">Rp '+r.monthly.min+'-'+r.monthly.max+' '+r.monthly.unit+'/mo</div></div>':'')+'<div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Buyer</div><div class="text-sm text-white">'+r.buyer+'</div></div><div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Delivery</div><div class="text-sm text-white">'+r.delivery+'</div></div><div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Contract Min</div><div class="text-sm text-white">'+r.contractMin+'</div></div><div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Upsell</div><div class="text-sm text-white">'+r.upsell+'</div></div></div><div class="rounded-xl bg-white/5 p-3 mb-4"><div class="text-[10px] text-slate-500 mb-1">KPI Target</div><div class="text-xs text-emerald-400">'+r.kpiTarget+'</div></div><h4 class="text-xs font-semibold text-slate-300 mb-2">Produk ('+ps.length+'):</h4><div class="space-y-2">'+ps.map(function(p){return '<div class="flex items-center gap-3 p-2 rounded-lg bg-white/3"><span class="w-7 h-7 rounded-md flex items-center justify-center text-xs font-black" style="background:'+r.color+'15;color:'+r.color+'">'+p.code+'</span><div><div class="text-xs font-semibold text-white">'+p.name+(p.flagship?' \\u2B50':'')+'</div><div class="text-[10px] text-slate-400">'+p.desc+'</div></div></div>'}).join('')+'</div>';
var m=document.getElementById('ringM');m.style.display='flex';m.classList.remove('hidden')}

function showRepo(id){var r=RE.find(function(x){return x.id===id});if(!r)return;var ps=P.filter(function(p){return r.products.indexOf(p.code)>=0});
document.getElementById('repoMC').innerHTML='<div class="flex items-center gap-3 mb-3"><div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:'+r.color+'15;color:'+r.color+'"><i class="fas fa-code-branch text-lg"></i></div><span class="text-[9px] px-1.5 py-0.5 rounded font-bold '+(r.status==='live'?'sl':r.status==='internal'?'sn':'sp')+'">'+r.status.toUpperCase()+' '+r.version+'</span></div><h3 class="text-lg font-black text-white mb-1">'+r.name+'</h3><p class="text-sm text-slate-400 mb-1">'+r.fullName+'</p><p class="text-xs text-slate-400 mb-4">'+r.desc+'</p><div class="grid grid-cols-2 gap-3 mb-4"><div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Layer</div><div class="text-sm font-bold text-white">'+r.layer+'</div></div><div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Ring</div><div class="text-sm font-bold text-white">Ring '+r.rings.join(', ')+'</div></div><div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Domain</div><div class="text-xs font-mono text-sv-400">'+r.domain+'</div></div><div class="rounded-xl bg-white/5 p-3"><div class="text-[10px] text-slate-500 mb-1">Tech Stack</div><div class="text-xs text-white">'+r.techStack+'</div></div></div><div class="g rounded-xl p-3 mb-4"><div class="text-[10px] text-slate-500 mb-1">Storage Bindings</div><div class="grid grid-cols-3 gap-2 text-[10px]"><div><span class="text-slate-500">D1:</span> <span class="text-white">'+r.d1+'</span></div><div><span class="text-slate-500">KV:</span> <span class="text-white">'+r.kv+'</span></div><div><span class="text-slate-500">R2:</span> <span class="text-white">'+r.r2+'</span></div></div></div>'+(r.github!=='TBD'?'<div class="mb-4"><a href="https://'+r.github+'" target="_blank" rel="noopener" class="text-xs text-sv-400 hover:underline"><i class="fab fa-github mr-1"></i>'+r.github+'</a></div>':'')+'<h4 class="text-xs font-semibold text-slate-300 mb-2">Products:</h4><div class="flex flex-wrap gap-2">'+ps.map(function(p){return '<span class="text-[10px] px-2 py-1 rounded g text-white">'+p.code+' \\u2014 '+p.name+'</span>'}).join('')+'</div>';
var m=document.getElementById('repoM');m.style.display='flex';m.classList.remove('hidden')}

function cm(id){var m=document.getElementById(id);m.style.display='none';m.classList.add('hidden')}

var ch=null;
function uc(){var v={ring1:+document.getElementById('ring1S').value,ring2:+document.getElementById('ring2S').value,ring3:+document.getElementById('ring3S').value,ring4:+document.getElementById('ring4S').value,ring5:+document.getElementById('ring5S').value,ring7:+document.getElementById('ring7S').value,mo:+document.getElementById('moS').value};
document.getElementById('ring1V').textContent=v.ring1;document.getElementById('ring2V').textContent=v.ring2;document.getElementById('ring3V').textContent=v.ring3;document.getElementById('ring4V').textContent=v.ring4;document.getElementById('ring5V').textContent=v.ring5;document.getElementById('ring7V').textContent=v.ring7;document.getElementById('moV').textContent=v.mo;
var d=[],cum=0,last=0;for(var m=1;m<=v.mo;m++){var mrr=0,s=0;mrr+=v.ring1*.5;if(m===1)s+=v.ring1*5;if(m>=3)mrr+=v.ring2*2;if(m===3)s+=v.ring2*15;if(m>=2)mrr+=v.ring7*10;if(m===2)s+=v.ring7*5;if(m>=4)mrr+=v.ring3*8.5;if(m===4)s+=v.ring3*25;if(m>=6)mrr+=v.ring4*12;if(m===6)s+=v.ring4*50;if(m>=8)mrr+=v.ring5*40;if(m===8)s+=v.ring5*150;cum+=mrr+s;last=mrr;d.push({m:m,mrr:mrr,s:s,c:cum})}
document.getElementById('mrrR').textContent='Rp '+last.toFixed(1)+' jt/mo';document.getElementById('cumR').textContent='Rp '+cum.toFixed(1)+' jt';
var ctx=document.getElementById('rc').getContext('2d');if(ch)ch.destroy();
ch=new Chart(ctx,{type:'line',data:{labels:d.map(function(x){return 'M'+x.m}),datasets:[{label:'MRR (jt)',data:d.map(function(x){return x.mrr}),borderColor:'#5c7cfa',backgroundColor:'rgba(92,124,250,.08)',fill:true,tension:.3,pointRadius:3,pointBackgroundColor:'#5c7cfa',borderWidth:2},{label:'Setup (jt)',data:d.map(function(x){return x.s}),borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,.05)',fill:true,tension:.3,pointRadius:3,pointBackgroundColor:'#f59e0b',borderWidth:2,borderDash:[5,5]},{label:'Kumulatif (jt)',data:d.map(function(x){return x.c}),borderColor:'#10b981',backgroundColor:'rgba(16,185,129,.05)',fill:true,tension:.3,pointRadius:3,pointBackgroundColor:'#10b981',borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{labels:{color:'#94a3b8',font:{size:10},padding:15}},tooltip:{backgroundColor:'rgba(0,0,0,.8)',callbacks:{label:function(c){return c.dataset.label+': Rp '+c.raw.toFixed(1)+' jt'}}}},scales:{x:{ticks:{color:'#64748b',font:{size:10}},grid:{color:'rgba(255,255,255,.03)'}},y:{ticks:{color:'#64748b',font:{size:10},callback:function(v){return 'Rp '+v+'jt'}},grid:{color:'rgba(255,255,255,.03)'}}}}})}

var cs={step:0,ans:{}};
var steps=[
{q:'Halo! Saya advisor Sovereign Workforce OS. Apa situasi Anda saat ini?',opts:[{t:'\u{1F3EA} Mau buka usaha baru (barber, coffee, fashion, dll)',v:'new',n:1},{t:'\u2699\uFE0F Operator multi-brand, butuh kontrol AI & budget',v:'op',n:2},{t:'\u{1F3F0} Founder/VB, butuh command center & AI workforce',v:'fn',n:3},{t:'\u{1F3DB}\uFE0F Holding/enterprise, butuh governance platform',v:'ent',n:4},{t:'\u{1F3ED} Agency, mau white-label dashboard',v:'ag',n:5},{t:'\u{1F393} Butuh advisory/konsultasi AI',v:'adv',n:6}]},
{q:'Sektor bisnis apa?',opts:[{t:'\u{1F488} Barbershop + Coffee',v:'bc',n:10},{t:'\u{1F457} Fashion/Boutique',v:'fs',n:10},{t:'\u{1F4E6} Reseller/Distribusi',v:'rs',n:10},{t:'\u{1F3EA} Lainnya',v:'ot',n:10}]},
{q:'Berapa brand yang Anda kelola?',opts:[{t:'1-3 brand',v:'s',n:11},{t:'4-10 brand',v:'m',n:11},{t:'10+ brand',v:'l',n:11}]},
{q:'Pain point utama Anda?',opts:[{t:'\u{1F4CA} Butuh daily briefing & alerts',v:'br',n:12},{t:'\u{1F4B0} Butuh revenue intelligence',v:'rv',n:12},{t:'\u{1F916} Butuh AI workforce pribadi',v:'ai',n:12}]},
{q:'Kebutuhan governance utama?',opts:[{t:'\u{1F510} Multi-tenant + audit trail',v:'au',n:13},{t:'\u{1F4DC} SOC2/ISO compliance',v:'co',n:13},{t:'\u{1F3E2} Platform license holding',v:'pl',n:13}]},
{q:'Berapa klien white-label?',opts:[{t:'1-5 klien',v:'s',n:14},{t:'6-20 klien',v:'m',n:14},{t:'20+ klien',v:'l',n:14}]},
{q:'Fokus advisory?',opts:[{t:'\u{1F916} Strategi AI & architecture',v:'ai',n:15},{t:'\u{1F4D0} Custom verticalization sprint',v:'cv',n:15},{t:'\u{1F4DA} Master architect context',v:'ma',n:15}]},
{},{},{},
{r:true,ring:1,title:'\u{1F3EA} Ring 1 \u2014 Vertical Outcome',msg:'Dashboard bisnis interaktif yang sudah LIVE.',hl:['BEP + RAB + cashflow projection','3 skenario: Hemat/Realistis/Strategis','Product J LIVE di barber-coffee-pwt.pages.dev','Fork ready: FashionKas (N) & ResellerKas (O)','Margin 90% \u00B7 BEP 1.5 bulan'],pr:'Setup Rp 3-7,5 jt \u00B7 Monthly Rp 300-750 rb',cta:'Lihat Demo LIVE \u2192',url:'https://barber-coffee-pwt.pages.dev'},
{r:true,ring:3,title:'\u2699\uFE0F Ring 3 \u2014 Operational Control',msg:'Recurring SaaS untuk kontrol AI operations.',hl:['Lane isolation per brand + budget cap','Prompt guardrails + brand voice consistency','4 AI Workers (Growth+SDR+Support+Finance)','Audit log + compliance ready','Margin 91.9% \u00B7 BEP 3.2 bulan'],pr:'Setup Rp 15-40 jt \u00B7 Monthly Rp 2-6 jt',cta:'Jadwalkan Demo \u2192'},
{r:true,ring:4,title:'\u{1F3F0} Ring 4 \u2014 Private Command',msg:'Command center eksekutif privat.',hl:['Founder Command Center + scorecard','Private Sovereign Tower + custom domain','Revenue Intelligence Chamber','AI Copilot + Research + QA Workers','Margin 93.7% \u00B7 BEP 4.4 bulan'],pr:'Setup Rp 35-90 jt \u00B7 Monthly Rp 5-15 jt',cta:'Jadwalkan 1:1 Pitch \u2192'},
{r:true,ring:5,title:'\u{1F3DB}\uFE0F Ring 5 \u2014 Enterprise Governance',msg:'Platform governance audit-ready.',hl:['Multi-tenant + JWT isolation 100%','Immutable audit trail (WORM)','SOC2/ISO ready','All 7 AI Workers orchestrated','Margin 97.7% \u00B7 BEP 3.8 bulan'],pr:'Setup Rp 50-200 jt \u00B7 Monthly Rp 5-15 jt',cta:'Jadwalkan DDQ Session \u2192'},
{r:true,ring:2,title:'\u{1F3ED} Ring 2 \u2014 White-Label',msg:'Jual dashboard dengan brand sendiri.',hl:['Forge dashboard + rebrand + domain','Sector playbook template siap pakai','Custom verticalization sprint','Training untuk tim agency','Target: \u22655 WL aktif dalam 6 bulan'],pr:'Setup Rp 10-25 jt \u00B7 Monthly Rp 1-3 jt',cta:'Jadwalkan Demo WL \u2192'},
{r:true,ring:7,title:'\u{1F393} Ring 7 \u2014 Advisory',msg:'Advisory premium founder-level.',hl:['2-4 sesi/bulan (60-90 menit)','ADR custom untuk bisnis Anda','Strategic architecture guidance','Direct founder access','Async Slack/email support'],pr:'Retainer Rp 5-20 jt/mo',cta:'Jadwalkan Advisory Call \u2192'}
];

function rc2(){var a=document.getElementById('ca'),s=steps[cs.step];if(!s)return;
if(s.r){var rg=R.find(function(x){return x.id===s.ring});
a.innerHTML='<div class="si"><div class="cb bg-sv-500/10 border border-sv-500/20 p-5 mb-6 max-w-lg"><div class="text-[10px] text-sv-400 mb-1.5">Sovereign Advisor</div><div class="text-sm text-white">'+s.msg+'</div></div><div class="gb rounded-2xl p-6 mb-6" style="border-color:'+rg.color+'40"><div class="flex items-center gap-3 mb-4"><span class="text-3xl">'+rg.emoji+'</span><div><h3 class="text-lg font-black text-white">'+s.title+'</h3><span class="text-xs" style="color:'+rg.color+'">'+s.pr+'</span></div></div><ul class="space-y-2 mb-5">'+s.hl.map(function(h){return '<li class="flex items-start gap-2 text-sm text-slate-300"><i class="fas fa-check-circle text-emerald-400 mt-0.5 text-xs"></i>'+h+'</li>'}).join('')+'</ul>'+(s.url?'<a href="'+s.url+'" target="_blank" rel="noopener" class="inline-block px-5 py-2.5 bg-gradient-to-r from-sv-600 to-sv-700 text-white font-semibold rounded-xl hover:from-sv-500 hover:to-sv-600 transition text-sm">'+s.cta+'</a>':'<button class="px-5 py-2.5 bg-gradient-to-r from-sv-600 to-sv-700 text-white font-semibold rounded-xl text-sm">'+s.cta+'</button>')+'</div><button onclick="rs()" class="text-xs text-slate-500 hover:text-white transition"><i class="fas fa-redo mr-1"></i>Mulai ulang</button></div>'
}else{
a.innerHTML='<div class="si"><div class="cb bg-sv-500/10 border border-sv-500/20 p-5 mb-6 max-w-lg"><div class="text-[10px] text-sv-400 mb-1.5">Sovereign Advisor</div><div class="text-sm text-white">'+s.q+'</div></div><div class="space-y-2 max-w-lg ml-auto">'+s.opts.map(function(o,i){return '<button onclick="so('+cs.step+','+i+')" class="w-full text-left cr gb hover:bg-white/10 p-4 transition rounded-2xl text-sm text-white">'+o.t+'</button>'}).join('')+'</div>'+(cs.step>0?'<button onclick="rs()" class="mt-4 text-xs text-slate-500 hover:text-white transition"><i class="fas fa-redo mr-1"></i>Mulai ulang</button>':'')+'</div>'
}}

function so(s,i){var o=steps[s].opts[i];cs.ans[s]=o.v;cs.step=o.n;rc2()}
function rs(){cs.step=0;cs.ans={};rc2()}

document.addEventListener('DOMContentLoaded',function(){uc();rc2()});
</script>
</body>
</html>`)
})

export default app
