import { describe, expect, it } from 'vitest'
import { createLocalStorageRepository } from '../../data/localStorageRepository'
import { MemoryStorage } from '../../data/storage'
import { emptyLearnerData, type DrillReview, type LearnerData, type WordReview } from '../learnerData'
import { seededRandom } from '../random'
import { compactReviews, KEEP_DAYS } from './compaction'
import { cardStates, drillHistory, reviewStats, wordHistory } from './spacedReview'

const DAY = 86_400_000
const start = new Date(2026, 0, 1, 9).getTime()
const at = (day: number, hour = 9) => new Date(start + day * DAY + (hour - 9) * 3_600_000).toISOString()

/** A learner who studied for `days` days: a few of 20 words and 10 drills each day, sometimes wrong. */
function studied(days: number, seed = 1): LearnerData {
  const random = seededRandom(seed)
  const data = emptyLearnerData()
  let n = 0
  for (let d = 0; d < days; d++) {
    for (let i = 0; i < 6; i++) {
      const word = Math.floor(random() * 20)
      data.wordReviews.push({ id: `w${n++}`, cardId: `ch11:w${word}`, chapterId: 'ch11', result: random() < 0.8 ? 'got-it' : 'again', reviewedAt: at(d, 8 + i) })
    }
    for (let i = 0; i < 4; i++) {
      const drill = Math.floor(random() * 10)
      data.drillReviews.push({ id: `d${n++}`, drillId: `ch11-d00${drill}`, chapterId: 'ch11', conceptId: 'grammar.eul-geyo', chosen: 'x', correct: random() < 0.75, reviewedAt: at(d, 15 + i) })
    }
  }
  return data
}

describe('compaction', () => {
  it('gives exactly the same schedule before and after folding old reviews', () => {
    for (const seed of [1, 2, 3]) {
      const full = studied(200, seed)
      const now = new Date(start + 200 * DAY)
      const compact = compactReviews(full, now)
      expect(compact.wordReviews.length).toBeLessThan(full.wordReviews.length)
      expect(cardStates(wordHistory(compact))).toEqual(cardStates(wordHistory(full)))
      expect(cardStates(drillHistory(compact))).toEqual(cardStates(drillHistory(full)))
      // And the numbers a learner sees, on any day after.
      for (const later of [0, 3, 40]) {
        const day = new Date(now.getTime() + later * DAY)
        const cards = Array.from({ length: 20 }, (_, i) => ({ id: `ch11:w${i}` }))
        expect(reviewStats(cards, wordHistory(compact), day)).toEqual(reviewStats(cards, wordHistory(full), day))
      }
    }
  })

  it(`keeps the last ${KEEP_DAYS} days of answers as they are`, () => {
    const full = studied(200)
    const now = new Date(start + 200 * DAY)
    const compact = compactReviews(full, now)
    const cutoff = new Date(now.getTime() - KEEP_DAYS * DAY).toISOString()
    expect(compact.wordReviews).toEqual(full.wordReviews.filter((r) => r.reviewedAt >= cutoff))
    expect(compact.drillReviews).toEqual(full.drillReviews.filter((r) => r.reviewedAt >= cutoff))
    expect(Object.keys(compact.wordSummaries).length).toBeLessThanOrEqual(20)
  })

  it('can run again later and still match (summaries build on summaries)', () => {
    const full = studied(300)
    const once = compactReviews(full, new Date(start + 150 * DAY))
    const twice = compactReviews(once, new Date(start + 300 * DAY))
    expect(cardStates(wordHistory(twice))).toEqual(cardStates(wordHistory(full)))
  })

  it('changes nothing when no answer is old enough', () => {
    const recent = studied(10)
    expect(compactReviews(recent, new Date(start + 10 * DAY))).toBe(recent)
  })

  it('ignores an old answer that comes back after folding, so nothing is counted twice', () => {
    const full = studied(200)
    const compact = compactReviews(full, new Date(start + 200 * DAY))
    // For example, merged back from an older backup or another device.
    const withOldFacts = { ...compact, wordReviews: [...full.wordReviews.slice(0, 50), ...compact.wordReviews] }
    expect(cardStates(wordHistory(withOldFacts))).toEqual(cardStates(wordHistory(full)))
  })

  it('keeps two years of daily study small', () => {
    const full = studied(730)
    const compact = compactReviews(full, new Date(start + 730 * DAY))
    const size = (d: LearnerData) => JSON.stringify(d).length * 2
    expect(size(compact)).toBeLessThan(size(full) / 5)
  })
})

describe('compaction when saving', () => {
  it('a new flashcard answer folds answers older than two months', async () => {
    const storage = new MemoryStorage()
    const repository = createLocalStorageRepository(storage)
    await repository.load()
    const old: WordReview = { id: 'old', cardId: 'ch11:개다', chapterId: 'ch11', result: 'got-it', reviewedAt: at(0) }
    await repository.recordWordReview(old)
    const fresh: WordReview = { id: 'new', cardId: 'ch11:널다', chapterId: 'ch11', result: 'again', reviewedAt: at(100) }
    const saved = await repository.recordWordReview(fresh)
    expect(saved.wordReviews.map((r) => r.id)).toEqual(['new'])
    expect(saved.wordSummaries).toEqual({ 'ch11:개다': { chapterId: 'ch11', box: 1, reviewCount: 1, lastReviewedAt: at(0) } })
  })

  it('a new drill answer does the same for drills', async () => {
    const repository = createLocalStorageRepository(new MemoryStorage())
    await repository.load()
    const drill = (id: string, day: number): DrillReview => ({ id, drillId: 'ch11-d001', chapterId: 'ch11', conceptId: 'grammar.a-eo-ya-doeda', chosen: 'x', correct: true, reviewedAt: at(day) })
    await repository.recordDrillReview(drill('a', 0))
    const saved = await repository.recordDrillReview(drill('b', 100))
    expect(saved.drillReviews.map((r) => r.id)).toEqual(['b'])
    expect(saved.drillSummaries['ch11-d001']).toMatchObject({ box: 1, reviewCount: 1 })
  })
})
