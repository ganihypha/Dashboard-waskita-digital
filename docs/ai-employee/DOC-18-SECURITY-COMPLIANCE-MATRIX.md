# 🔐 DOC 18 — SECURITY & COMPLIANCE MATRIX · 7 AI EMPLOYEE WORKERS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Arsitek Utama:** Haidar Faras Maulia
**Versi Dokumen:** 1.0 · 25 April 2026
**Basis:** DOC 12 §13 Security Model · DOC 15 §13 · DOC 17 §11 · Canon Law #1, #6, #8, #10, #12, #17, #19
**Prerequisite:** ADR-016 signed (Opsi A) sebelum implementasi apapun.

> *Matriks keamanan dan kepatuhan lengkap: secret management, JWT architecture, data flow classification, PDP/GDPR readiness, incident response, rotation schedule — untuk 7 AI Employee worker repos.*

---

## 📑 DAFTAR ISI

1. Security Architecture Overview
2. Secret Management & Rotation Schedule
3. JWT Architecture & Flow
4. Data Classification Matrix
5. PDP (Perlindungan Data Pribadi) Indonesia Readiness
6. GDPR Readiness (untuk klien internasional)
7. Threat Model per Worker
8. Incident Response Playbook
9. Secret Rotation Procedures
10. Audit Trail & Evidence Chain
11. Canon Law Security Enforcement Table
12. Penetration Test Schedule
13. Compliance Checklist per Sprint

---

## 1. SECURITY ARCHITECTURE OVERVIEW

### 1.1. Defense-in-Depth Layers

```
┌─────────────────────────────────────────────────────────┐
│  Layer 0 — Cloudflare Edge (DDoS, WAF, SSL)             │
├─────────────────────────────────────────────────────────┤
│  Layer 1 — JWT Authentication (short-TTL, per-request)   │
├─────────────────────────────────────────────────────────┤
│  Layer 2 — Canon #19 Caller Validation (allowlist)       │
├─────────────────────────────────────────────────────────┤
│  Layer 3 — Tenant Isolation (Canon #8, tenant_id scope)  │
├─────────────────────────────────────────────────────────┤
│  Layer 4 — Tool Allowlist (Canon #2, per-role registry)  │
├─────────────────────────────────────────────────────────┤
│  Layer 5 — Budget Enforcement (pre-call + in-flight)     │
├─────────────────────────────────────────────────────────┤
│  Layer 6 — Human Approval Gate (Canon #1, #12)           │
├─────────────────────────────────────────────────────────┤
│  Layer 7 — Governance Ledger (Canon #17, WORM)           │
└─────────────────────────────────────────────────────────┘
```

### 1.2. Trust Boundaries

| Boundary | From → To | Auth Method | Data Sensitivity |
|---|---|---|---|
| Founder → webapp | Browser → CF Pages | Session JWT (httpOnly cookie) | HIGH (founder credentials) |
| webapp → Tower | HTTP | Service JWT (HMAC-SHA256) | HIGH (tenant context) |
| Tower → Worker | HTTP | Service JWT (5 min TTL) | MEDIUM (task payload) |
| Worker → Layer D | Queue / HTTP | Service JWT (HMAC) | HIGH (audit events) |
| Worker → LLM API | HTTP | API Key (bearer) | HIGH (prompt + output) |
| Worker → External Tool | HTTP | Per-tool API Key | MEDIUM (search queries) |

---

## 2. SECRET MANAGEMENT & ROTATION SCHEDULE

### 2.1. Secret Inventory

| Secret Name | Type | Scope | Storage | Rotation |
|---|---|---|---|---|
| `TOWER_JWT_SECRET` | HMAC-SHA256 key | All 7 workers + Tower + webapp | `wrangler secret put` | 90 hari |
| `LAYER_A_JWT_SECRET` | HMAC key | All 7 workers + Lane-eco | `wrangler secret put` | 90 hari |
| `OPENAI_API_KEY` | API key | W1–W7 (per tenant via Layer A) | `wrangler secret put` | On compromise |
| `ANTHROPIC_API_KEY` | API key | W7 Copilot | `wrangler secret put` | On compromise |
| `SERPER_API_KEY` | API key | W1, W5 | `wrangler secret put` | On compromise |
| `RESEND_API_KEY` | API key | W2, W3, W4 | `wrangler secret put` | On compromise |
| `GITHUB_TOKEN` | PAT | W6 QA | `wrangler secret put` | 90 hari |
| `SENTRY_DSN` | DSN URL | W1–W7 | `wrangler secret put` | On compromise |
| `CLOUDFLARE_API_TOKEN` | API token | GitHub Actions per repo | GitHub Secrets | 180 hari |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID | GitHub Actions per repo | GitHub Secrets | Never (static) |

