import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { drills, getLesson, questions } from '../../content/allContent'
import { makeAttempt } from '../../domain/testFixtures'
import { cardsForLesson } from '../../domain/words/spacedReview'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'

const card = cardsForLesson(getLesson('ch12')!)[0]
const drill = drills.find((d) => d.chapterId === 'ch11')!
const question = questions.find((q) => q.id === 'ch11-q004')!
const longAgo = '2026-11-20T03:00:00.000Z'

const mistake = makeAttempt({ questionId: question.id, conceptId: question.conceptId, isCorrect: false, answeredAt: longAgo })
const dueWord = { id: 'w1', cardId: card.id, chapterId: card.chapterId, result: 'got-it' as const, reviewedAt: longAgo }
const dueForm = { id: 'd1', drillId: drill.id, chapterId: drill.chapterId, conceptId: drill.conceptId, chosen: 'x', correct: false, reviewedAt: longAgo }

async function open(storage: ReturnType<typeof storageWith>) {
  renderApp('/practice/review', { storage })
  await screen.findByRole('heading', { level: 1, name: 'Smart review' })
  return storage
}
const left = () => screen.getByText(/^\d+$/, { selector: 'p[aria-live] span' }).textContent
const pick = async (user: ReturnType<typeof userEvent.setup>, text: string) => {
  await user.click(screen.getByText(text, { selector: 'label span' }))
  await user.click(screen.getByRole('button', { name: 'Submit answer' }))
}

describe('Smart Review', () => {
  // Tests click faster than people; see WordsPage.test.tsx.
  let clock = 0
  beforeEach(() => {
    vi.spyOn(performance, 'now').mockImplementation(() => (clock += 1000))
  })
  afterEach(() => vi.restoreAllMocks())

  it('says so when there is nothing to review', async () => {
    await open(storageWith({}))
    expect(screen.getByRole('heading', { name: 'Nothing to review right now' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Review more' })).not.toBeInTheDocument()
  })

  it('goes through a question, a form and a word, says why, and saves each answer', async () => {
    const user = userEvent.setup()
    const storage = await open(storageWith({ attempts: [mistake], wordReviews: [dueWord], drillReviews: [dueForm] }))
    expect(left()).toBe('4')

    // The missed question. Its answer is hidden until one is submitted, and a first choice can be changed.
    expect(screen.getByText(/you missed this question on 20 Nov 2026/)).toBeInTheDocument()
    expect(screen.queryByText(question.explanation)).not.toBeInTheDocument()
    await user.click(screen.getByText(question.choices.find((c) => c.id !== question.correctChoiceId)!.text, { selector: 'label span' }))
    expect(screen.queryByText(question.explanation)).not.toBeInTheDocument()
    expect(readSaved(storage).attempts).toHaveLength(1)
    await pick(user, question.choices.find((c) => c.id === question.correctChoiceId)!.text)
    expect(await screen.findByText(question.explanation)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus()
    const saved = readSaved(storage)
    expect(saved.attempts.at(-1)).toMatchObject({ questionId: question.id, isCorrect: true, chapterId: 'ch11' })
    expect(saved.sessions).toMatchObject([{ type: 'concept-review', totalCount: 1, correctCount: 1 }])
    await user.click(screen.getByRole('button', { name: 'Next' }))

    // Another question on the same concept.
    expect(screen.getByText(/you have 1 open mistake in/)).toBeInTheDocument()
    await user.keyboard('1{Enter}')
    await user.click(await screen.findByRole('button', { name: 'Next' }))

    // The form: a miss comes round again, after the word.
    expect(screen.getByText(/you missed this form last time, and it has been due since/)).toBeInTheDocument()
    await pick(user, drill.wrong[0])
    await user.click(await screen.findByRole('button', { name: 'Next' }))
    expect(left()).toBe('2')

    expect(screen.getByText(/this word has been due since/)).toBeInTheDocument()
    expect(screen.queryByText(card.en)).not.toBeInTheDocument()
    await user.keyboard(' ')
    expect(screen.getByText(card.en)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Got it' }))

    await pick(user, drill.answer)
    await user.click(await screen.findByRole('button', { name: 'Next' }))

    const done = screen.getByRole('region', { name: 'Review done' })
    expect(done).toHaveTextContent(/of 2 questions right the first time/)
    expect(done).toHaveTextContent('0 of 1 form right the first time')
    expect(done).toHaveTextContent('1 of 1 word right the first time')
    const after = readSaved(storage)
    expect(after.wordReviews.at(-1)).toMatchObject({ cardId: card.id, result: 'got-it' })
    expect(after.drillReviews.slice(1).map((r) => r.correct)).toEqual([false, true])
  })

  it('is offered on the Dashboard only when there is something to review', async () => {
    renderApp('/', { storage: storageWith({ attempts: [mistake], wordReviews: [dueWord] }) })
    const box = await screen.findByRole('region', { name: 'To review' })
    expect(box).toHaveTextContent('1 weak concept and 1 due word or form')
    expect(within(box).getByRole('link', { name: 'Start smart review' })).toHaveAttribute('href', '/practice/review')
  })

  it('is not offered to a new learner', async () => {
    renderApp('/')
    await screen.findByRole('heading', { level: 1, name: "오늘의 공부 Today's study" })
    expect(screen.queryByRole('link', { name: 'Start smart review' })).not.toBeInTheDocument()
  })
})
