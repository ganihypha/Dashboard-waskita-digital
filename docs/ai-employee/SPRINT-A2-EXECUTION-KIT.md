# 🚀 SPRINT A2 EXECUTION KIT — W1 AI-GROWTH-OPERATOR MVP

**PT Waskita Cakrawarti Digital · Sovereign Workforce OS**
**Tujuan:** Kit siap eksekusi untuk implement W1 AI-Growth-Operator MVP — reference implementation untuk 6 worker lainnya.
**Pre-condition:** Sprint A1 selesai (7 repo scaffolded, @sovereign/worker-contracts published, /health 200).
**Durasi:** 2 minggu · ~55 jam AI Dev · ~5 jam Founder review
**Versi:** 1.0 · 25 April 2026

> *Jika Sprint A1 BELUM selesai → STOP. Kembali ke SPRINT-A1-EXECUTION-KIT.md.*

---

## ⚡ CHECKLIST PRE-FLIGHT (5 MENIT)

- [ ] Sprint A1 done: all 7 repos have initial commits
- [ ] `curl http://localhost:3001/health` returns 200 (W1 scaffold)
- [ ] `@sovereign/worker-contracts` v0.1.0 installed in W1
- [ ] D1 `worker-growth-production` created + migrations applied locally
- [ ] `.dev.vars` configured with OPENAI_API_KEY + TOWER_JWT_SECRET

---

## 📋 SPRINT A2 SCOPE (2 MINGGU)

| Task | Waktu | Priority |
|---|---|---|
| A2.1 LLM Router (OpenAI + Anthropic adapter) | 6h | P0 |
| A2.2 Tool implementations (web_search, seo_check, image_prompt_gen) | 8h | P0 |
| A2.3 Tool registry + allowlist enforcement | 3h | P0 |
| A2.4 JWT auth middleware | 3h | P0 |
| A2.5 Canon rules middleware (#8, #12, #17, #19) | 4h | P0 |
| A2.6 Governance ledger emission | 4h | P0 |
| A2.7 Execute handler (main business logic) | 8h | P0 |
| A2.8 Budget tracking + enforcement | 3h | P1 |
| A2.9 Approval queue (create + approve/reject flow) | 4h | P1 |
| A2.10 Unit tests (≥70% coverage) | 6h | P0 |
| A2.11 Integration test (Lane-eco → W1 → Ledger) | 6h | P1 |
| A2.12 Deploy to production + verify | 2h | P0 |
| **TOTAL** | **~57h** | |

---

## TASK A2.1 — LLM ROUTER

```typescript
// src/llm/router.ts
interface LLMResponse {
  content: string
  model: string
  tokens_in: number
  tokens_out: number
  cost_usd: number
}

export async function callLLM(
  systemPrompt: string,
  userPrompt: string,
  env: { OPENAI_API_KEY: string; ANTHROPIC_API_KEY?: string; DEFAULT_LLM_MODEL: string }
): Promise<LLMResponse> {
  const model = env.DEFAULT_LLM_MODEL || 'gpt-4o-mini'

  if (model.startsWith('gpt-') || model.startsWith('o')) {
    return callOpenAI(systemPrompt, userPrompt, env.OPENAI_API_KEY, model)
  } else if (model.startsWith('claude-')) {
    return callAnthropic(systemPrompt, userPrompt, env.ANTHROPIC_API_KEY!, model)
  }

  throw new Error(`Unsupported model: ${model}`)
}

async function callOpenAI(system: string, user: string, apiKey: string, model: string): Promise<LLMResponse> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      max_tokens: 4096,
      temperature: 0.7,
    }),
  })

  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`)

  const data: any = await res.json()
  const usage = data.usage || {}

  // Cost calculation (gpt-4o-mini: $0.15/1M in, $0.60/1M out)
  const costIn = (usage.prompt_tokens || 0) * 0.00000015
  const costOut = (usage.completion_tokens || 0) * 0.0000006

  return {
    content: data.choices?.[0]?.message?.content || '',
    model,
    tokens_in: usage.prompt_tokens || 0,
    tokens_out: usage.completion_tokens || 0,
    cost_usd: costIn + costOut,
  }
}
```

---

## TASK A2.2 — TOOL IMPLEMENTATIONS

### web_search.ts

```typescript
// src/agent/tools/web-search.ts
export async function webSearch(query: string, maxResults: number, apiKey: string): Promise<SearchResult[]> {
  const res = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: {
      'X-API-KEY': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ q: query, num: maxResults }),
  })

  if (!res.ok) throw new Error(`Serper ${res.status}`)

  const data: any = await res.json()
  return (data.organic || []).map((r: any) => ({
    title: r.title,
    url: r.link,
    snippet: r.snippet,
  }))
}