### 2.2. Rotation Calendar

```
Bulan   Aksi
─────   ───────────────────────────────────────────────
M1      Inisialisasi semua secrets (Sprint A1)
M3      Rotasi: TOWER_JWT_SECRET, LAYER_A_JWT_SECRET, GITHUB_TOKEN
M6      Rotasi: TOWER_JWT, LAYER_A_JWT, GITHUB_TOKEN, CLOUDFLARE_API_TOKEN
M9      Rotasi: semua JWT secrets + review LLM API keys
M12     Full audit: semua secret + annual compliance review
```

### 2.3. Rotation Procedure

```bash
# 1. Generate new secret
NEW_SECRET=$(openssl rand -base64 32)

# 2. Set new secret di semua 7 workers (parallel)
for WORKER in ai-growth-operator ai-sdr-operator ai-support-docs-operator \
              ai-finance-ops-assistant ai-research-market-intel \
              ai-qa-research-analyst founder-copilot-chamber; do
  echo "$NEW_SECRET" | npx wrangler secret put TOWER_JWT_SECRET \
    --name "$WORKER" 2>&1
done

# 3. Set same secret di Tower (sovereign-ecosystem)
echo "$NEW_SECRET" | npx wrangler secret put TOWER_JWT_SECRET \
  --name sovereign-ecosystem

# 4. Verify: hit /health di semua workers
# 5. Log rotation event ke governance ledger
# 6. Update rotation calendar
```

---

## 3. JWT ARCHITECTURE & FLOW

### 3.1. JWT Claims Structure

```typescript
// Tower → Worker JWT (per-request, 5 min TTL)
interface WorkerJWT {
  iss: 'sovereign-ecosystem' | 'lane-eco-budget-control' | 'sovereign-cmd-center' | 'sovereign-os-platform'
  aud: string                    // target worker role_id
  sub: string                    // caller user_id or system_id
  tenant_id: string              // Canon #8 mandatory
  ticket_id: string              // work ticket reference
  role_id: string                // ai-role instance
  ring: number                   // 3 | 4 | 5 (Canon #19 ring constraint)
  scope: ('worker:execute' | 'worker:status' | 'worker:pause')[]
  iat: number                    // issued at (epoch seconds)
  exp: number                    // 5 min from iat
  jti: string                    // unique JWT ID for replay prevention
}
```

### 3.2. JWT Validation Flow (per Worker)

```
1. Extract Authorization: Bearer <token>
2. Verify signature (HMAC-SHA256 with TOWER_JWT_SECRET)
3. Check exp > now (reject expired)
4. Check iss ∈ ALLOWED_CALLERS (Canon #19)
5. Check aud === this worker's role_id
6. Check tenant_id present and non-empty (Canon #8)
7. Check jti not in KV replay cache (idempotency)
8. Store jti in KV with TTL = 5 min (prevent replay)
9. Extract tenant_id, ticket_id, role_id → pass to handler
```

### 3.3. JWT Signing Keys

| Environment | Key Type | Key Length | Algorithm |
|---|---|---|---|
| Development (local) | Static HMAC | 256-bit | HS256 |
| Staging | Rotated HMAC | 256-bit | HS256 |
| Production F2 | Rotated HMAC | 256-bit | HS256 |
| Production F3+ | RSA key pair | 2048-bit | RS256 |

**Migration plan F2→F3:** HS256 → RS256 (asymmetric). Workers only need public key (verify), callers keep private key (sign). Reduces blast radius if worker secret leaks.

---

## 4. DATA CLASSIFICATION MATRIX

### 4.1. Classification Levels

| Level | Label | Examples | Storage | Access |
|---|---|---|---|---|
| **L0** | Public | Worker health status, version | Cloudflare Analytics | Anyone |
| **L1** | Internal | Execution logs, tool calls, cost | D1 + structured logs | AI Dev, Founder |
| **L2** | Confidential | Tenant config, brand voice, ICP | D1 (tenant_id scoped) | Founder + specific tenant |
| **L3** | Restricted | LLM prompts + outputs, financial data | R2 (encrypted at rest) | Founder only + audit |
| **L4** | Critical | JWT secrets, API keys, PII | Cloudflare Secrets | System only (runtime) |

