import { describe, expect, it } from 'vitest'
import { drills } from '../../content/allContent'
import { buildReviewSession } from '../words/spacedReview'
import { mixGrammar } from './mixGrammar'

describe('mixGrammar', () => {
  it('takes turns between grammar points and keeps every drill once', () => {
    const list = ['a1', 'a2', 'a3', 'b1', 'c1', 'c2'].map((id) => ({ id, conceptId: id[0] }))
    expect(mixGrammar(list).map((d) => d.id)).toEqual(['a1', 'b1', 'c1', 'a2', 'c2', 'a3'])
    expect(mixGrammar([])).toEqual([])
  })

  it('puts every drilled grammar point of every chapter in the first session, in near-equal shares', () => {
    for (const chapterId of new Set(drills.map((d) => d.chapterId))) {
      const list = drills.filter((d) => d.chapterId === chapterId)
      const grammar = new Set(list.map((d) => d.conceptId))
      const first = buildReviewSession(mixGrammar(list), [], new Date())
      const shares = [...grammar].map((id) => first.filter((d) => d.conceptId === id).length)
      expect(Math.min(...shares), chapterId).toBeGreaterThanOrEqual(Math.floor(first.length / grammar.size))
    }
  })
})
