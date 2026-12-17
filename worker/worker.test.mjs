import { afterEach, describe, expect, it, vi } from 'vitest'
import { PersonalBudget as TutorBudget, handleTutorRequest, HOURLY_LIMIT, DAILY_LIMIT } from './handler.mjs'

const origin = 'https://tinapaaay.github.io'
const code = 'test-only-access-code-which-is-at-least-32-characters'
const body = {
  settings: { mode: 'roleplay', focus: '', agentRole: '부동산 직원', learnerGoal: '저렴한 원룸 찾기' },
  context: { chapterNumber: 16, title: '집 구하기', vocabulary: ['월세'], grammar: [] }, turns: [], message: null,
}
const reply = { replyKo: '어서 오세요. 어떤 집을 찾으세요?', explanationEn: null, correction: null }
function fixture() {
  const reserve = vi.fn(async (...args) => {
    const result = await answer(JSON.parse(args[1].body), { apiKey: env.GEMINI_API_KEY, model: env.GEMINI_MODEL, freeTierConfirmed: true })
    return Response.json(result)
  })
  const answer = vi.fn(async () => reply)
  const env = { ALLOWED_ORIGIN: origin, GEMINI_API_KEY: 'test-only-gemini-key', GEMINI_MODEL: 'gemini-3.5-flash-lite', GEMINI_FREE_TIER_CONFIRMED: 'true', TUTOR_ACCESS_CODE: code,
    TUTOR_LIMITS: { idFromName: (name) => name, get: () => ({ fetch: reserve }) } }
  const request = (options = {}) => new Request('https://tutor.example/api/tutor', {
    method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', Authorization: `Bearer ${code}`, ...options.headers }, body: JSON.stringify(options.body ?? body),
  })
  return { env, reserve, answer, request }
}
afterEach(() => vi.useRealTimers())

describe('hosted personal tutor', () => {
  it('permits the Pages CORS preflight without using quota or calling Gemini', async () => {
    const f = fixture()
    const res = await handleTutorRequest(new Request('https://tutor.example/api/tutor', { method: 'OPTIONS', headers: { Origin: origin } }), f.env, f.answer)
    expect(res.status).toBe(204)
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe(origin)
    expect(res.headers.get('Access-Control-Allow-Headers')).toContain('Authorization')
    expect(f.reserve).not.toHaveBeenCalled()
    expect(f.answer).not.toHaveBeenCalled()
  })

  it('requires the personal code even when an attacker spoofs the website origin', async () => {
    const f = fixture()
    for (const auth of ['', 'Bearer incorrect-code']) {
      const res = await handleTutorRequest(f.request({ headers: { Authorization: auth } }), f.env, f.answer)
      expect(res.status).toBe(401)
    }
    const otherOrigin = await handleTutorRequest(f.request({ headers: { Origin: 'https://other.example' } }), f.env, f.answer)
    expect(otherOrigin.status).toBe(403)
    expect(otherOrigin.headers.has('Access-Control-Allow-Origin')).toBe(false)
    expect(f.reserve).not.toHaveBeenCalled()
    expect(f.answer).not.toHaveBeenCalled()
  })

  it('reserves quota before forwarding a valid request, and never returns the provider or access keys', async () => {
    const f = fixture()
    const res = await handleTutorRequest(f.request(), f.env, f.answer)
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual(reply)
    expect(f.answer).toHaveBeenCalledWith(body, { apiKey: f.env.GEMINI_API_KEY, model: f.env.GEMINI_MODEL, freeTierConfirmed: true })
    expect(f.reserve.mock.invocationCallOrder[0]).toBeLessThan(f.answer.mock.invocationCallOrder[0])
    const health = await handleTutorRequest(new Request('https://tutor.example/api/tutor/health'), f.env, f.answer)
    const text = await health.text()
    expect(JSON.parse(text)).toEqual({ configured: true, provider: 'gemini' })
    expect(text).not.toContain(code)
    expect(text).not.toContain(f.env.GEMINI_API_KEY)
  })

  it('fails closed on incomplete configuration, exhausted quota, or durable counter failure', async () => {
    const f = fixture()
    const unconfigured = await handleTutorRequest(f.request(), { ...f.env, GEMINI_FREE_TIER_CONFIRMED: 'false' }, f.answer)
    expect(unconfigured.status).toBe(503)
    expect(f.reserve).not.toHaveBeenCalled()
    f.reserve.mockResolvedValueOnce(Response.json({ error: 'Personal tutor limit reached.' }, { status: 429 }))
    expect((await handleTutorRequest(f.request(), f.env, f.answer)).status).toBe(429)
    f.reserve.mockRejectedValueOnce(new Error('storage details'))
    const unavailable = await handleTutorRequest(f.request(), f.env, f.answer)
    expect(unavailable.status).toBe(503)
    expect(await unavailable.text()).not.toContain('storage details')
    expect(f.answer).not.toHaveBeenCalled()
  })

  it('rejects malformed or oversized conversations without consuming the personal quota', async () => {
    const f = fixture()
    expect((await handleTutorRequest(f.request({ body: {} }), f.env, f.answer)).status).toBe(400)
    expect((await handleTutorRequest(f.request({ body: { ...body, message: '가'.repeat(30000) } }), f.env, f.answer)).status).toBe(413)
    expect((await handleTutorRequest(f.request({ headers: { 'Idempotency-Key': 'not-a-uuid' } }), f.env)).status).toBe(400)
    expect(f.reserve).not.toHaveBeenCalled()
    expect(f.answer).not.toHaveBeenCalled()
  })
})

