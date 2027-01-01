import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { chapters } from '../../content/allContent'
import { makeAttempt, makeSession } from '../../domain/testFixtures'
import { renderApp } from '../../test/renderApp'
import { storageWith } from '../../test/seed'

async function renderDashboard(storage = storageWith({})) {
  renderApp('/', { storage })
  await screen.findByRole('heading', { level: 1, name: "오늘의 공부 Today's study" })
}

function section(name: string) {
  return screen.getByRole('region', { name })
}

describe('Dashboard for a new learner', () => {
  it('suggests Chapter 1, or choosing another, without inventing any progress', async () => {
    await renderDashboard()
    const next = section(`1 ${chapters[0].titleKo}`)
    expect(within(next).getByText('Start here')).toBeInTheDocument()
    expect(within(next).getByRole('link', { name: 'Open Chapter 1' })).toHaveAttribute('href', '/learn/1')
    expect(within(next).getByRole('link', { name: 'Choose your chapter' })).toHaveAttribute('href', '/learn')
    expect(screen.queryByText(/Resume|Continue/)).not.toBeInTheDocument()
  })

  it('shows honest empty states', async () => {
    await renderDashboard()
    expect(within(section('To review')).getByText(/Concepts you miss will appear here/)).toBeInTheDocument()
    expect(within(section('Chapter progress')).getByText('Not started')).toBeInTheDocument()
    // Only chapters with content count; the rest are "coming later", found from the content folders, not a fixed number.
    const available = chapters.filter((c) => c.contentStatus === 'available').length
    expect(available).toBeGreaterThan(1)
    expect(section('Chapter progress')).toHaveTextContent(`${available} chapters to study: 0 mastered · 0 practiced · 0 visited · ${available} not started`)
    if (available < 60) expect(section('Chapter progress')).toHaveTextContent(`${60 - available} more coming later.`)
    else expect(section('Chapter progress')).not.toHaveTextContent('coming later')
    expect(within(section('Chapter progress')).getByRole('link', { name: 'See all 60 chapters' })).toHaveAttribute('href', '/learn')
    const week = section('This week')
    expect(week).toHaveTextContent('0 study days')
    expect(within(week).getAllByRole('listitem').slice(-5).map((li) => li.textContent)).toEqual(['0 quiz answers', '0 flashcards', '0 form drills', '0 listening answers', '0 AI replies'])
    expect(screen.queryByRole('region', { name: 'Going well' })).not.toBeInTheDocument()
  })
})

describe('Dashboard for a returning learner', () => {
  it('puts an unfinished quiz first', async () => {
    await renderDashboard(
      storageWith({
        activeSession: {
          id: 'quiz-9',
          type: 'chapter-practice',
          chapterId: 'ch11',
          startedAt: '2026-11-19T09:00:00.000Z',
          questionIds: ['ch11-q001', 'ch11-q002'],
          choiceOrder: { 'ch11-q001': ['a', 'b', 'c', 'd'], 'ch11-q002': ['a', 'b', 'c', 'd'] },
          answers: { 'ch11-q001': 'c' },
          durationsMs: {},
          currentIndex: 1,
        },
      }),
    )
    const next = section('Resume Chapter 11 practice exam')
    expect(within(next).getByText(/1 of 2 questions answered/)).toBeInTheDocument()
    expect(within(next).getByRole('link', { name: 'Resume exam' })).toHaveAttribute('href', '/quiz/quiz-9')
  })

  it('shows weak concepts with their evidence and sends the learner to review', async () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: 'grammar.eul-geyo', isCorrect: false }),
      makeAttempt({ questionId: 'ch11-q005', conceptId: 'grammar.eul-geyo', isCorrect: false }),
      makeAttempt({ questionId: 'ch11-q006', conceptId: 'grammar.eul-geyo', isCorrect: true }),
      makeAttempt({ questionId: 'ch11-q001', conceptId: 'grammar.s-irregular', isCorrect: true }),
    ]
    await renderDashboard(storageWith({ sessions: [makeSession({ correctCount: 6, totalCount: 10 })], attempts }))

    expect(within(section('Review -(으)ㄹ게요')).getByRole('link', { name: 'Review mistakes' })).toBeInTheDocument()
    const weak = section('To review')
    expect(within(weak).getByText('2 open')).toBeInTheDocument()
    expect(within(weak).getByText('1/3')).toBeInTheDocument()
    expect(within(section('Chapter progress')).getByText('Practiced')).toBeInTheDocument()
    // Each concept is listed once: what still needs work on the left, the rest under Going well.
    const well = within(section('Going well')).getAllByRole('listitem')
    expect(well).toHaveLength(1)
    expect(well[0]).toHaveTextContent('1/1 in your last session')
    expect(well[0]).not.toHaveTextContent('-(으)ㄹ게요')
  })
})
