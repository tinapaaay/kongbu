import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { getLesson } from '../../content/allContent'
import type { WordReview } from '../../domain/learnerData'
import { cardsForLesson } from '../../domain/words/spacedReview'
import { renderApp } from '../../test/renderApp'
import { storageWith } from '../../test/seed'

const cards = cardsForLesson(getLesson('ch12')!)

function reviewsAt(daysAgo: number, result: WordReview['result'], count = cards.length): WordReview[] {
  const at = new Date()
  at.setDate(at.getDate() - daysAgo)
  return cards.slice(0, count).map((card, i) => ({ id: `r${i}`, cardId: card.id, chapterId: 'ch12', result, reviewedAt: at.toISOString() }))
}

async function wordTile(wordReviews: WordReview[] = []) {
  renderApp('/learn/12', { storage: storageWith({ wordReviews }) })
  return screen.findByRole('region', { name: '단어 연습 Word practice' })
}

describe('Study tile: one plain line about what is waiting', () => {
  it('a new learner sees how many words there are to start', async () => {
    expect(await wordTile()).toHaveTextContent(`${cards.length} words to start`)
  })

  it('words due come first', async () => {
    expect(await wordTile(reviewsAt(3, 'again', 2))).toHaveTextContent('2 words due today')
  })

  it('part-way through, it says how many are learned and how many not started', async () => {
    const tile = await wordTile(reviewsAt(0, 'got-it', 2))
    expect(tile).toHaveTextContent(`2 of ${cards.length} words practiced. ${cards.length - 2} not started yet.`)
    expect(tile).toHaveTextContent('A word counts as learned after you get it right on 3 different days.')
    expect(screen.getByRole('img', { name: `0 learned, 2 practicing, ${cards.length - 2} not started, of ${cards.length} words` })).toBeInTheDocument()
  })

  it('when everything is scheduled, it says when the next review is', async () => {
    const tile = await wordTile(reviewsAt(0, 'got-it'))
    expect(tile).toHaveTextContent('All caught up. Next review tomorrow.')
    expect(screen.getByRole('link', { name: 'Open word practice' })).toHaveAttribute('href', '/learn/12/words')
  })
})
