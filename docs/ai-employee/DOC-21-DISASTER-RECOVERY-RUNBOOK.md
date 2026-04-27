# 🆘 DOC 21 — DISASTER RECOVERY RUNBOOK · 7 AI EMPLOYEE WORKERS

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Klasifikasi:** INTERNAL — FOUNDER LEVEL — CONFIDENTIAL
**Versi Dokumen:** 1.0 · 25 April 2026
**Basis:** DOC 16 Sprint A8 · DOC 18 §8 · DOC 20 §7

> *Prosedur pemulihan bencana: rollback deployment, data recovery, worker pause/resume, emergency kill switch, D1 backup, R2 restore, ledger integrity verification.*

---

## 📑 DAFTAR ISI

1. Disaster Scenarios & Classification
2. Emergency Kill Switch (All Workers)
3. Single Worker Rollback
4. D1 Database Recovery
5. R2 Evidence Recovery
6. Ledger Integrity Verification
7. JWT Secret Compromise Recovery
8. LLM Provider Outage Handling
9. Cloudflare Platform Outage
10. Post-Disaster Verification Checklist
11. RTO & RPO Targets

---

## 1. DISASTER SCENARIOS & CLASSIFICATION

| Scenario | Severity | RTO | RPO | Impact |
|---|---|---|---|---|
| Single worker crash | P1 | 15 min | 0 (stateless) | 1 worker down |
| All workers crash | P0 | 30 min | 0 | All AI operations halted |
| D1 database corruption | P0 | 1 jam | Last migration | Data loss possible |
| R2 evidence loss | P1 | 2 jam | Last upload | Audit trail gap |
| Ledger corruption (Layer D) | P0 | 2 jam | Last verified event | Compliance risk |
| JWT secret compromise | P0 | 15 min | N/A | Security breach |
| LLM provider outage (OpenAI) | P2 | 0 (failover) | N/A | Degraded quality |
| Cloudflare platform outage | P0 | Wait CF | N/A | Total outage |
| Cross-tenant data breach | P0 | 15 min | N/A | Legal + compliance |
| Accidental deployment (bad code) | P1 | 10 min | Last good deploy | Feature regression |

---

## 2. EMERGENCY KILL SWITCH (ALL WORKERS)

### 2.1. Immediate Pause All

```bash
#!/bin/bash
# emergency-pause-all.sh
# Run: bash emergency-pause-all.sh "reason for pause"

REASON="${1:-Emergency pause - no reason provided}"
EMERGENCY_JWT="${EMERGENCY_JWT_TOKEN}"  # Pre-generated, long-lived founder JWT

WORKERS=(
  "ai-growth-operator.pages.dev"
  "ai-sdr-operator.pages.dev"
  "ai-support-docs-operator.pages.dev"
  "ai-finance-ops-assistant.pages.dev"
  "ai-research-market-intel.pages.dev"
  "ai-qa-research-analyst.pages.dev"
  "founder-copilot-chamber.pages.dev"
)

echo "🚨 EMERGENCY PAUSE — Pausing all ${#WORKERS[@]} workers..."
echo "   Reason: ${REASON}"

for WORKER in "${WORKERS[@]}"; do
  echo "   Pausing ${WORKER}..."
  curl -sf -X POST "https://${WORKER}/api/v1/pause" \
    -H "Authorization: Bearer ${EMERGENCY_JWT}" \
    -H "Content-Type: application/json" \
    -d "{\"reason\":\"${REASON}\",\"emergency\":true}" \
    --max-time 10 &
done
wait

echo "✅ All workers paused."
echo "   To resume: bash emergency-resume-all.sh"
```

### 2.2. Resume All

```bash
#!/bin/bash
# emergency-resume-all.sh

for WORKER in ai-growth-operator ai-sdr-operator ai-support-docs-operator \
              ai-finance-ops-assistant ai-research-market-intel \
              ai-qa-research-analyst founder-copilot-chamber; do
  curl -sf -X POST "https://${WORKER}.pages.dev/api/v1/resume" \
    -H "Authorization: Bearer ${EMERGENCY_JWT}" \
    -H "Content-Type: application/json" \
    -d '{"confirmed_by":"founder"}' &
done
wait
echo "✅ All workers resumed."
```

---

## 3. SINGLE WORKER ROLLBACK

### 3.1. Rollback to Previous Deployment

```bash
# List recent deployments
npx wrangler pages deployment list --project-name ai-growth-operator

# Rollback to specific deployment
npx wrangler pages deployment rollback --project-name ai-growth-operator \
  --deployment-id <previous-deployment-id>

# Verify
curl https://ai-growth-operator.pages.dev/health
```

