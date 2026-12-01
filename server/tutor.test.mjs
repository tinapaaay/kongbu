import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTutorServer } from './index.mjs'
import { answerTutor, makeModelRequest, TUTOR_MODEL } from './tutor.mjs'

const settings = { mode: 'roleplay', focus: '', agentRole: '부동산 직원', learnerGoal: '저렴한 원룸 찾기' }
const request = { settings, context: { chapterNumber: 16, title: '집 구하기', vocabulary: ['월세', '원룸'], grammar: [] }, turns: [], message: null }
const reply = { replyKo: '어서 오세요. 월세는 얼마까지 괜찮으세요?', explanationEn: null, correction: null }
const modelResult = (value = reply) => new Response(JSON.stringify({ status: 'completed', steps: [{ type: 'model_output', content: [{ type: 'text', text: JSON.stringify(value) }] }] }), { status: 200 })
const servers = []
afterEach(async () => { for (const server of servers.splice(0)) { server.closeAllConnections(); await new Promise((resolve) => server.close(resolve)) } })
async function start(options = {}) {
  const server = createTutorServer({ apiKey: 'unit-test-key', freeTierConfirmed: true, ...options })
  servers.push(server)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const url = `http://127.0.0.1:${server.address().port}/api/tutor`
  return { url, post: (body = request, origin = 'http://localhost:5173', headers = {}) => fetch(url, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) }) }
}

describe('local tutor backend', () => {
  it('uses only Gemini with server-only credentials, a JSON schema and stateless history', async () => {
    const transport = vi.fn(async () => modelResult())
    const server = await start({ fetchImpl: transport })
    expect(await (await server.post()).json()).toEqual(reply)
    const [url, init] = transport.mock.calls[0]
    expect(url).toBe('https://generativelanguage.googleapis.com/v1beta/interactions')
    expect(init.headers['x-goog-api-key']).toBe('unit-test-key')
    expect(init.headers.Authorization).toBeUndefined()
    expect(url).not.toContain('unit-test-key')
    expect(JSON.parse(init.body)).toMatchObject({ model: TUTOR_MODEL, store: false, generation_config: { max_output_tokens: 2200 }, response_format: { type: 'text', mime_type: 'application/json', schema: { additionalProperties: false } } })
    expect(JSON.stringify(await (await fetch(server.url + '/health')).json())).not.toContain('unit-test-key')
  })

  it('rejects other origins, invalid input and oversized bodies before contacting Gemini', async () => {
    const transport = vi.fn()
    const server = await start({ fetchImpl: transport })
    expect((await server.post(request, 'https://unrelated.example')).status).toBe(403)
    expect((await server.post({})).status).toBe(400)
    expect((await server.post({ ...request, message: '가'.repeat(30_000) })).status).toBe(413)
    expect(transport).not.toHaveBeenCalled()
  })

  it('shows missing configuration and provider failures without leaking provider details', async () => {
    await expect(answerTutor(request, {})).rejects.toMatchObject({ status: 503 })
    const transport = vi.fn(async () => new Response('private provider details', { status: 401 }))
    await expect(answerTutor(request, { apiKey: 'unit-test-key', freeTierConfirmed: true, fetchImpl: transport })).rejects.toMatchObject({ status: 502 })
    const server = await start({ apiKey: '', fetchImpl: transport })
    expect((await server.post()).status).toBe(503)
  })

  it('rejects invented corrections and incomplete or refused model output', async () => {
    const transport = async () => modelResult({ ...reply, correction: { original: 'a sentence never sent', corrected: '네.', explanationEn: 'Example', conceptId: 'other', pattern: 'Example' } })
    await expect(answerTutor(request, { apiKey: 'unit-test-key', freeTierConfirmed: true, fetchImpl: transport })).rejects.toMatchObject({ status: 502 })
    await expect(answerTutor(request, { apiKey: 'unit-test-key', freeTierConfirmed: true, fetchImpl: async () => new Response(JSON.stringify({ status: 'incomplete', steps: [] })) })).rejects.toMatchObject({ status: 502 })
  })

  it('bounds local requests and makes the eighth learner reply final', async () => {
    const server = await start({ hourlyLimit: 1, fetchImpl: async () => modelResult() })
    expect((await server.post()).status).toBe(200)
    expect((await server.post()).status).toBe(429)
    const turns = [{ user: null, reply }, ...Array.from({ length: 7 }, () => ({ user: '네.', reply }))]
    expect(makeModelRequest({ ...request, turns, message: '네.' }, TUTOR_MODEL).system_instruction).toContain('FINAL reply')
  })

  it('fails closed before any provider call when Free Tier is unconfirmed or another model is configured', async () => {
    const transport = vi.fn(async () => modelResult())
    const unconfirmed = await start({ freeTierConfirmed: false, fetchImpl: transport })
    expect((await unconfirmed.post()).status).toBe(503)
    const otherModel = await start({ model: 'gemini-paid-model', fetchImpl: transport })
    expect((await otherModel.post()).status).toBe(503)
    const health = await (await fetch(unconfirmed.url + '/health')).json()
    expect(health).toMatchObject({ configured: false, provider: 'gemini', freeTierConfirmed: false })
    expect(transport).not.toHaveBeenCalled()
  })

  it('returns a quota error without retrying or falling back to another provider', async () => {
    const transport = vi.fn(async () => new Response('private quota details', { status: 429 }))
    const server = await start({ fetchImpl: transport })
    const result = await server.post()
    expect(result.status).toBe(429)
    expect((await result.json()).error).toContain('will not switch to a paid provider')
    expect(transport).toHaveBeenCalledTimes(1)
  })

  it('preserves chapter context and earlier messages while keeping model reasoning out of the displayed reply', async () => {
    const turn = { user: null, reply }
    const body = makeModelRequest({ ...request, turns: [turn], message: '월세가 싸요?' }, TUTOR_MODEL)
    expect(JSON.parse(body.input)).toMatchObject({ chapter: request.context, previousTurns: [turn], currentLearnerMessage: '월세가 싸요?' })
    const transport = async () => new Response(JSON.stringify({ status: 'completed', steps: [
      { type: 'thought', content: [{ type: 'text', text: 'internal reasoning' }] },
      { type: 'model_output', content: [{ type: 'text', text: JSON.stringify(reply) }] },
    ] }))
    await expect(answerTutor(request, { apiKey: 'unit-test-key', freeTierConfirmed: true, fetchImpl: transport })).resolves.toEqual(reply)
  })

})


