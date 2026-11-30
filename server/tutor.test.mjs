import { afterEach, describe, expect, it, vi } from 'vitest'
import { createTutorServer } from './index.mjs'
import { answerTutor, makeModelRequest } from './tutor.mjs'

const settings = { mode: 'roleplay', focus: '', agentRole: '부동산 직원', learnerGoal: '저렴한 원룸 찾기' }
const request = { settings, context: { chapterNumber: 16, title: '집 구하기', vocabulary: ['월세', '원룸'], grammar: [] }, turns: [], message: null }
const reply = { replyKo: '어서 오세요. 월세는 얼마까지 괜찮으세요?', explanationEn: null, correction: null }
const modelResult = (value = reply) => new Response(JSON.stringify({ status: 'completed', output: [{ content: [{ type: 'output_text', text: JSON.stringify(value) }] }] }), { status: 200 })
const servers = []
afterEach(async () => { for (const server of servers.splice(0)) { server.closeAllConnections(); await new Promise((resolve) => server.close(resolve)) } })
async function start(options = {}) {
  const server = createTutorServer({ apiKey: 'unit-test-key', ...options })
  servers.push(server)
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const url = `http://127.0.0.1:${server.address().port}/api/tutor`
  return { url, post: (body = request, origin = 'http://localhost:5173') => fetch(url, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }) }
}

describe('local tutor backend', () => {
  it('uses the Responses API with server-only credentials, strict output and no stored provider conversation', async () => {
    const transport = vi.fn(async () => modelResult())
    const server = await start({ fetchImpl: transport })
    expect(await (await server.post()).json()).toEqual(reply)
    const [url, init] = transport.mock.calls[0]
    expect(url).toBe('https://api.openai.com/v1/responses')
    expect(init.headers.Authorization).toBe('Bearer unit-test-key')
    expect(JSON.parse(init.body)).toMatchObject({ store: false, text: { format: { type: 'json_schema', strict: true } } })
    expect(JSON.stringify(await (await fetch(server.url + '/health')).json())).not.toContain('unit-test-key')
  })

  it('rejects other origins, invalid input and oversized bodies before contacting OpenAI', async () => {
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
    await expect(answerTutor(request, { apiKey: 'unit-test-key', fetchImpl: transport })).rejects.toMatchObject({ status: 502 })
    const server = await start({ apiKey: '', fetchImpl: transport })
    expect((await server.post()).status).toBe(503)
  })

  it('rejects invented corrections and incomplete or refused model output', async () => {
    const transport = async () => modelResult({ ...reply, correction: { original: 'a sentence never sent', corrected: '네.', explanationEn: 'Example', conceptId: 'other', pattern: 'Example' } })
    await expect(answerTutor(request, { apiKey: 'unit-test-key', fetchImpl: transport })).rejects.toMatchObject({ status: 502 })
    await expect(answerTutor(request, { apiKey: 'unit-test-key', fetchImpl: async () => new Response(JSON.stringify({ status: 'incomplete', output: [] })) })).rejects.toMatchObject({ status: 502 })
  })

  it('bounds local spending and makes the eighth learner reply final', async () => {
    const server = await start({ hourlyLimit: 1, fetchImpl: async () => modelResult() })
    expect((await server.post()).status).toBe(200)
    expect((await server.post()).status).toBe(429)
    const turns = [{ user: null, reply }, ...Array.from({ length: 7 }, () => ({ user: '네.', reply }))]
    expect(makeModelRequest({ ...request, turns, message: '네.' }, 'test-model').instructions).toContain('FINAL reply')
  })
})
