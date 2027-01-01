import { expect, it } from 'vitest'
import type { ListeningAnswer } from './learnerData'
import { listeningScore } from './listening'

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
