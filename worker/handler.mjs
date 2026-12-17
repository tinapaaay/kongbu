import { answerTutor, TutorError, TUTOR_MODEL } from '../server/tutor.mjs'
import { ReplyReplay, requestKey } from '../server/replay.mjs'
import { tutorRequestSchema } from '../src/domain/tutor.ts'

const MAX_BODY_BYTES = 64 * 1024
export const HOURLY_LIMIT = 20
export const DAILY_LIMIT = 60

/** One durable counter for this personal tutor, shared across regions and restarts. */
export class PersonalBudget {
  constructor(ctx, env = {}, answer = answerTutor) {
    this.storage = ctx.storage
    this.env = env
    this.answer = answer
    this.replay = new ReplyReplay({ storage: this.storage })
  }

  alarm() { return this.replay.alarm() }

  async reply(request) {
    try {
      const id = requestKey(request.headers.get('Idempotency-Key'))
      const body = tutorRequestSchema.parse(await request.json())
      const reply = await this.replay.run(id, body, async () => {
        if (!await this.reserve()) throw new TutorError(429, 'Personal tutor limit reached (20 requests per UTC hour, 60 per UTC day). Failed AI calls also count. Your draft is safe.')
        return this.answer(body, { apiKey: this.env.GEMINI_API_KEY, model: this.env.GEMINI_MODEL, freeTierConfirmed: this.env.GEMINI_FREE_TIER_CONFIRMED === 'true' })
      })
      return Response.json(reply)
    } catch (error) {
      return Response.json({ error: error instanceof TutorError ? error.message : 'The tutor could not complete this request. Your draft is safe; try again later.' }, { status: error instanceof TutorError ? error.status : 503 })
    }
  }

  async fetch(request) {
    if (request.method !== 'POST') return new Response(null, { status: 405 })
    if (new URL(request.url).pathname === '/reply') return this.reply(request)
    return new Response(null, { status: await this.reserve() ? 204 : 429 })
  }

  async reserve() {
    const date = new Date().toISOString()
    const day = date.slice(0, 10)
    const hour = date.slice(0, 13)
    const allowed = await this.storage.transaction(async (tx) => {
      const previous = await tx.get('budget')
      const daily = previous?.day === day ? previous.daily : 0
      const hourly = previous?.hour === hour ? previous.hourly : 0
      if (daily >= DAILY_LIMIT || hourly >= HOURLY_LIMIT) return false
      await tx.put('budget', { day, hour, daily: daily + 1, hourly: hourly + 1 })
      return true
    })
    return allowed
  }
}

async function readJson(request) {
  if (Number(request.headers.get('Content-Length')) > MAX_BODY_BYTES) throw new TutorError(413, 'This conversation is too large.')
  if (!request.body) throw new TutorError(400, 'Send a practice request.')
  const reader = request.body.getReader()
  const chunks = []
  let bytes = 0
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel()
        throw new TutorError(413, 'This conversation is too large.')
      }
      chunks.push(value)
    }
  } finally { reader.releaseLock() }
  try { return JSON.parse(await new Blob(chunks).text()) }
  catch { throw new TutorError(400, 'Invalid JSON.') }
}

/**
 * Compares the access code in constant time, so response timing can't reveal how much of a guess was right.
 * Cloudflare Workers provide crypto.subtle.timingSafeEqual; elsewhere (tests) a plain loop does the same job.
 */
export function sameSecret(given, expected) {
  const a = new TextEncoder().encode(given)
  const b = new TextEncoder().encode(expected)
  if (a.byteLength !== b.byteLength) return false
  if (typeof crypto?.subtle?.timingSafeEqual === 'function') return crypto.subtle.timingSafeEqual(a, b)
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i]
  return diff === 0
}

/** API only: no frontend assets, browser-visible provider key, or public signup. */
export async function handleTutorRequest(request, env) {
  const origin = request.headers.get('Origin')
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', Vary: 'Origin' }
  const allowedOrigin = origin === env.ALLOWED_ORIGIN
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = origin
    headers['Access-Control-Allow-Methods'] = 'POST, GET, OPTIONS'
    headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization, Idempotency-Key'
    headers['Access-Control-Max-Age'] = '600'
  }
  const send = (status, data) => new Response(JSON.stringify(data), { status, headers })
  const path = new URL(request.url).pathname
  if (!['/api/tutor', '/api/tutor/health'].includes(path)) return send(404, { error: 'Not found.' })
  const configured = Boolean(env.GEMINI_API_KEY) && env.GEMINI_FREE_TIER_CONFIRMED === 'true' && (env.TUTOR_ACCESS_CODE?.length ?? 0) >= 32 && Boolean(env.TUTOR_LIMITS) && env.GEMINI_MODEL === TUTOR_MODEL
  if (request.method === 'GET' && path === '/api/tutor/health') return send(200, { configured, provider: 'gemini' })
  if (!allowedOrigin) return send(403, { error: 'This tutor accepts requests only from the Kongbu website.' })
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
  if (request.method !== 'POST' || path !== '/api/tutor') return send(405, { error: 'Use POST for practice.' })
  if (!configured) return send(503, { error: 'The hosted tutor is not configured yet. Your draft is safe.' })
  if (!sameSecret(request.headers.get('Authorization') ?? '', `Bearer ${env.TUTOR_ACCESS_CODE}`)) return send(401, { error: 'Enter your private tutor code. The code is missing or incorrect.' })
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return send(415, { error: 'Send JSON only.' })
  try {
    const id = requestKey(request.headers.get('Idempotency-Key'))
    const parsed = tutorRequestSchema.safeParse(await readJson(request))
    if (!parsed.success) return send(400, { error: 'This practice request is invalid or the session is complete.' })
    // The same durable object owns quota and replay recovery across regions and worker restarts.
    const budget = env.TUTOR_LIMITS.get(env.TUTOR_LIMITS.idFromName('personal-tutor'))
    const result = await budget.fetch('https://budget.internal/reply', {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...(id ? { 'Idempotency-Key': id } : {}) }, body: JSON.stringify(parsed.data),
    })
    return send(result.status, await result.json())
  } catch (error) {
    return send(error instanceof TutorError ? error.status : 503, { error: error instanceof TutorError ? error.message : 'The tutor could not complete this request. Your draft is safe; try again later.' })
  }
}

