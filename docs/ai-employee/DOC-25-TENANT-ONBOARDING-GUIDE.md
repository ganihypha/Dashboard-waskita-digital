# 🚀 DOC 25 — TENANT ONBOARDING GUIDE · RING 3/4/5 AI WORKERS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi:** 1.0 · 26 April 2026 · Session 5
**Basis:** DOC 05 Offering Ring · DOC 14 Sales Playbook · DOC 15 §7 · DOC 16 Sprint A2+

> *Step-by-step onboarding checklist untuk aktivasi AI workers per tenant baru: provisioning, configuration, testing, go-live — dari sign contract sampai first AI output.*

---

## 📑 DAFTAR ISI

1. Onboarding Overview (5-Phase)
2. Phase 0: Contract & Payment
3. Phase 1: Tenant Provisioning
4. Phase 2: Worker Configuration
5. Phase 3: Acceptance Testing
6. Phase 4: Go-Live & Monitoring
7. Per-Ring Onboarding Matrix
8. Onboarding Timeline
9. Checklist Templates
10. Troubleshooting Common Issues

---

## 1. ONBOARDING OVERVIEW (5-PHASE)

```
┌─────┐    ┌────────────┐    ┌──────────────┐    ┌──────────┐    ┌──────────┐
│ P0  │───▶│    P1      │───▶│     P2       │───▶│   P3     │───▶│   P4     │
│Sign │    │ Provision  │    │  Configure   │    │  Test    │    │ Go-Live  │
│(1d) │    │   (2h)     │    │    (4h)      │    │  (2h)    │    │ Monitor  │
└─────┘    └────────────┘    └──────────────┘    └──────────┘    └──────────┘
```

**Total time:** ~1-2 hari kerja (P0-P4).

---

## 2. PHASE 0: CONTRACT & PAYMENT

### 2.1. Checklist

- [ ] **P0.1** Contract signed (Ring 3/4/5 sesuai DOC 14 SKU)
- [ ] **P0.2** Setup fee received (Rp 25/50/150 jt)
- [ ] **P0.3** Tenant ID generated (`tenant-<company>-<random>`)
- [ ] **P0.4** Contact persons collected (founder/admin/PIC)
- [ ] **P0.5** Onboarding kickoff meeting scheduled

### 2.2. Deliverables

| Deliverable | To Whom |
|---|---|
| Welcome email with timeline | Client PIC |
| Internal onboarding ticket created | Founder (Lane-eco) |
| Tenant record in D1 `tenants` table | System |

---

## 3. PHASE 1: TENANT PROVISIONING

### 3.1. Technical Provisioning

```bash
# 1. Create tenant record
npx wrangler d1 execute lane-eco-production --command="
INSERT INTO tenants (id, name, ring, status, created_at)
VALUES ('tenant-acme-abc', 'PT Acme Indonesia', 3, 'provisioning', datetime('now'));
"

# 2. Create AI role assignments per Ring
# Ring 3: W1 + W2 + W3
npx wrangler d1 execute lane-eco-production --command="
INSERT INTO ai_role_assignments (tenant_id, role_id, budget_daily_usd, budget_monthly_usd, status)
VALUES
  ('tenant-acme-abc', 'ai-growth-op-v1', 3.0, 90.0, 'active'),
  ('tenant-acme-abc', 'ai-sdr-op-v1', 3.0, 90.0, 'active'),
  ('tenant-acme-abc', 'ai-support-op-v1', 1.5, 45.0, 'active');
"

# 3. Generate tenant-scoped JWT signing key
openssl rand -base64 32 > /tmp/jwt-tenant-acme.key
# Store in wrangler secrets for relevant workers
```

### 3.2. Provisioning Checklist

- [ ] **P1.1** Tenant record created in Lane-eco D1
- [ ] **P1.2** AI role assignments configured (per Ring)
- [ ] **P1.3** JWT signing key generated & stored
- [ ] **P1.4** Budget limits set per role
- [ ] **P1.5** Governance event test: `tenant_provisioned` emitted
- [ ] **P1.6** Worker health check passes (all assigned workers)

---

## 4. PHASE 2: WORKER CONFIGURATION

### 4.1. Per-Worker Setup

| Worker | Configuration Items |
|---|---|
| **W1 Growth** | Brand voice brief, target keywords, content calendar, SEO preferences |
| **W2 SDR** | ICP definition, outreach templates, CRM integration config, prospect list |
| **W3 Support** | FAQ knowledge base, escalation rules, CSAT survey template, SLA config |
| **W4 Finance** | Invoice template, payment terms, tax config, bank details for reminders |
| **W5 Research** | Watch list (competitors), keywords, industry sector, digest preferences |
| **W6 QA** | GitHub repo access (read-only), Sentry project, alert channel |
| **W7 Copilot** | Founder preferences (briefing time, notification channel, timezone) |