### 3.2. Rollback via Git

```bash
cd AI-Growth-Operator/

# Identify last known good commit
git log --oneline -10

# Revert to known good
git revert HEAD --no-edit
git push origin main

# GitHub Actions will auto-deploy
# Verify after ~2 min
curl https://ai-growth-operator.pages.dev/health
```

---

## 4. D1 DATABASE RECOVERY

### 4.1. Backup Strategy

```bash
# Daily automated backup (add to cron trigger per worker)
# Backup: export D1 to R2 as SQL dump

# Manual backup command
npx wrangler d1 export worker-growth-production --output=backup-$(date +%Y%m%d).sql

# For local D1
cp .wrangler/state/v3/d1/miniflare-D1DatabaseObject/*.sqlite \
   backups/worker-growth-$(date +%Y%m%d).sqlite
```

### 4.2. Recovery from Backup

```bash
# 1. Create new D1 database (if original corrupted beyond repair)
npx wrangler d1 create worker-growth-production-recovery

# 2. Apply migrations
npx wrangler d1 migrations apply worker-growth-production-recovery

# 3. Import backup data
npx wrangler d1 execute worker-growth-production-recovery \
  --file=backup-20260715.sql

# 4. Update wrangler.jsonc with new database_id
# 5. Redeploy worker
npm run deploy

# 6. Verify data integrity
npx wrangler d1 execute worker-growth-production-recovery \
  --command="SELECT COUNT(*) FROM worker_executions"
```

### 4.3. Point-in-Time Recovery (Fase 3+)

```
F3 strategy:
1. Enable Cloudflare D1 time-travel (built-in, up to 30 days)
2. npx wrangler d1 time-travel restore worker-growth-production \
     --timestamp="2026-07-15T10:00:00Z"
```

---

## 5. R2 EVIDENCE RECOVERY

### 5.1. R2 Object Listing

```bash
# List recent evidence objects
npx wrangler r2 object list ai-growth-operator-evidence \
  --prefix="evidence/tenant-abc/" --max-keys=100
```

### 5.2. Recovery if R2 Bucket Deleted

```bash
# R2 has no built-in undelete.
# Recovery depends on governance events referencing evidence URLs.

# 1. Query governance_events for evidence_url references
npx wrangler d1 execute sovereign-os-production \
  --command="SELECT evidence_url FROM governance_events WHERE evidence_url IS NOT NULL ORDER BY created_at DESC LIMIT 100"

# 2. If evidence was also stored in D1 execution logs:
npx wrangler d1 execute worker-growth-production \
  --command="SELECT id, evidence_r2_key, output_draft FROM worker_executions WHERE evidence_r2_key IS NOT NULL ORDER BY started_at DESC LIMIT 100"

# 3. Re-upload from D1 output_draft to new R2 bucket
# (manual script needed)
```

---

## 6. LEDGER INTEGRITY VERIFICATION

### 6.1. Chain Verification Script

```typescript
// Verify governance event chain integrity
async function verifyLedgerChain(env: Env, tenantId: string): Promise<{
  valid: boolean
  gaps: string[]
  orphans: string[]
}> {
  const events = await env.DB.prepare(
    `SELECT id, event_id, parent_event_id, input_hash, output_hash, created_at
     FROM governance_events
     WHERE tenant_id = ?
     ORDER BY created_at ASC`
  ).bind(tenantId).all()

  const gaps: string[] = []
  const orphans: string[] = []
  const eventMap = new Map(events.results.map(e => [e.event_id, e]))

  for (const event of events.results) {
    // Check parent exists (except first event)
    if (event.parent_event_id && !eventMap.has(event.parent_event_id)) {
      orphans.push(`Event ${event.event_id} references missing parent ${event.parent_event_id}`)
    }
  }

  // Check for time gaps > 24h (suspicious)
  for (let i = 1; i < events.results.length; i++) {
    const prev = new Date(events.results[i - 1].created_at).getTime()
    const curr = new Date(events.results[i].created_at).getTime()
    if (curr - prev > 86400000) {  // > 24h gap
      gaps.push(`Gap: ${events.results[i - 1].event_id} → ${events.results[i].event_id} (${Math.round((curr - prev) / 3600000)}h)`)
    }
  }

  return {
    valid: gaps.length === 0 && orphans.length === 0,
    gaps,
    orphans,
  }
}
```

### 6.2. WORM Verification

