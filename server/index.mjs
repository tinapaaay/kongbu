import { createServer } from 'node:http'
import { pathToFileURL } from 'node:url'
import { answerTutor, TutorError, TUTOR_MODEL } from './tutor.mjs'

/** Loopback only: this local prototype is not a publicly authenticated service. */
export function createTutorServer({ apiKey = process.env.GEMINI_API_KEY, model = process.env.GEMINI_MODEL || TUTOR_MODEL, freeTierConfirmed = process.env.GEMINI_FREE_TIER_CONFIRMED === 'true', hourlyLimit = 40, now = Date.now, fetchImpl = fetch, origins = ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:4174', 'http://127.0.0.1:4174'] } = {}) {
  let windowStart = now()
  let requests = 0
  let inFlight = 0
  return createServer(async (req, res) => {
    const send = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' })
      res.end(JSON.stringify(data))
    }
    if (req.url === '/api/tutor/health' && req.method === 'GET') return send(200, { configured: Boolean(apiKey) && freeTierConfirmed && model === TUTOR_MODEL, provider: 'gemini', model, freeTierConfirmed })
    if (req.url !== '/api/tutor' || req.method !== 'POST') return send(404, { error: 'Not found' })
    if (!origins.includes(req.headers.origin)) return send(403, { error: 'This local tutor only accepts requests from the configured Kongbu origin.' })
    if (!req.headers['content-type']?.startsWith('application/json')) return send(415, { error: 'Send JSON only.' })
    if (now() - windowStart >= 3_600_000) { windowStart = now(); requests = 0 }
    if (requests >= hourlyLimit || inFlight >= 2) return send(429, { error: 'Local tutor request limit reached. Try again later.' })
    const chunks = []
    let bytes = 0
    try {
      for await (const chunk of req) {
        bytes += chunk.length
        chunks.push(chunk)
        if (bytes > 64 * 1024) { send(413, { error: 'This conversation is too large.' }); return }
      }
      let data
      try { data = JSON.parse(Buffer.concat(chunks).toString('utf8')) } catch { return send(400, { error: 'Invalid JSON' }) }
      // Reserve the request after reading too: slow requests cannot bypass the budget.
      if (requests >= hourlyLimit || inFlight >= 2) return send(429, { error: 'Local tutor request limit reached. Try again later.' })
      requests++
      inFlight++
      try { send(200, await answerTutor(data, { apiKey, model, freeTierConfirmed, fetchImpl })) }
      finally { inFlight-- }
    } catch (error) {
      if (!res.headersSent) send(error instanceof TutorError ? error.status : 500, { error: error instanceof TutorError ? error.message : 'The tutor could not complete this request. Try again.' })
    }
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.TUTOR_PORT || 8787)
  const origins = process.env.TUTOR_ALLOWED_ORIGINS?.split(',').map((o) => o.trim())
  const server = createTutorServer({ ...(origins ? { origins } : {}) })
  server.requestTimeout = 60_000
  server.listen(port, '127.0.0.1', () => console.log(`Kongbu tutor backend: http://127.0.0.1:${port} (key ${process.env.GEMINI_API_KEY ? 'configured' : 'not configured'})`))
}
