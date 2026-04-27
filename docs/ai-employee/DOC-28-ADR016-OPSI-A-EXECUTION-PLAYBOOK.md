# 🎯 DOC 28 — ADR-016 OPSI A EXECUTION PLAYBOOK (SIGN & GO)

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi Dokumen:** 1.0 · 26 April 2026 · Session 8
**Basis:** ADR-016 · DOC 16 Roadmap · DOC 27 MVR Strategy · SPRINT-A1 Kit · BOUNDARIES v2.0-v3.0

> *"Ini adalah playbook eksekusi setelah ADR-016 OPSI A disigned. Dari tanda tangan ke first revenue. Day 0 ke Day 180. Setiap langkah terukur, setiap keputusan tercatat, setiap resiko termitigasi."*

---

## 📑 DAFTAR ISI

1. TL;DR — One-Page Execution Map
2. Pre-Sign Checklist (5 menit)
3. Day 0: Sign ADR-016 OPSI A
4. Day 1-7: Sprint A0 Execution
5. Week 2-3: Sprint A1 Scaffold
6. Week 4-5: Ring 7 Advisory Launch (PARALLEL)
7. Week 6-9: Sprint A2 + Ring 3 Prep
8. Week 10-13: Sprint A3 + Ring 3 Close
9. Week 14-17: Sprint A4 + Ring 4 Prep
10. Week 18-26: Sprint A5-A8 + Revenue Scale
11. Risk Checkpoints & Circuit Breakers
12. Founder Decision Points (Calendar)
13. Success Metrics per Phase
14. Fallback Plans

---

## 1. TL;DR — ONE-PAGE EXECUTION MAP

```
╔══════════════════════════════════════════════════════════════════════╗
║  ADR-016 OPSI A — EXECUTION TIMELINE (6 BULAN)                     ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  TODAY         WEEK 1      WEEK 2-3       WEEK 4-5                  ║
║  ┌──────┐    ┌──────┐    ┌────────┐    ┌─────────┐                  ║
║  │ SIGN │───▶│ A0   │───▶│  A1    │───▶│ Ring 7  │                  ║
║  │ ADR  │    │ Canon│    │Scaffold│    │Advisory │                  ║
║  │ -016 │    │Update│    │7 repos │    │ LAUNCH  │                  ║
║  └──────┘    └──────┘    └────────┘    └────┬────┘                  ║
║                                              │                       ║
║        💰 Rp 5 jt setup (FIRST RUPIAH) ◀────┘                      ║
║                                                                      ║
║  WEEK 6-9      WEEK 10-13    WEEK 14-17      WEEK 18-26            ║
║  ┌────────┐   ┌─────────┐   ┌──────────┐   ┌──────────┐           ║
║  │  A2    │──▶│ A3 +    │──▶│ A4 +     │──▶│ A5-A8    │           ║
║  │W1 MVP  │   │Ring 3   │   │Ring 4    │   │Complete  │           ║
║  │Growth  │   │ CLOSE   │   │ CLOSE    │   │7 workers │           ║
║  └────────┘   └────┬────┘   └────┬─────┘   └────┬─────┘           ║
║                     │             │               │                  ║
║  💰 Rp 25jt+8.5/mo │  💰 +50jt+12/mo │  💰 MRR~27jt/mo          ║
║                                                                      ║
║  DEC 2026: Rp 187.5 jt cumulative · MRR Rp 27 jt/mo · 7 workers  ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

## 2. PRE-SIGN CHECKLIST (5 MENIT)

Sebelum sign ADR-016, pastikan:

- [ ] **Baca:** EXECUTIVE-SUMMARY-AI-EMPLOYEE.md (5 min) ✅
- [ ] **Baca:** ADR-016 §3 Rekomendasi + §4 Keputusan (10 min) ✅
- [ ] **Baca:** DOC-27 MVR Strategy §1 Executive Summary (5 min) ✅
- [ ] **Understand:** OPSI A = 7 worker repos jadi canonical, bukan dev workspace
- [ ] **Understand:** Canon Law #19 akan ditambahkan ("Worker Repos are Implementation, Never SKU")
- [ ] **Understand:** DOC 03 akan update dari 8 → 15 repo
- [ ] **Understand:** Revenue pathway: Ring 7 (advisory) → Ring 3 (AI) → Ring 4 (Copilot)
- [ ] **Accept:** 10-week build timeline (Sprint A1-A8)
- [ ] **Accept:** Infra cost ~Rp 300k/mo (Cloudflare free tier cukup Fase 1-2)

---

## 3. DAY 0: SIGN ADR-016 OPSI A

### 3.1. Cara Sign

```bash
# Di repo sovereign-workforce-os-docs (atau docs repo utama)
cd docs/ai-employee/adr/