### 4.2. Per-Worker Data Sensitivity

| Worker | L0 | L1 | L2 | L3 | L4 |
|---|---|---|---|---|---|
| W1 Growth | /health | execution_log | brand_voice, SEO keywords | blog drafts, LLM output | OPENAI_KEY, SERPER_KEY |
| W2 SDR | /health | outreach_stats | prospect names, ICP | outreach messages, LinkedIn research | OPENAI_KEY, CRM creds |
| W3 Support | /health | ticket_triage_log | customer queries | reply drafts, KB content | OPENAI_KEY, Intercom key |
| W4 Finance | /health | invoice_log | client financial data | invoice PDFs, payment reminders | OPENAI_KEY, Xendit/Jurnal keys |
| W5 Research | /health | digest_log | competitor watch list | research reports, buyer signals | OPENAI_KEY, SERPER_KEY |
| W6 QA | /health | release_log | repo access, error data | release notes, code diffs | GITHUB_TOKEN, SENTRY_DSN |
| W7 Copilot | /health | proposal_log | cross-layer reads (all) | briefings, proposals | OPENAI_KEY, all layer JWT secrets |

---

## 5. PDP INDONESIA READINESS

### 5.1. UU PDP (UU No. 27/2022) Mapping

| PDP Requirement | Implementation | Worker Impact |
|---|---|---|
| **Consent basis** | Tenant signs contract (Ring 3/4/5) = consent | All workers process under contract basis |
| **Data minimization** | Workers only receive payload needed for task | System prompt: "only use provided context" |
| **Purpose limitation** | Each worker has 1 role (Canon #2) | BOUNDARIES.md per worker defines purpose |
| **Retention limit** | Governance events: 2 tahun, execution logs: 90 hari | Cron purge schedule |
| **Data subject rights** | Tenant can request data export/deletion | API: `GET /api/v1/data-export/{tenant_id}` |
| **Cross-border transfer** | LLM API calls to US servers | Documented in tenant contract (acceptable under UU PDP Art. 56) |
| **Breach notification** | 3×24 jam ke subjek data | Incident playbook §8 |
| **DPO appointment** | Not required < 1 jt records | Founder acts as interim DPO |

### 5.2. Data Processing Records (ROPA Equivalent)

| Processing Activity | Data Category | Data Subjects | Retention | Legal Basis |
|---|---|---|---|---|
| AI Content Generation (W1) | Brand content, SEO data | Tenant employees | 90 hari | Contract |
| AI Prospect Research (W2) | Public company info, names | Prospects (public) | 30 hari | Legitimate interest |
| AI Support Triage (W3) | Customer queries | End customers | 90 hari | Contract |
| AI Finance Prep (W4) | Invoice amounts, tax IDs | Tenant + clients | 2 tahun | Legal obligation |
| AI Market Intel (W5) | Public market data | None (aggregate) | 90 hari | Legitimate interest |
| AI QA Analysis (W6) | Code diffs, error logs | Developers | 90 hari | Contract |
| Copilot Briefing (W7) | Cross-layer aggregated | Founder | 1 tahun | Contract |

---

## 6. GDPR READINESS (Klien Internasional)

### 6.1. GDPR-Specific Controls

| GDPR Article | Control | Implementation Status |
|---|---|---|
| Art. 5 (Principles) | Data minimization in prompts | ✅ System prompt enforced |
| Art. 6 (Lawfulness) | Contract basis | ✅ Ring contract |
| Art. 13-14 (Information) | Privacy notice | 🟡 Template ready, deploy F3 |
| Art. 15 (Access) | Data export API | 🔲 Sprint A8 |
| Art. 17 (Erasure) | Data deletion API | 🔲 Sprint A8 |
| Art. 25 (Privacy by Design) | Canon Laws | ✅ Built-in |
| Art. 28 (Processor) | DPA with LLM providers | 🟡 OpenAI DPA signed |
| Art. 32 (Security) | This document | ✅ |
| Art. 33 (Breach notify) | 72h notification | ✅ Playbook §8 |
| Art. 35 (DPIA) | Impact assessment | 🔲 Fase 4+ |
| Art. 44-49 (Transfer) | SCCs with US providers | 🟡 Template ready |

---

## 7. THREAT MODEL PER WORKER

### 7.1. STRIDE Analysis

| Threat | Category | Target Worker | Likelihood | Impact | Mitigation |
|---|---|---|---|---|---|
| JWT token theft | Spoofing | All | Low | Critical | Short TTL (5min), KV replay cache |
| Prompt injection | Tampering | W1, W2, W7 | Medium | High | Input sanitization, output validation |
| Data exfiltration via LLM | Information Disclosure | All | Low | Critical | No PII in prompts (policy), output hash verification |
| Budget manipulation | Elevation | W4 Finance | Low | Critical | Double-check: caller pre-check + worker in-flight check |
| Cross-tenant data leak | Information Disclosure | All | Low | Critical | Canon #8 enforcement in every query |
| Unauthorized worker access | Spoofing | All | Medium | High | Canon #19 middleware, JWT validation |
| Ledger tampering | Tampering | Layer D via workers | Low | Critical | WORM trigger, hash chain, read-only for workers |
| Denial of Service | DoS | All | Medium | Medium | Cloudflare WAF, rate limiting, budget hard stop |
| Supply chain (npm) | Tampering | All | Low | High | `npm audit`, lockfile pinning, Dependabot |
| LLM hallucination | Integrity | W4 Finance, W7 Copilot | High | Medium | Human approval gate (Canon #1, #12) |

### 7.2. Per-Worker Risk Rating

| Worker | Overall Risk | Reason |
|---|---|---|
| W1 Growth | 🟡 MEDIUM | Content generation, low financial impact |
| W2 SDR | 🟡 MEDIUM | Outreach messages, reputation risk |
| W3 Support | 🟡 MEDIUM | Customer-facing, CSAT risk |
| W4 Finance | 🔴 HIGH | Financial data, invoice manipulation risk |
| W5 Research | 🟢 LOW | Read-only, public data only |
| W6 QA | 🟢 LOW | Read-only, internal tooling |
| W7 Copilot | 🔴 HIGH | Cross-layer access, propose-only must hold |

---

## 8. INCIDENT RESPONSE PLAYBOOK

### 8.1. Severity Levels

| Level | Definition | Response Time | Example |
|---|---|---|---|
| **P0 — Critical** | Data breach, ledger corruption, unauthorized access | 15 min | JWT secret leaked, cross-tenant access |
| **P1 — High** | Worker down, budget violation, Canon violation | 1 jam | W4 Finance auto-executed payment |
| **P2 — Medium** | SLA breach, degraded performance | 4 jam | W1 p95 > 30s, W7 brief delayed |
| **P3 — Low** | Minor bug, non-critical error | 24 jam | Formatting issue in W1 output |

### 8.2. P0 — Critical Incident Response

```
MENIT 0-5:    DETEKSI
  → Sentry alert / Cloudflare alert / manual report
  → Identifikasi: worker mana, tenant mana, scope berapa

MENIT 5-15:   CONTAINMENT
  → PAUSE semua affected workers: POST /api/v1/pause
  → Revoke compromised JWT secrets: wrangler secret put (new key)
  → Notify founder via push notification + email

MENIT 15-30:  INVESTIGATION
  → Pull governance_events by affected tenant_id
  → Check R2 evidence for data exposure scope
  → Identify root cause

MENIT 30-60:  REMEDIATION
  → Fix vulnerability
  → Rotate ALL JWT secrets (not just affected)
  → Deploy patched worker
  → Resume workers

MENIT 60-120: DOCUMENTATION
  → Incident report ke governance ledger (event_type: 'security_incident')
  → Notify affected tenants (jika data breach → 3×24 jam UU PDP)
  → Root cause analysis document

HARI 1-7:     POST-MORTEM
  → Timeline reconstruction
  → Canon compliance audit (which canon violated?)
  → Process improvement recommendations
  → Founder sign-off on post-mortem
```

### 8.3. Emergency Commands

```bash
# EMERGENCY: Pause ALL workers immediately
for WORKER in ai-growth-operator ai-sdr-operator ai-support-docs-operator \
              ai-finance-ops-assistant ai-research-market-intel \
              ai-qa-research-analyst founder-copilot-chamber; do
  curl -X POST "https://${WORKER}.pages.dev/api/v1/pause" \
    -H "Authorization: Bearer ${EMERGENCY_JWT}" \
    -H "Content-Type: application/json" \
    -d '{"reason":"P0 security incident","emergency":true}' &
done
wait
echo "All workers paused."

# EMERGENCY: Rotate JWT secret
NEW_SECRET=$(openssl rand -base64 32)
for WORKER in ai-growth-operator ai-sdr-operator ai-support-docs-operator \
              ai-finance-ops-assistant ai-research-market-intel \
              ai-qa-research-analyst founder-copilot-chamber \
              sovereign-ecosystem lane-eco-budget-control sovereign-cmd-center; do
  echo "$NEW_SECRET" | npx wrangler secret put TOWER_JWT_SECRET --name "$WORKER"
done
echo "JWT secret rotated for all services."
```

---

## 9. AUDIT TRAIL & EVIDENCE CHAIN

### 9.1. Evidence Storage Architecture

```
Worker Execution:
  1. Input prompt → SHA256 hash → store hash in D1
  2. Input raw → store in R2: evidence/{tenant_id}/{execution_id}/input.json
  3. Output draft → SHA256 hash → store hash in D1
  4. Output raw → store in R2: evidence/{tenant_id}/{execution_id}/output.json
  5. Tool calls → log array in D1 + R2 evidence
  6. Governance event → Queue/HTTP → Layer D (WORM, append-only)
```

### 9.2. Evidence Retention Schedule

| Data Type | Retention | Storage | Purge Method |
|---|---|---|---|
| Governance events | 2 tahun (WORM) | Layer D (D1) | Archive to R2 after 2y, delete D1 |
| Execution logs | 90 hari | Worker D1 | Cron purge daily at 02:00 UTC |
| R2 evidence (input/output) | 180 hari | R2 per-worker | Lifecycle rule auto-delete |
| Budget usage | 1 tahun | Layer A (D1) | Archive + purge annually |
| JWT replay cache | 5 menit | KV per-worker | TTL auto-expire |

---

## 10. CANON LAW SECURITY ENFORCEMENT TABLE

| Canon | Security Control | Automated? | Test Required? |
|---|---|---|---|
| #1 Human Layer 1 | `approval_required` default TRUE | ✅ Code | ✅ Unit test |
| #2 No Role Collapse | Tool allowlist per worker | ✅ Config | ✅ Unit test |
| #6 Layer Isolation | No cross-layer D1 access | ✅ Binding config | ✅ Code review |
| #8 Tenant Isolation | `tenant_id` in ALL queries | ✅ Middleware | ✅ Integration test |
| #10 No Secret Exposure | `.dev.vars` in .gitignore | ✅ Git hook | ✅ CI check |
| #12 Human Confirmation | External actions require approval | ✅ Code | ✅ E2E test |
| #17 Every Action Logs | Governance event emit | ✅ Code | ✅ Integration test |
| #19 Worker Not Standalone | JWT + caller validation | ✅ Middleware | ✅ Chaos test |

---

## 11. PENETRATION TEST SCHEDULE

| Fase | Scope | Method | Frequency |
|---|---|---|---|
| F2 (Jul–Sep 2026) | Self-test: Canon compliance audit | Manual + automated tests | Per sprint |
| F3 (Okt 2026–Jan 2027) | Internal pen test: JWT bypass, tenant escape | Founder + AI Dev | Quarterly |
| F4 (Feb–Jun 2027) | External pen test (before Ring 5 enterprise) | Third-party vendor | Semi-annually |
| F5+ | SOC 2 Type II preparation | External auditor | Annually |

---

## 12. COMPLIANCE CHECKLIST PER SPRINT

### Sprint Exit Security Checklist

- [ ] No secrets committed to git (`git diff --cached` clean)
- [ ] JWT validation active on all `/api/*` routes
- [ ] Canon #19 middleware deployed (caller allowlist)
- [ ] Tenant isolation verified (cross-tenant test fails with 403)
- [ ] Governance events emitted for all executions
- [ ] Budget enforcement tested (exceed → pause)
- [ ] `.dev.vars.example` updated (no real values)
- [ ] `npm audit` shows 0 critical vulnerabilities
- [ ] Error messages don't leak internal details to caller
- [ ] Rate limiting active (Cloudflare rules)

---

**Status Dokumen:** 🟡 DRAFT v1.0 · 25 April 2026
**Pre-condition:** ADR-016 Opsi A harus signed sebelum implementasi.
**Review next:** Sprint A1 kickoff (security baseline), Sprint A8 (hardening review).
**Dokumen ini:** `docs/ai-employee/DOC-18-SECURITY-COMPLIANCE-MATRIX.md` v1.0

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Security bukan fitur. Security adalah fondasi. Tidak ada deploy tanpa compliance checklist hijau.*