### 4.2. Configuration Procedure

```typescript
// API call to configure worker for tenant
POST /api/v1/configure
Authorization: Bearer <admin-jwt>
Content-Type: application/json

{
  "tenant_id": "tenant-acme-abc",
  "role_id": "ai-growth-op-v1",
  "config": {
    "brand_voice": "Professional, friendly, Indonesian + English mix",
    "target_keywords": ["AI governance", "sovereign OS", "workforce automation"],
    "content_types": ["blog_draft", "email_nurture", "seo_cluster"],
    "output_format": "markdown",
    "seo_target_score": 75
  }
}
```

---

## 5. PHASE 3: ACCEPTANCE TESTING

### 5.1. Test Execution

Untuk setiap worker yang diaktifkan, jalankan minimal 1 test execution:

```bash
# Test W1 Growth
curl -X POST https://ai-growth-operator.pages.dev/v1/execute \
  -H "Authorization: Bearer $TEST_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "request_id": "test-001",
    "tenant_id": "tenant-acme-abc",
    "ticket_id": "onboarding-test-w1",
    "role_id": "ai-growth-op-v1",
    "action": "execute",
    "payload": {
      "task_type": "blog_draft",
      "brief": "Write a 500-word blog about AI governance in Indonesia",
      "seo_keywords": ["AI governance", "Indonesia"]
    },
    "budget_context": { "daily_remaining_usd": 3.0, "monthly_remaining_usd": 90.0 }
  }'
```

### 5.2. Acceptance Criteria

| Check | Expected | Status |
|---|---|---|
| Worker returns 200 | ✅ | [ ] |
| Output content quality acceptable | ✅ (founder review) | [ ] |
| Governance event emitted | ✅ (check Layer D) | [ ] |
| Budget tracked correctly | ✅ (check budget_usage) | [ ] |
| Tenant isolation verified | ✅ (other tenant can't read) | [ ] |
| Canon #19 enforced | ✅ (unauthenticated → 401) | [ ] |

---

## 6. PHASE 4: GO-LIVE & MONITORING

### 6.1. Go-Live Checklist

- [ ] **P4.1** All acceptance tests passed
- [ ] **P4.2** Client PIC notified ("AI workers active")
- [ ] **P4.3** Tenant status updated to `active`
- [ ] **P4.4** Monitoring dashboard configured
- [ ] **P4.5** First real ticket dispatched
- [ ] **P4.6** Week 1 check-in meeting scheduled

### 6.2. Week 1 Monitoring

| Day | Check |
|---|---|
| Day 1 | Verify first 3 executions successful |
| Day 3 | Review budget usage (should be < 50%) |
| Day 5 | Client feedback call (15 min) |
| Day 7 | Week 1 report: KPIs, cost, satisfaction |

---

## 7. PER-RING ONBOARDING MATRIX

| Step | Ring 3 | Ring 4 | Ring 5 |
|---|---|---|---|
| Workers activated | W1, W2, W3 | W1-W3, W5, W7 | All 7 |
| Config items | ~15 | ~25 | ~40 |
| Test executions | 3 | 5 | 7 |
| Onboarding time | 1 hari | 1.5 hari | 2 hari |
| Founder involvement | 2h | 3h | 5h |

---

## 8. ONBOARDING TIMELINE

```
Day 0: Contract signed + payment received
Day 0: Tenant provisioning (Phase 1) — 2h
Day 0: Worker configuration (Phase 2) — 4h
Day 1: Acceptance testing (Phase 3) — 2h
Day 1: Go-live (Phase 4) — 1h
Day 7: Week 1 review meeting
Day 30: Month 1 KPI review + first invoice
```

---

## 9. TROUBLESHOOTING COMMON ISSUES

| Issue | Cause | Solution |
|---|---|---|
| Worker returns 401 | JWT expired or invalid | Regenerate JWT, check signing key |
| Worker returns 403 | Canon #19 — unauthorized caller | Verify JWT `iss` matches allowed callers |
| Worker returns 429 | Budget exceeded | Wait for daily reset or increase budget |
| Output quality low | Insufficient brand brief | Update configuration with more detailed brief |
| No governance events | Ledger emission failed | Check SOP /health, verify GOVERNANCE_QUEUE |
| Slow response (>30s) | LLM timeout | Check LLM provider status, verify model config |

---

**Status:** 🆕 v1.0 · 26 April 2026 · Session 5
**Dokumen ini:** `docs/ai-employee/DOC-25-TENANT-ONBOARDING-GUIDE.md`

---

> *"Onboarding bukan formalitas. Onboarding adalah first impression Canon Laws in action."*
