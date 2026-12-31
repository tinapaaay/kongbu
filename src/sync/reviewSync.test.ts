import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { emptyLearnerData, type DrillReview, type LearnerData, type WordReview } from '../domain/learnerData'
import { seededRandom } from '../domain/random'
import { KEEP_DAYS } from '../domain/words/compaction'
import { cardStates, drillHistory, wordHistory } from '../domain/words/spacedReview'
import { createLocalStorageRepository } from '../data/localStorageRepository'
import { MemoryStorage } from '../data/storage'
import { createSyncRepository, type SyncTransport } from './syncRepository'

/*
  Flashcard and drill reviews on several devices, over months. Old reviews are folded into summaries on each device
  (domain/words/compaction.ts), so these check that syncing never counts a review twice, loses one, or brings one back.
*/
const DAY = 86_400_000
const start = Date.UTC(2026, 0, 1, 9)

/** Like the real tables: rows never change, and a download holds only what arrived since the cursor. */
function server() {
  const rows = { wordReviews: new Map<string, WordReview>(), drillReviews: new Map<string, DrillReview>() }
  const downloads: number[] = []
  const transport: SyncTransport = { async exchange(_user, pending, since = {}) {
    const result = emptyLearnerData()
    let sent = 0
    for (const key of ['wordReviews', 'drillReviews'] as const) {
      const table = rows[key] as Map<string, WordReview | DrillReview>
      for (const record of pending[key]) if (!table.has(record.id)) table.set(record.id, { ...record, serverReceivedAt: new Date().toISOString() })
      const mine = new Set(pending[key].map((r) => r.id))
      const found = [...table.values()].filter((r) => mine.has(r.id) || !since[key] || r.serverReceivedAt! >= since[key]!)
      sent += found.length
      ;(result[key] as (WordReview | DrillReview)[]).push(...found)
    }
    downloads.push(sent)
    return result
  } }
  return { rows, downloads, transport }
}
type Server = ReturnType<typeof server>
const device = (cloud: Server) => {
  const storage = new MemoryStorage()
  const d = createSyncRepository(createLocalStorageRepository(storage), cloud.transport, storage)
  return { ...d, data: async () => (await d.repository.load()).data }
}
let n = 0
const word = (card: number, right = true): WordReview => ({ id: `w${n++}`, cardId: `ch11:w${card}`, chapterId: 'ch11', result: right ? 'got-it' : 'again', reviewedAt: new Date().toISOString() })
const drill = (item: number, right = true): DrillReview => ({ id: `d${n++}`, drillId: `ch11-d00${item}`, chapterId: 'ch11', conceptId: 'grammar.eul-geyo', chosen: 'x', correct: right, reviewedAt: new Date().toISOString() })
const schedule = (data: LearnerData) => ({
  words: Object.fromEntries([...cardStates(wordHistory(data))].sort()),
  drills: Object.fromEntries([...cardStates(drillHistory(data))].sort()),
})
/** What the schedule should be: every review ever made, replayed once, with nothing folded. */
const truth = (cloud: Server) => schedule({ ...emptyLearnerData(), wordReviews: [...cloud.rows.wordReviews.values()], drillReviews: [...cloud.rows.drillReviews.values()] })

beforeEach(() => { vi.useFakeTimers({ now: start, toFake: ['Date'] }) })
afterEach(() => { vi.useRealTimers() })