interface SearchResult {
  title: string
  url: string
  snippet: string
}
```

### seo_check.ts

```typescript
// src/agent/tools/seo-check.ts
export function seoCheck(content: string, targetKeywords: string[]): SEOScore {
  const wordCount = content.split(/\s+/).length
  const keywordDensity = targetKeywords.reduce((acc, kw) => {
    const regex = new RegExp(kw, 'gi')
    const matches = content.match(regex) || []
    return acc + matches.length
  }, 0) / wordCount * 100

  const hasH1 = /^#\s/m.test(content)
  const hasH2 = /^##\s/m.test(content)
  const hasMetaTitle = content.length > 0 // simplified
  const readabilityScore = Math.min(100, Math.max(0,
    100 - (wordCount > 2000 ? 20 : 0) - (keywordDensity > 5 ? 15 : 0) - (!hasH2 ? 10 : 0)
  ))

  return {
    word_count: wordCount,
    keyword_density_pct: Math.round(keywordDensity * 100) / 100,
    has_h1: hasH1,
    has_h2: hasH2,
    readability_score: readabilityScore,
    overall_score: Math.round((readabilityScore + (hasH1 ? 10 : 0) + (hasH2 ? 10 : 0) + Math.min(keywordDensity * 10, 20)) / 1.4),
  }
}

interface SEOScore {
  word_count: number
  keyword_density_pct: number
  has_h1: boolean
  has_h2: boolean
  readability_score: number
  overall_score: number
}
```

---

## TASK A2.7 — EXECUTE HANDLER (MAIN LOGIC)

```typescript
// src/routes/execute.ts (simplified)
import { Hono } from 'hono'
import { callLLM } from '../llm/router'
import { buildW1SystemPrompt } from '../agent/prompts/system'
import { webSearch } from '../agent/tools/web-search'
import { seoCheck } from '../agent/tools/seo-check'

export const executeRoute = new Hono()