function durableStorage() {
  const data = new Map()
  let queue = Promise.resolve()
  const tx = { get: async (key) => structuredClone(data.get(key)), put: async (key, value) => { data.set(key, structuredClone(value)) } }
  let alarm = null
  return { ...tx, delete: async (key) => data.delete(key), list: async ({ prefix }) => new Map([...data].filter(([key]) => key.startsWith(prefix))), getAlarm: async () => alarm, setAlarm: async (value) => { alarm = value }, transaction: (fn) => {
    const result = queue.then(() => fn(tx))
    queue = result.catch(() => {})
    return result
  } }
}

describe('persistent personal budget', () => {
  it('serializes simultaneous reservations, survives a new instance, and resets only at UTC boundaries', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-11-30T10:00:00Z'))
    const ctx = { storage: durableStorage() }
    const reserve = (instance) => instance.fetch(new Request('https://budget/reserve', { method: 'POST' }))
    const first = new TutorBudget(ctx)
    const responses = await Promise.all(Array.from({ length: HOURLY_LIMIT + 5 }, () => reserve(first)))
    expect(responses.filter((r) => r.status === 204)).toHaveLength(HOURLY_LIMIT)
    expect((await reserve(new TutorBudget(ctx))).status).toBe(429)
    for (let i = 1; i < DAILY_LIMIT / HOURLY_LIMIT; i++) {
      vi.setSystemTime(new Date(`2026-11-30T${10 + i}:00:00Z`))
      for (let j = 0; j < HOURLY_LIMIT; j++) expect((await reserve(new TutorBudget(ctx))).status).toBe(204)
    }
    vi.setSystemTime(new Date('2026-11-30T20:00:00Z'))
    expect((await reserve(new TutorBudget(ctx))).status).toBe(429)
    vi.setSystemTime(new Date('2026-12-01T00:00:00Z'))
    expect((await reserve(new TutorBudget(ctx))).status).toBe(204)
  })
})

describe('access code comparison', () => {
  it('accepts only the exact code, including one that differs in its last character or length', async () => {
    const { sameSecret } = await import('./handler.mjs')
    expect(sameSecret(`Bearer ${code}`, `Bearer ${code}`)).toBe(true)
    expect(sameSecret(`Bearer ${code.slice(0, -1)}x`, `Bearer ${code}`)).toBe(false)
    expect(sameSecret(`Bearer ${code}x`, `Bearer ${code}`)).toBe(false)
    expect(sameSecret('', `Bearer ${code}`)).toBe(false)
  })
})


