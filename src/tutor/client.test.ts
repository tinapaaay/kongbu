import { afterEach, expect, it, vi } from 'vitest'
import { requestTutor } from './client'
import type { TutorRequest } from '../domain/tutor'
const requestFixture: TutorRequest = { settings: { mode: 'grammar', focus: '', agentRole: '동료', learnerGoal: '집 구하기' }, context: { chapterNumber: 16, title: '집 구하기', vocabulary: [], grammar: [] }, turns: [], message: null }

afterEach(() => vi.unstubAllGlobals())
it('sends the private tutor code as authorization, separate from chapter data', async () => {
  const reply = { replyKo: '어서 오세요.', explanationEn: null, correction: null }
  const transport = vi.fn(async () => new Response(JSON.stringify(reply)))
  vi.stubGlobal('fetch', transport)
  await expect(requestTutor(requestFixture, new AbortController().signal, 'private-test-code', '118b6962-7c45-47ec-ade0-9a095797c121')).resolves.toEqual(reply)
  const [, init] = transport.mock.calls[0] as unknown as [string, RequestInit]
  expect(init.headers).toMatchObject({ Authorization: 'Bearer private-test-code', 'Idempotency-Key': '118b6962-7c45-47ec-ade0-9a095797c121' })
  expect(init.body).not.toContain('private-test-code')
})