executeRoute.post('/', async (c) => {
  const startTime = performance.now()
  const body = await c.req.json()

  // 1. Extract from validated JWT (set by middleware)
  const tenantId = c.get('tenant_id')
  const roleId = c.get('role_id')

  // 2. Budget check (in-flight)
  const budgetRemaining = await checkBudget(c.env, roleId, tenantId)
  if (budgetRemaining.daily_remaining_usd <= 0) {
    return c.json({ error: { code: 'WORKER_BUDGET_EXCEEDED', retryable: false } }, 429)
  }

  // 3. Build system prompt
  const systemPrompt = buildW1SystemPrompt(body.payload)

  // 4. Execute tools based on task_type
  let toolResults: string[] = []
  const toolCalls: any[] = []

  if (body.payload.task_type === 'blog_draft' && body.payload.seo_keywords) {
    const searchResults = await webSearch(body.payload.seo_keywords.join(' '), 5, c.env.SERPER_API_KEY)
    toolResults.push(`Research: ${searchResults.map(r => `${r.title}: ${r.snippet}`).join('\n')}`)
    toolCalls.push({ tool: 'web_search', cost_usd: 0.01, output_summary: `${searchResults.length} results` })
  }

  // 5. Call LLM
  const userPrompt = `Task: ${body.payload.task_type}\nBrief: ${body.payload.topic || body.payload.brief}\nContext:\n${toolResults.join('\n')}`

  const llmResult = await callLLM(systemPrompt, userPrompt, c.env)
  toolCalls.push({ tool: 'llm_call', cost_usd: llmResult.cost_usd, output_summary: `${llmResult.tokens_out} tokens` })

  // 6. SEO check
  const seo = seoCheck(llmResult.content, body.payload.seo_keywords || [])

  // 7. Store evidence in R2
  const evidenceKey = `evidence/${tenantId}/${body.request_id}/output.json`
  await c.env.R2.put(evidenceKey, JSON.stringify({ output: llmResult.content, seo }))

  // 8. Emit governance event
  const eventId = crypto.randomUUID()
  await emitGovernanceEvent(c.env, {
    event_id: eventId,
    tenant_id: tenantId,
    event_type: 'agent_action',
    actor: `ai:${roleId}`,
    tool_used: 'llm_call',
    cost_usd: llmResult.cost_usd + 0.01, // LLM + search
    evidence_url: `r2://${evidenceKey}`,
    related_ticket_id: body.ticket_id,
    payload_summary: { task_type: body.payload.task_type, tokens: llmResult.tokens_out },
  })

  // 9. Update budget
  await updateBudget(c.env, roleId, tenantId, llmResult.cost_usd + 0.01, llmResult.tokens_in, llmResult.tokens_out)

  // 10. Store execution in D1
  const duration = Math.round(performance.now() - startTime)

  // 11. Return response
  return c.json({
    request_id: body.request_id,
    status: 'awaiting_approval',
    result: {
      output: llmResult.content,
      output_hash: await sha256(llmResult.content),
      evidence_url: `r2://${evidenceKey}`,
      cost_usd: llmResult.cost_usd + 0.01,
      tokens_in: llmResult.tokens_in,
      tokens_out: llmResult.tokens_out,
      tool_calls: toolCalls,
      seo_metadata: seo,
    },
    approval_required: true,
    ledger_event_ids: [eventId],
  })
})
```

---

## TASK A2.10 — UNIT TEST EXAMPLES

```typescript
// test/canon.test.ts
import { describe, it, expect } from 'vitest'
import { checkCanon19 } from '../src/canon/rules'

describe('Canon #19 Enforcement', () => {
  it('rejects missing caller header', () => {
    expect(checkCanon19(undefined, '3')).toContain('Missing x-caller-repo')
  })

  it('rejects unauthorized caller', () => {
    expect(checkCanon19('unknown-repo', '3')).toContain('Unauthorized caller')
  })

  it('accepts sovereign-ecosystem', () => {
    expect(checkCanon19('sovereign-ecosystem', '3')).toBeNull()
  })

  it('rejects Ring 1 execution', () => {
    expect(checkCanon19('sovereign-ecosystem', '1')).toContain('Ring 1')
  })
})
```

---

## ✅ SPRINT A2 DONE CRITERIA

- [ ] `POST /api/v1/execute` returns valid WorkerResponse with draft content
- [ ] Governance event emitted for every execution (check Layer D)
- [ ] Budget tracking: daily cost updates after each execution
- [ ] Approval flow: `awaiting_approval` → `POST /approve` → `done`
- [ ] Canon #19: unauthorized caller → 403
- [ ] Canon #8: tenant mismatch → 403
- [ ] Canon #17: ledger event emitted (≥1 per execution)
- [ ] Unit tests ≥70% coverage
- [ ] Integration test: Lane-eco → W1 → Ledger passes
- [ ] Deployed to production: `curl https://ai-growth-operator.pages.dev/health` → 200
- [ ] README updated with API contract

---

**Status:** 🔴 AWAITING SPRINT A1 COMPLETION
**Dokumen ini:** `docs/ai-employee/SPRINT-A2-EXECUTION-KIT.md` v1.0

> *"W1 Growth adalah template. Dapatkan W1 benar, 6 lainnya ikut."*