```sql
-- Verify WORM trigger is active: attempt UPDATE should fail
UPDATE governance_events SET event_type = 'tampered' WHERE id = 1;
-- Expected: TRIGGER prevents this → error

-- Verify no deletions possible
DELETE FROM governance_events WHERE id = 1;
-- Expected: TRIGGER prevents this → error
```

---

## 7. JWT SECRET COMPROMISE RECOVERY

**Response time target: 15 menit**

```bash
# STEP 1 (0-5 min): Pause all workers
bash emergency-pause-all.sh "JWT secret compromise detected"

# STEP 2 (5-10 min): Rotate ALL JWT secrets
NEW_TOWER=$(openssl rand -base64 32)
NEW_LAYER_A=$(openssl rand -base64 32)

# Set new secrets
for SERVICE in ai-growth-operator ai-sdr-operator ai-support-docs-operator \
               ai-finance-ops-assistant ai-research-market-intel \
               ai-qa-research-analyst founder-copilot-chamber \
               sovereign-ecosystem lane-eco-budget-control sovereign-cmd-center; do
  echo "$NEW_TOWER" | npx wrangler secret put TOWER_JWT_SECRET --name "$SERVICE"
  echo "$NEW_LAYER_A" | npx wrangler secret put LAYER_A_JWT_SECRET --name "$SERVICE"
done

# STEP 3 (10-12 min): Clear KV replay caches
# (Expired JWTs with old secret will auto-fail verification)

# STEP 4 (12-15 min): Resume workers
bash emergency-resume-all.sh

# STEP 5: Verify
for WORKER in ai-growth-operator ai-sdr-operator ai-support-docs-operator \
              ai-finance-ops-assistant ai-research-market-intel \
              ai-qa-research-analyst founder-copilot-chamber; do
  STATUS=$(curl -s -o /dev/null -w "%{http_code}" "https://${WORKER}.pages.dev/health")
  echo "${WORKER}: ${STATUS}"
done

# STEP 6: Log incident to governance ledger
# STEP 7: Begin post-mortem within 24h
```

---

## 8. LLM PROVIDER OUTAGE HANDLING

### 8.1. Fallback Strategy

| Primary | Fallback | Trigger | Impact |
|---|---|---|---|
| OpenAI gpt-4o-mini | Anthropic Claude Haiku | 3 consecutive timeouts | Quality may differ |
| OpenAI gpt-4o | Anthropic Claude Sonnet | 3 consecutive timeouts | Cost may increase |
| Serper API | DuckDuckGo (free) | API returns 5xx | Fewer results |

### 8.2. Fallback Code Pattern

```typescript
async function callLLM(prompt: string, env: Env): Promise<string> {
  try {
    return await callOpenAI(prompt, env.OPENAI_API_KEY, env.DEFAULT_LLM_MODEL)
  } catch (e) {
    // Log fallback event
    console.warn('OpenAI failed, falling back to Anthropic')
    try {
      return await callAnthropic(prompt, env.ANTHROPIC_API_KEY)
    } catch (e2) {
      // Both failed — return error, don't fabricate response
      throw new Error('WORKER_LLM_ERROR: All providers unavailable')
    }
  }
}
```

---

## 9. POST-DISASTER VERIFICATION CHECKLIST

### After ANY disaster recovery:

- [ ] All 7 workers return `/health` 200
- [ ] Governance event chain verified (§6.1 script passes)
- [ ] Budget tracking accurate (daily totals match)
- [ ] No pending approvals lost (approval_queue intact)
- [ ] JWT auth working (test with valid + invalid JWT)
- [ ] Canon #19 enforced (test with unauthorized caller → 403)
- [ ] Recent executions retrievable (last 10 per worker)
- [ ] Evidence in R2 accessible (spot check 3 random)
- [ ] Founder notification working (test push)
- [ ] Incident logged in governance ledger

---

## 10. RTO & RPO TARGETS

| Metric | F2 Target | F3 Target | F4+ Target |
|---|---|---|---|
| **RTO (Recovery Time)** | 30 min | 15 min | 5 min |
| **RPO (Recovery Point)** | Last deployment | Last 1h | Last 15 min |
| **Backup frequency** | Daily manual | Daily automated | Hourly + D1 time-travel |
| **Test frequency** | Per sprint (monthly) | Monthly | Quarterly (formal) |

---

**Status Dokumen:** 🟡 DRAFT v1.0 · 25 April 2026
**Dokumen ini:** `docs/ai-employee/DOC-21-DISASTER-RECOVERY-RUNBOOK.md` v1.0

---

> *"Bukan pedagang. Bukan pengguna AI. Sovereign Engineer."*
> *— Kesiapan bukan paranoia. Kesiapan adalah profesionalisme.*