# Edit ADR-016: ubah status dari PROPOSED ke APPROVED
# Di §7 (Founder Sign-Off Block), tick:
# [x] OPSI A — Worker Repos Canonical

# Commit dengan format resmi:
git add ADR-016-ai-employee-repo-canonization.md
git commit -m "adr-016-signoff: OPSI A APPROVED — Worker Repos Canonical" \
           --trailer "Decision: OPSI-A" \
           --trailer "Signer: Haidar Faras Maulia" \
           --trailer "Date: $(date +%Y-%m-%d)"

# Push to main
git push origin main
```

### 3.2. Apa yang Terjadi Setelah Sign

| Efek | Timing | Owner |
|---|---|---|
| ADR-016 status berubah: 🟡 PROPOSED → ✅ APPROVED | Immediate | Founder |
| Canon Law #19 resmi aktif | Immediate | AI Developer update docs |
| 7 repo berstatus "canonical worker" | Immediate | Documented |
| DOC 03, DOC 06, DOC 09 perlu update | Day 1-7 (Sprint A0) | AI Developer |
| Sprint A1 scaffold unblocked | Week 2 | AI Developer |

---

## 4. DAY 1-7: SPRINT A0 EXECUTION

### 4.1. Tasks (AI Developer)

| Day | Task | Effort | Output |
|---|---|---|---|
| D+1 | Add Canon Law #19 to DOC 11 §13 | 1h | DOC 11 updated |
| D+1 | Update DOC 03 §3.2 matrix: 8 → 15 repo | 2h | DOC 03 updated |
| D+2 | Update DOC 06 §2: add §2.4 "Worker Repos" | 1h | DOC 06 updated |
| D+2 | Update DOC 09 §2.2: list 15 repos | 1h | DOC 09 updated |
| D+3 | Update `maps/repo-product-map.json` | 1h | JSON updated |
| D+3 | Update `maps/ai-workforce-map.json` | 1h | JSON updated |
| D+4 | Update DOC 00 Master Index v2.1 | 1h | DOC 00 updated |
| D+4-5 | Founder decision: rename `AI-Support-Docs-Opetator`? | 30min | Decision |
| D+5 | If rename approved: execute via GitHub UI | 30min | Repo renamed |
| D+6 | Founder review all updates | 1h | Verified |
| D+7 | Journal entry "Sprint A0 closeout" | 30min | Documented |

### 4.2. Gate Criteria A0

- [ ] ADR-016 commit exists with `Decision: OPSI-A` trailer
- [ ] Canon Law #19 text added to DOC 11
- [ ] DOC 03 shows 15 repos
- [ ] DOC 06 has §2.4 "Worker Repos"
- [ ] DOC 09 lists all 15 repos
- [ ] JSON maps updated
- [ ] Typo rename decision made

---

## 5. WEEK 2-3: SPRINT A1 SCAFFOLD

### 5.1. Critical Path

```
Day 8: Create @sovereign/worker-contracts package
Day 9-10: Write TypeScript interfaces (WorkerRequest, WorkerResponse, etc.)
Day 11: Build + publish to GitHub Packages
Day 12-13: Scaffold 7 worker repos using template generator
Day 14: Commit BOUNDARIES.md to each repo
Day 15: Setup GitHub Actions CI for each repo
Day 16: Test deploy W1 Growth to Cloudflare Workers
Day 17: Verify /health endpoint returns 200
```

### 5.2. deliverables A1

| Deliverable | Status Check |
|---|---|
| `@sovereign/worker-contracts` v0.1.0 | `npm install` works |
| 7 repos non-empty (initial scaffold) | `git log` shows commits |
| BOUNDARIES.md in each repo | File exists |
| GitHub Actions `.github/workflows/deploy.yml` | Workflow visible |
| W1 Growth deployed | `curl /health` → 200 |

---

## 6. WEEK 4-5: RING 7 ADVISORY LAUNCH (PARALLEL)

### 6.1. Revenue First — No Code Needed

**Sementara Sprint A1 berjalan, founder HARUS mulai revenue activities:**

| Task | Effort | Output |
|---|---|---|
| Create Ring 7 service offering document | 2h | 1-page PDF |
| Create pricing proposal template | 1h | Template |
| Create workshop slide deck (4 sessions) | 4h | Slide deck |
| List 10 prospects (UMKM T1-T2) | 1h | Prospect list |
| LinkedIn outreach: DM 10 prospects | 2h | Messages sent |
| Book first advisory meeting | ongoing | Meeting scheduled |
| Close first retainer | ongoing | 💰 Rp 5 jt setup |

### 6.2. Ring 7 Advisory Offering Spec

| Item | Detail |
|---|---|
| Product Name | "Sovereign Advisory — AI Strategy & Digital Architecture" |
| Target | UMKM yang ingin modernisasi (T1-T2) |
| Deliverable | 4× workshop sessions + strategic architecture doc + monthly review |
| Pricing | Rp 5 jt setup + Rp 5 jt/mo retainer |
| Duration | 3-month initial commitment |
| Effort | 10h/week (sessions + prep) |

---

## 7. WEEK 6-9: SPRINT A2 + RING 3 PREP

### 7.1. Sprint A2: W1 Growth MVP (2 weeks)

Lihat detail di `SPRINT-A2-EXECUTION-KIT.md` (325 lines).

**Key milestones:**
- Week 6: Auth + Canon + LLM router + tools implemented
- Week 7: Handlers + tests + deploy to CF Workers
- Week 8: Integration with Lane-eco + E2E test

### 7.2. Ring 3 Sales Prep (PARALLEL, Week 8-9)

| Task | Effort | Output |
|---|---|---|
| Create Ring 3 sales proposal | 3h | Proposal doc |
| Build W1 Growth demo page | 4h | `ai-growth-demo.pages.dev` |
| Record 2-min demo video | 1h | Video for prospect |
| Identify 5 Ring 3 prospects | 2h | Prospect shortlist |
| Pitch to 3 prospects | ongoing | Meetings booked |

---

## 8. WEEK 10-13: SPRINT A3 + RING 3 CLOSE

### 8.1. Sprint A3: W2 SDR MVP (1 week)

Lihat detail di `SPRINT-A3-EXECUTION-KIT.md` (184 lines).

### 8.2. Ring 3 First Close (Target: Week 12)

| Milestone | Target Date | Revenue Impact |
|---|---|---|
| Ring 3 demo delivered | Week 10 | — |
| Prospect trial (1 week free) | Week 11 | — |
| Contract signed | **Week 12** | 💰 Rp 25 jt setup |
| First monthly payment | **Week 13** | 💰 Rp 8,5 jt MRR start |

---

## 9. WEEK 14-17: SPRINT A4 + RING 4 PREP

### 9.1. Sprint A4: W7 Copilot MVP (2 weeks)

Lihat detail di `SPRINT-A4-EXECUTION-KIT.md` (377 lines). **Longest, hardest sprint.**

### 9.2. Ring 4 Demo Prep (Week 16-17)

| Task | Effort | Output |
|---|---|---|
| Copilot Brief demo setup | 4h | Working demo |
| Ring 4 sales proposal | 3h | Proposal doc |
| Target: 3 prospects (upgraded UMKM T3-T4) | 2h | Prospect list |

---

## 10. WEEK 18-26: SPRINT A5-A8 + REVENUE SCALE

### 10.1. Sprint A5-A8 Summary

| Sprint | Workers | Duration | Key Deliverable |
|---|---|---|---|
| A5 (W18-19) | W3 Support + W4 Finance | 1 week | Tier-based + financial audit |
| A6 (W20-21) | W5 Research + W6 QA | 1 week | Daily digest + release notes |
| A7 (W22-23) | E2E Integration Test | 1 week | 8 test scenarios pass |
| A8 (W24-26) | Production Hardening | 1 week | SLO + chaos + security audit |

### 10.2. Revenue Scale Target

| Month | MRR Target | Clients |
|---|---|---|
| Jun 2026 | Rp 5 jt | 1 (Ring 7) |
| Aug 2026 | Rp 13,5 jt | 2 (Ring 7 + Ring 3) |
| Nov 2026 | Rp 27 jt | 3 (Ring 7 + Ring 3 + Ring 4) |
| Dec 2026 | **Rp 27 jt MRR** | **Cumulative: Rp 187,5 jt** |

---

## 11. RISK CHECKPOINTS & CIRCUIT BREAKERS

### 11.1. Monthly Risk Review

| Month | Checkpoint | Circuit Breaker |
|---|---|---|
| Jun (Week 4) | Ring 7: any prospect responded? | If 0 response: expand to 20 prospects, offer free first session |
| Jul (Week 8) | W1 Growth: deployed and stable 48h? | If not stable: fix bugs first, delay Ring 3 demo 1 week |
| Aug (Week 12) | Ring 3: contract signed? | If 0 client: adjust pricing, offer 30-day trial |
| Sep (Week 16) | W7 Copilot: UI accessible? | If not: simplify to API-only (no UI), demo via postman |
| Oct (Week 20) | MRR ≥ Rp 10 jt? | If < Rp 5 jt: pivot — focus Ring 7 only, pause engineering |
| Nov (Week 24) | 7 workers all healthy? | If ≤ 3 workers: focus on Ring 3 revenue, delay Ring 5 |

### 11.2. Emergency Circuit Breaker

**If by Week 16 (Aug 2026):**
- Revenue < Rp 5 jt/mo → **PAUSE all engineering, 100% focus on sales**
- No Ring 3 prospect → **Pivot: sell Lane-eco standalone as Ring 2**
- Solo founder burnout signal → **Reduce to 25h/week, extend timeline**

---

## 12. FOUNDER DECISION POINTS (CALENDAR)

| Date | Decision | Time Needed | Consequence |
|---|---|---|---|
| **TODAY** | Sign ADR-016 OPSI A | 30 min | Unblocks everything |
| **Week 1** | Rename typo `AI-Support-Docs-Opetator`? | 5 min | Yes/No |
| **Week 4** | Ring 7 offering pricing final? | 15 min | Lock price |
| **Week 8** | Ring 3 pricing adjustments? | 15 min | Lock price |
| **Week 10** | W1 Growth quality sufficient for demo? | 30 min | Go/No-go |
| **Week 12** | Ring 3 trial/contract terms? | 30 min | Lock terms |
| **Week 16** | Revenue checkpoint: continue or pivot? | 1h | Strategic decision |
| **Week 20** | Ring 4 pricing + contract terms? | 30 min | Lock terms |
| **Week 24** | H1 2027 strategy planning | 2h | Next phase |

---

## 13. SUCCESS METRICS PER PHASE

### Phase 1: Foundation (Week 1-5)
| Metric | Target | Measure |
|---|---|---|
| ADR-016 signed | ✅ | Commit exists |
| Sprint A0 complete | 15/15 tasks | TODO checklist |
| Sprint A1 complete | 40/40 tasks | TODO checklist |
| Ring 7 prospects contacted | ≥ 10 | LinkedIn DMs sent |
| First advisory meeting | ≥ 1 | Calendar event |

### Phase 2: First Revenue (Week 6-13)
| Metric | Target | Measure |
|---|---|---|
| W1 Growth deployed stable | > 48h uptime | CF analytics |
| W2 SDR deployed | /health 200 | curl test |
| Ring 7 first retainer signed | ≥ 1 client | Contract |
| Ring 3 demo delivered | ≥ 3 prospects | Meeting logs |
| Ring 3 first client signed | ≥ 1 client | Contract |
| MRR | ≥ Rp 13,5 jt | Invoice/payment |

### Phase 3: Scale (Week 14-26)
| Metric | Target | Measure |
|---|---|---|
| W7 Copilot live | UI accessible | URL test |
| Ring 4 first client signed | ≥ 1 client | Contract |
| All 7 workers deployed | 7/7 /health 200 | Monitoring |
| Canon violations | 0 | Sentry |
| MRR | ≥ Rp 27 jt | Invoice/payment |
| Cumulative revenue | ≥ Rp 150 jt | Bank statement |

---

## 14. FALLBACK PLANS

### If Revenue < Target

| Scenario | Fallback | Timeline |
|---|---|---|
| Ring 7: no clients | Lower price to Rp 3 jt/mo, offer free 1st month | +2 weeks |
| Ring 3: demo not compelling | Focus on 1 killer use case (blog draft), simplify | +1 week |
| Ring 4: too complex | Ship without UI, API-only MVP | -1 week saved |
| Solo founder overloaded | Hire part-time AI Developer (Rp 5-8 jt/mo) | When MRR > Rp 15 jt |

### If Technical Blockers

| Blocker | Fallback |
|---|---|
| Cloudflare Workers limit hit | Upgrade to paid plan ($5/mo) |
| LLM quality too low for W3 Support | Restrict to KB-only answers, no generative |
| D1 performance issues | Use KV for hot data, D1 for cold only |
| JWT complexity | Simplify to shared secret HMAC (Fase 1 only) |

---

## 15. WEEKLY RHYTHM (AFTER SIGN)

```
MONDAY:
  07:00  Review prev week metrics (MRR, worker health, budget)
  09:00  Engineering sprint work (4h block)
  14:00  Prospect follow-up calls (1h)

TUESDAY-THURSDAY:
  08:00  Engineering sprint work (6h/day)
  15:00  Ring 7 advisory session (if scheduled)

FRIDAY:
  08:00  Engineering wrap-up (2h)
  10:00  Sales: prospect outreach + proposals (2h)
  13:00  Admin/finance/ops (2h)
  15:00  Weekly journal entry + TODO update
```

---

**Status Dokumen:** ✅ v1.0 · 26 April 2026 · Session 8
**Dokumen ini:** `docs/ai-employee/DOC-28-ADR016-OPSI-A-EXECUTION-PLAYBOOK.md`

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Tanda tangan hari ini. Revenue minggu depan. Kode bulan depan. 7 worker akhir tahun.*