it('two devices used by turns for 200 days end with exactly the same schedule as one full history', async () => {
  for (const seed of [1, 2, 3]) {
    vi.setSystemTime(start)
    const random = seededRandom(seed)
    const cloud = server()
    const devices = [device(cloud), device(cloud)]
    for (const d of devices) { d.setUser('learner'); await d.sync() }
    let made = 0
    for (let day = 0; day < 200; day++) {
      vi.setSystemTime(start + day * DAY)
      const d = devices[random() < 0.5 ? 0 : 1]
      await d.sync()
      for (let i = 0; i < 4; i++) {
        vi.setSystemTime(Date.now() + 60_000)
        await d.repository.recordWordReview(word(Math.floor(random() * 15), random() < 0.8))
        await d.repository.recordDrillReview(drill(Math.floor(random() * 8), random() < 0.7))
        made += 2
      }
      await d.sync()
    }
    for (const d of devices) await d.sync()
    expect(cloud.rows.wordReviews.size + cloud.rows.drillReviews.size).toBe(made)
    const newcomer = device(cloud)
    newcomer.setUser('learner'); await newcomer.sync()
    for (const d of [...devices, newcomer]) expect(schedule(await d.data())).toEqual(truth(cloud))
    // The newcomer downloaded everything but keeps only recent answers, so storage can't fill up.
    expect((await newcomer.data()).wordReviews.length).toBeLessThanOrEqual((KEEP_DAYS + 1) * 4 + 1)
  }
}, 30_000)

it('sends answers made during three offline months, though they are old enough to be folded', async () => {
  const cloud = server()
  const d = device(cloud)
  d.setUser('learner')
  await d.repository.recordWordReview(word(0)); await d.sync()
  d.setUser(null)
  for (let day = 1; day <= 90; day++) {
    vi.setSystemTime(start + day * DAY)
    await d.repository.recordWordReview(word(day % 5, day % 4 !== 0))
  }
  const before = schedule(await d.data())
  d.setUser('learner'); await d.sync()
  expect(cloud.rows.wordReviews.size).toBe(91)
  expect(schedule(await d.data())).toEqual(before)
  expect(before).toEqual(truth(cloud))
  // Once sent, the old ones are dropped at the next answer; the schedule stays right.
  await d.repository.recordWordReview(word(1)); await d.sync()
  expect((await d.data()).wordReviews.length).toBeLessThanOrEqual(KEEP_DAYS + 3)
  expect(schedule(await d.data())).toEqual(truth(cloud))
})

it('does not download everything again after a long break from studying', async () => {
  const cloud = server()
  const d = device(cloud)
  d.setUser('learner')
  for (let day = 0; day < 30; day++) {
    vi.setSystemTime(start + day * DAY)
    await d.repository.recordWordReview(word(day % 5)); await d.repository.recordDrillReview(drill(day % 5)); await d.sync()
  }
  vi.setSystemTime(start + 200 * DAY)
  await d.repository.recordWordReview(word(1)); await d.sync()
  for (let i = 0; i < 3; i++) await d.sync()
  expect(Math.max(...cloud.downloads.slice(-3))).toBeLessThanOrEqual(3)
  expect(schedule(await d.data())).toEqual(truth(cloud))
})

it('never counts a review twice when another device sends very old answers late', async () => {
  const cloud = server()
  const [a, b] = [device(cloud), device(cloud)]
  a.setUser('learner'); b.setUser('learner'); await a.sync(); await b.sync()
  b.setUser(null)
  for (let day = 0; day < 20; day++) {
    vi.setSystemTime(start + day * DAY); await b.repository.recordWordReview(word(1))
    vi.setSystemTime(start + day * DAY + 3_600_000); await a.repository.recordWordReview(word(1))
  }
  vi.setSystemTime(start + 120 * DAY)
  await a.repository.recordWordReview(word(2)); await a.sync()
  const before = schedule(await a.data()).words['ch11:w1']
  b.setUser('learner'); await b.sync()
  for (let i = 0; i < 3; i++) { await a.sync(); await b.sync() }
  // a had already folded that stretch, so b's older answers don't change it: not doubled, not moved back.
  expect(schedule(await a.data()).words['ch11:w1']).toEqual(before)
  expect(schedule(await b.data()).words['ch11:w1'].reviewCount).toBeLessThanOrEqual(40)
  expect(cloud.rows.wordReviews.size).toBe(41)
})
