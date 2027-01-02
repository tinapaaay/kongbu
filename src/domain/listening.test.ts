import { expect, it } from 'vitest'
import type { ListeningAnswer } from './learnerData'
import { buildMixedListening, listeningScore, mixedListeningChapterIds, toHearAgain } from './listening'
import { seededRandom } from './random'

const items = [{ id: 'l1' }, { id: 'l2' }]
const answer = (itemId: string, correct: boolean, minute: number, by: ListeningAnswer['by'] = 'listening'): ListeningAnswer => ({
  id: `${itemId}-${minute}`, itemId, chapterId: 'ch16', correct, by, answeredAt: new Date(Date.UTC(2027, 0, 1, 9, minute)).toISOString(),
})

it('counts the latest answer by ear for each item, in any saved order', () => {
  expect(listeningScore(items, [answer('l1', true, 5), answer('l1', false, 1), answer('l2', true, 2), answer('l2', false, 3)])).toBe(1)
})

it('ignores the script, answers without the sound, and other chapters', () => {
  expect(listeningScore(items, [answer('l1', true, 1, 'script'), answer('l2', true, 2, 'neither'), answer('other', true, 3)])).toBeNull()
  expect(listeningScore(items, [answer('l1', false, 1), answer('l1', true, 2, 'script')])).toBe(0)
})

const pool = ['ch1', 'ch2', 'ch3'].flatMap((chapterId) => Array.from({ length: 4 }, (_, i) => ({ id: `${chapterId}-${i}`, chapterId })))

it('mixed listening takes missed items first, then unheard ones from every chapter, then the ones heard longest ago', () => {
  const answers = [answer('ch1-0', false, 1), answer('ch1-1', false, 2), answer('ch1-1', true, 9), answer('ch2-0', true, 3), answer('ch2-1', false, 4, 'script')]
  expect(toHearAgain(answers).map((a) => a.itemId)).toEqual(['ch1-0'])
  for (let seed = 1; seed <= 20; seed++) {
    const pick = (size: number) => buildMixedListening(pool, answers, size, seededRandom(seed))
    const four = pick(4)
    expect(four.map((i) => i.id)).toContain('ch1-0')
    expect(new Set(four.map((i) => i.chapterId)).size).toBe(3)
    expect(four.some((i) => ['ch1-1', 'ch2-0'].includes(i.id))).toBe(false)
    const eleven = pick(11).map((i) => i.id)
    expect(eleven).toContain('ch2-0')
    expect(eleven).not.toContain('ch1-1')
    expect(new Set(pick(50)).size).toBe(pool.length)
  }
})

it('mixed listening uses studied chapters, or the first few when nothing is studied', () => {
  const none = { chapterVisits: {}, attempts: [], listeningAnswers: [] }
  const available = ['ch1', 'ch2', 'ch3', 'ch4', 'ch16']
  expect(mixedListeningChapterIds(none, available)).toEqual(['ch1', 'ch2', 'ch3'])
  expect(mixedListeningChapterIds({ ...none, listeningAnswers: [answer('ch16-l001', true, 1)] }, available)).toEqual(['ch16'])
})