describe('grammar guidance and correction boundaries', () => {
  it('preserves full rules and side notes through the real HTTP adapter to Gemini', async () => {
    const grammar = [{ id: 'grammar.neun-geot', pattern: '-는 것', meaning: 'An activity as a noun', explanation: 'Name an action.',
      rules: [{ when: 'Stem ends in ㄹ', form: 'Drop ㄹ before 는', example: '놀다 → 노는 것' }],
      notes: ['The object particle may be omitted.', '것이 can contract to 게.'] }]
    const transport = vi.fn(async () => modelResult())
    const server = await start({ fetchImpl: transport })
    expect((await server.post({ ...request, context: { ...request.context, grammar } })).status).toBe(200)
    const payload = JSON.parse(transport.mock.calls[0][1].body)
    expect(JSON.parse(payload.input).chapter.grammar).toEqual(grammar)
    expect(payload.system_instruction).toContain('accepted variants and omissions')
    expect(payload.system_instruction).toContain('if uncertain, use null')
    const invalid = { ...grammar[0], notes: ['x'.repeat(2001)] }
    expect((await server.post({ ...request, context: { ...request.context, grammar: [invalid] } })).status).toBe(400)
    expect(transport).toHaveBeenCalledTimes(1)
  })

  it.each([
    { original: '저는 노는 것이 좋아요.', corrected: '저는 노는 것이 좋아요.', conceptId: 'other' },
    { original: '저는 노는 것이 좋아요.', corrected: '  저는 노는 것이 좋아요.  ', conceptId: 'other' },
    { original: '저는 노는 것이 좋아요.', corrected: '저는 노는 게 좋아요.', conceptId: 'invented.grammar' },
    { original: '보내지 않은 문장', corrected: '다른 문장', conceptId: 'other' },
  ])('rejects a structurally invalid correction: $conceptId / $original', async (correction) => {
    const input = { ...request, turns: [{ user: null, reply }], message: '저는 노는 것이 좋아요.' }
    await expect(answerTutor(input, { apiKey: 'unit-test-key', freeTierConfirmed: true,
      fetchImpl: async () => modelResult({ ...reply, correction: { ...correction, pattern: 'Practice', explanationEn: 'Example' } }),
    })).rejects.toMatchObject({ status: 502 })
  })

  it('accepts no correction for a valid contracted learner reply', async () => {
    const input = { ...request, turns: [{ user: null, reply }], message: '저는 노는 게 좋아요.' }
    await expect(answerTutor(input, { apiKey: 'unit-test-key', freeTierConfirmed: true, fetchImpl: async () => modelResult() })).resolves.toEqual(reply)
  })

  it('coalesces local retries and replays success without charging the hourly limit twice', async () => {
    const transport = vi.fn(async () => modelResult())
    const server = await start({ hourlyLimit: 1, fetchImpl: transport })
    const headers = { 'Idempotency-Key': '118b6962-7c45-47ec-ade0-9a095797c121' }
    const results = await Promise.all([server.post(request, undefined, headers), server.post(request, undefined, headers)])
    expect(results.map((r) => r.status)).toEqual([200, 200])
    expect((await server.post(request, undefined, headers)).status).toBe(200)
    expect(transport).toHaveBeenCalledTimes(1)
    expect((await server.post({ ...request, context: { ...request.context, title: '다른 제목' } }, undefined, headers)).status).toBe(409)
    expect((await server.post(request, undefined, { 'Idempotency-Key': 'invalid' })).status).toBe(400)
    expect((await server.post()).status).toBe(429)
  })
})