describe('durable reply recovery', () => {
  const id = '118b6962-7c45-47ec-ade0-9a095797c121'
  const send = (instance, payload = body, key = id) => instance.fetch(new Request('https://budget/reply', {
    method: 'POST', headers: { 'Idempotency-Key': key }, body: JSON.stringify(payload),
  }))

  it('coalesces simultaneous retries, replays after restart, and charges quota only once', async () => {
    const f = fixture()
    const ctx = { storage: durableStorage() }
    const answer = vi.fn(async () => reply)
    const first = new TutorBudget(ctx, f.env, answer)
    const results = await Promise.all([send(first), send(first)])
    for (const result of results) expect(await result.json()).toEqual(reply)
    const restarted = new TutorBudget(ctx, f.env, answer)
    expect(await (await send(restarted)).json()).toEqual(reply)
    expect(answer).toHaveBeenCalledTimes(1)
    expect((await ctx.storage.get('budget')).daily).toBe(1)
    expect((await send(restarted, { ...body, context: { ...body.context, title: '다른 제목' } })).status).toBe(409)
    expect(answer).toHaveBeenCalledTimes(1)
    // Cache contains a fingerprint and the AI response, never the request conversation or key.
    const cache = JSON.stringify(await ctx.storage.get(`reply:${id}`))
    expect(cache).not.toContain('저렴한 원룸 찾기')
    expect(cache).not.toContain(code)
    expect(cache).not.toContain(f.env.GEMINI_API_KEY)
  })

  it('fails closed on an interrupted call and removes expired replies by alarm', async () => {
    vi.useFakeTimers()
    const f = fixture()
    const ctx = { storage: durableStorage() }
    const answer = vi.fn(async () => reply)
    const first = new TutorBudget(ctx, f.env, answer)
    await send(first)
    const stored = await ctx.storage.get(`reply:${id}`)
    const { reply: _completed, ...pending } = stored
    await ctx.storage.put(`reply:${id}`, pending)
    const restarted = new TutorBudget(ctx, f.env, answer)
    expect((await send(restarted)).status).toBe(409)
    expect(answer).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(15 * 60 * 1000)
    await restarted.alarm()
    expect(await ctx.storage.get(`reply:${id}`)).toBeUndefined()
    expect((await send(restarted)).status).toBe(200)
    expect(answer).toHaveBeenCalledTimes(2)
  })

  it('returns a cached success even after the shared hourly allowance is exhausted', async () => {
    const f = fixture()
    const ctx = { storage: durableStorage() }
    const answer = vi.fn(async () => reply)
    const instance = new TutorBudget(ctx, f.env, answer)
    await send(instance)
    const budget = await ctx.storage.get('budget')
    await ctx.storage.put('budget', { ...budget, hourly: HOURLY_LIMIT })
    expect((await send(new TutorBudget(ctx, f.env, answer))).status).toBe(200)
    expect((await send(instance, body, '218b6962-7c45-47ec-ade0-9a095797c121')).status).toBe(429)
    expect(answer).toHaveBeenCalledTimes(1)
  })

  it('does not contact Gemini when a durable replay record cannot be written', async () => {
    const f = fixture()
    const storage = durableStorage()
    storage.put = async () => { throw new Error('private storage failure') }
    const answer = vi.fn(async () => reply)
    const result = await send(new TutorBudget({ storage }, f.env, answer))
    expect(result.status).toBe(503)
    expect(await result.text()).not.toContain('private storage failure')
    expect(answer).not.toHaveBeenCalled()
    expect(await storage.get('budget')).toBeUndefined()
  })

  it('counts a failed provider call but allows an explicit manual retry', async () => {
    const f = fixture()
    const ctx = { storage: durableStorage() }
    const answer = vi.fn().mockRejectedValueOnce(new Error('private provider failure')).mockResolvedValue(reply)
    const instance = new TutorBudget(ctx, f.env, answer)
    const failed = await send(instance)
    expect(failed.status).toBe(503)
    expect(await failed.text()).not.toContain('private provider failure')
    expect((await send(instance)).status).toBe(200)
    expect((await ctx.storage.get('budget')).daily).toBe(2)
  })
})
