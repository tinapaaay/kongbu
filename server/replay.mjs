import { TutorError } from './tutor.mjs'

export const REPLAY_TTL_MS = 15 * 60 * 1000

export function requestKey(value) {
  if (value === null || value === undefined) return null // Older clients still work without replay recovery.
  if (typeof value !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) throw new TutorError(400, 'Invalid practice request ID.')
  return value
}

/** In-flight coalescing plus short-lived replay recovery; stores only request fingerprints and AI replies, not full conversations or credentials. */
export class ReplyReplay {
  constructor({ storage, now = Date.now } = {}) {
    this.storage = storage
    this.now = now
    this.entries = new Map()
  }

  async run(id, body, execute) {
    if (!id) return execute()
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(body))))).map((b) => b.toString(16).padStart(2, '0')).join('')
    for (const [key, entry] of this.entries) if (entry.expiresAt <= this.now()) this.entries.delete(key)
    const previous = this.entries.get(id)
    if (previous) {
      if (previous.hash !== hash) throw new TutorError(409, 'This request ID belongs to a different message. Send the original reply or start a new request.')
      return previous.promise
    }
    if (this.entries.size >= 128) throw new TutorError(429, 'Too many recent practice requests. Try again later.')
    const key = `reply:${id}`
    const expiresAt = this.now() + REPLAY_TTL_MS
    // Register before any storage awaits, so simultaneous retries share this promise.
    const promise = Promise.resolve().then(async () => {
      const stored = await this.storage?.get(key)
      if (stored && stored.expiresAt > this.now()) {
        if (stored.hash !== hash) throw new TutorError(409, 'This request ID belongs to a different message.')
        if (stored.reply) {
          this.entries.get(id).expiresAt = stored.expiresAt
          return stored.reply
        }
        // A previous process may have called the provider before restarting. Never guess and call it again.
        throw new TutorError(409, 'This request may still be processing. Its reply could not be recovered after a restart. Wait 15 minutes before trying again.')
      }
      if (this.storage) {
        await this.storage.put(key, { hash, expiresAt })
        const alarm = await this.storage.getAlarm()
        if (alarm === null || alarm > expiresAt) await this.storage.setAlarm(expiresAt)
      }
      let reply
      try { reply = await execute() }
      catch (error) {
        // A known failed call can be retried manually; it still used a quota reservation.
        await this.storage?.delete(key)
        throw error
      }
      if (this.storage) {
        // The pending record already prevents duplicate calls after a restart if saving the reply fails.
        try { await this.storage.put(key, { hash, expiresAt, reply }) } catch { /* Current process can still replay the result. */ }
      }
      return reply
    })
    this.entries.set(id, { hash, expiresAt, promise })
    try { return await promise }
    catch (error) { this.entries.delete(id); throw error }
  }

  async alarm() {
    for (const [key, entry] of this.entries) if (entry.expiresAt <= this.now()) this.entries.delete(key)
    const entries = await this.storage.list({ prefix: 'reply:' })
    let next = Infinity
    for (const [key, entry] of entries) {
      if (entry.expiresAt <= this.now()) await this.storage.delete(key)
      else next = Math.min(next, entry.expiresAt)
    }
    if (Number.isFinite(next)) await this.storage.setAlarm(next)
  }
}
