import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { makeAttempt, makeSession } from '../../domain/testFixtures'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'

const EUL = 'grammar.eul-geyo'
const WASTE = 'vocabulary.waste-disposal'
const CLEANING = 'vocabulary.cleaning'

// The clock is read once, so answers from the same quiz share one exact time. Reading it per answer let the
// milliseconds differ now and then, which made the order of same-quiz mistakes (and this test) flaky.
const NOW = Date.now()
const daysAgo = (n: number) => new Date(NOW - n * 86_400_000).toISOString()

/**
 * -(으)ㄹ게요: missed twice, both still open.
 * Waste words: missed once, still open.
 * Cleaning words: missed long ago, then fixed by answering the same question correctly later.
 */
function learnerWithMistakes() {
  return storageWith({
    sessions: [makeSession({ id: 'old', correctCount: 5, totalCount: 10 }), makeSession({ id: 'new', correctCount: 6, totalCount: 10 })],
    attempts: [
      makeAttempt({ questionId: 'ch11-q001', conceptId: CLEANING, isCorrect: false, sessionId: 'old', answeredAt: daysAgo(40), correctChoiceId: 'c', selectedChoiceId: 'a' }),
      makeAttempt({ questionId: 'ch11-q001', conceptId: CLEANING, isCorrect: true, sessionId: 'new', answeredAt: daysAgo(2), correctChoiceId: 'c', selectedChoiceId: 'c' }),
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, sessionId: 'new', answeredAt: daysAgo(2), correctChoiceId: 'b', selectedChoiceId: 'a' }),
      makeAttempt({ questionId: 'ch11-q006', conceptId: EUL, isCorrect: false, sessionId: 'new', answeredAt: daysAgo(2), correctChoiceId: 'd', selectedChoiceId: null }),
      makeAttempt({ questionId: 'ch11-q008', conceptId: WASTE, isCorrect: false, sessionId: 'new', answeredAt: daysAgo(2), correctChoiceId: 'b', selectedChoiceId: 'a' }),
    ],
  })
}

async function openMistakes(path = '/practice/mistakes', storage = learnerWithMistakes()) {
  const user = userEvent.setup()
  renderApp(path, { storage })
  await screen.findByRole('heading', { level: 1, name: '틀린 문제 Mistakes' })
  return { user }
}

function groupTitles() {
  return [...document.querySelectorAll('h2 button')].map((b) => b.textContent)
}

/** Opens one concept's row and returns its section. */
async function openGroup(user: ReturnType<typeof userEvent.setup>, name: string) {
  const group = screen.getByRole('region', { name })
  await user.click(within(group).getByRole('button', { name }))
  return group
}

function summary() {
  return screen.getByText(/open mistakes? across/).closest('p')!
}

describe('Mistake Review: list', () => {
  it('lists concepts with open mistakes, most open mistakes first, as closed rows', async () => {
    await openMistakes()
    expect(groupTitles()).toEqual(['-(으)ㄹ게요', '쓰레기 분리배출 어휘'])
    expect(screen.queryAllByRole('article')).toHaveLength(0)
    expect(summary()).toHaveTextContent('3 open mistakes across 2 concepts · 1 fixed')
  })

  it('opens and closes a concept', async () => {
    const { user } = await openMistakes()
    const group = await openGroup(user, '-(으)ㄹ게요')
    const toggle = within(group).getByRole('button', { name: '-(으)ㄹ게요' })
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(within(group).getAllByRole('article')).toHaveLength(2)
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(within(group).queryAllByRole('article')).toHaveLength(0)
  })

  it('leads with a smart review while anything is open', async () => {
    await openMistakes()
    expect(screen.getByRole('link', { name: 'Start smart review' })).toHaveAttribute('href', '/practice/review')
  })

  it('offers no smart review when every mistake is fixed', async () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q001', conceptId: CLEANING, isCorrect: false, sessionId: 'old', answeredAt: daysAgo(5) }),
      makeAttempt({ questionId: 'ch11-q001', conceptId: CLEANING, isCorrect: true, sessionId: 'new', answeredAt: daysAgo(2) }),
    ]
    await openMistakes('/practice/mistakes', storageWith({ attempts }))
    expect(screen.queryByRole('link', { name: 'Start smart review' })).not.toBeInTheDocument()
    expect(screen.getByText(/No open mistakes here/)).toBeInTheDocument()
  })

  it('offers a smart review for words that are due, even with no mistakes', async () => {
    const word = { id: 'w1', cardId: 'ch11.빗자루', chapterId: 'ch11', result: 'again' as const, reviewedAt: daysAgo(3) }
    await openMistakes('/practice/mistakes', storageWith({ wordReviews: [word] }))
    expect(screen.getByRole('link', { name: 'Start smart review' })).toBeInTheDocument()
    expect(screen.getByText(/words and forms that are due, from every chapter/)).toBeInTheDocument()
    expect(screen.getByText(/No mistakes yet/)).toBeInTheDocument()
  })

  it('hides your answer, the correct answer and the explanation until asked for', async () => {
    const { user } = await openMistakes()
    const group = await openGroup(user, '-(으)ㄹ게요')
    const [first, second] = within(group).getAllByRole('article')
    // The question can be tried again: all four choices, with nothing marked.
    expect(within(first).getByRole('list', { name: 'Choices' }).children).toHaveLength(4)
    expect(first.querySelector('details')).not.toHaveAttribute('open')
    expect(within(first).getByText('Your answer')).not.toBeVisible()
    expect(within(first).getByText('Correct')).not.toBeVisible()

    await user.click(within(first).getByText('Show answer'))
    expect(first.querySelector('dl')).toHaveTextContent('Your answer제가 음식을 만들을게요.Correct제가 창문을 닦을게요.')
    expect(within(first).getByText('Correct')).toBeVisible()
    expect(await within(first).findByText('Hide answer')).toBeInTheDocument()
    expect(second.querySelector('details')).not.toHaveAttribute('open')
    expect(within(second).getByText('Skipped')).toBeInTheDocument()
  })

  it('shows a question missed several times once, with the latest miss', async () => {
    const miss = { questionId: 'ch11-q008', conceptId: WASTE, isCorrect: false, correctChoiceId: 'b' as const }
    await openMistakes(
      '/practice/mistakes',
      storageWith({
        attempts: [
          makeAttempt({ ...miss, sessionId: 'old', answeredAt: daysAgo(9), selectedChoiceId: 'a' }),
          makeAttempt({ ...miss, sessionId: 'new', answeredAt: daysAgo(2), selectedChoiceId: 'c' }),
        ],
      }),
    )
    // The only concept starts open.
    const item = screen.getByRole('article')
    expect(item).toHaveTextContent(/Missed 2 times, last on/)
    expect(within(item).getByRole('link', { name: 'See that quiz' })).toHaveAttribute('href', '/quiz/new/results')
    expect(summary()).toHaveTextContent('1 open mistake across 1 concept')
    expect(screen.getByText('1 open')).toBeInTheDocument()
  })

  it('marks mistakes fixed by a later correct answer', async () => {
    const { user } = await openMistakes()
    await user.click(screen.getByRole('button', { name: 'Fixed' }))
    expect(groupTitles()).toEqual(['청소 어휘'])
    const group = screen.getByRole('region', { name: '청소 어휘' })
    expect(within(group).getByText('All fixed')).toBeInTheDocument()
    expect(within(group).getByText(/fixed \d+ \w+ \d{4}/)).toBeInTheDocument()
  })

  it('shows evidence for each concept and a link back to the lesson', async () => {
    const { user } = await openMistakes()
    const group = await openGroup(user, '-(으)ㄹ게요')
    expect(group).toHaveTextContent('Missed 2 times · 0/2 correct overall')
    expect(within(group).getByRole('link', { name: 'Study in Chapter 11 (p.155)' })).toHaveAttribute(
      'href',
      '/learn/11#study-grammar-eul-geyo',
    )
  })

  it('offers a review quiz only for concepts with open mistakes', async () => {
    await openMistakes('/practice/mistakes?status=all')
    const open = screen.getByRole('region', { name: '-(으)ㄹ게요' })
    const fixed = screen.getByRole('region', { name: '청소 어휘' })
    expect(within(open).getByRole('button', { name: /^Practice:/ })).toBeInTheDocument()
    expect(within(fixed).queryByRole('button', { name: /^Practice:/ })).not.toBeInTheDocument()
  })

  it('links open grammar mistakes to the AI tutor, but not word mistakes', async () => {
    const { user } = await openMistakes()
    await openGroup(user, '-(으)ㄹ게요')
    await openGroup(user, '쓰레기 분리배출 어휘')
    const links = screen.getAllByRole('link', { name: /^Practice with the AI tutor/ })
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['/learn/11/tutor?focus=grammar.eul-geyo'])
  })

  it('starts a short quiz on just that concept, missed questions included', async () => {
    const storage = learnerWithMistakes()
    const user = userEvent.setup()
    renderApp('/practice/mistakes', { storage })
    await screen.findByRole('heading', { level: 1, name: '틀린 문제 Mistakes' })
    await user.click(within(screen.getByRole('region', { name: '-(으)ㄹ게요' })).getByRole('button', { name: /^Practice:/ }))

    expect(await screen.findByRole('heading', { level: 1, name: "Review: I'll (promise or offer)" })).toBeInTheDocument()
    const quiz = readSaved(storage).practiceSession!
    expect(quiz).toMatchObject({ type: 'concept-review', conceptId: EUL })
    expect(quiz.questionIds).toEqual(expect.arrayContaining(['ch11-q004', 'ch11-q006']))
    expect(quiz.questionIds.length).toBeLessThanOrEqual(5)
  })

  it('links each mistake to the quiz it came from', async () => {
    const { user } = await openMistakes()
    const item = within(await openGroup(user, '쓰레기 분리배출 어휘')).getByRole('article')
    expect(within(item).getByRole('link', { name: 'See that quiz' })).toHaveAttribute('href', '/quiz/new/results')
  })
})

describe('Mistake Review: filters', () => {
  it('has a button for phones that opens the filters and says how many are on', async () => {
    const { user } = await openMistakes(`/practice/mistakes?chapter=ch11&range=30`)
    const toggle = screen.getByRole('button', { name: 'Filters (2 on)' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(screen.getByRole('button', { name: 'Filters' })).toBeInTheDocument()
  })

  it('switches between open, fixed and all, and keeps the choice when filters are cleared', async () => {
    const { user } = await openMistakes(`/practice/mistakes?range=30`)
    await user.click(screen.getByRole('button', { name: 'All' }))
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true')
    expect(groupTitles()).toEqual(['-(으)ㄹ게요', '쓰레기 분리배출 어휘', '청소 어휘'])
  })

  it('filters by concept and keeps the filter in the address', async () => {
    const { user } = await openMistakes()
    await user.selectOptions(screen.getByLabelText('Concept'), '쓰레기 분리배출 어휘')
    expect(groupTitles()).toEqual(['쓰레기 분리배출 어휘'])
    expect(summary()).toHaveTextContent('1 open mistake across 1 concept · 0 fixed')
  })

  it('opens already filtered from a link, as Results does', async () => {
    await openMistakes(`/practice/mistakes?chapter=ch11&concept=${EUL}`)
    expect(screen.getByLabelText('Chapter')).toHaveValue('ch11')
    expect(groupTitles()).toEqual(['-(으)ㄹ게요'])
  })

  it('filters by date', async () => {
    const { user } = await openMistakes()
    await user.selectOptions(screen.getByLabelText('Date'), 'Last 30 days')
    expect(groupTitles()).toEqual(['-(으)ㄹ게요', '쓰레기 분리배출 어휘'])
    expect(summary()).toHaveTextContent('· 0 fixed')
  })

  it('says when nothing matches, and clears filters', async () => {
    const { user } = await openMistakes(`/practice/mistakes?concept=${CLEANING}&range=7`)
    expect(screen.getByText('Nothing matches these filters.')).toBeInTheDocument()
    await user.click(screen.getAllByRole('button', { name: 'Clear filters' })[0])
    expect(groupTitles()).toHaveLength(2)
    expect(screen.getByLabelText('Date')).toHaveValue('all')
  })

  it('ignores an unknown date range in the address', async () => {
    await openMistakes('/practice/mistakes?range=forever')
    expect(screen.getByLabelText('Date')).toHaveValue('all')
    expect(groupTitles()).toHaveLength(2)
  })
})

describe('Mistake Review: empty states', () => {
  it('explains that mistakes appear after the first exam', async () => {
    await openMistakes('/practice/mistakes', storageWith({}))
    expect(screen.getByText(/No mistakes yet/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Choose a chapter' })).toHaveAttribute('href', '/learn')
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
  })

  it('celebrates nothing falsely when every answer was right', async () => {
    await openMistakes(
      '/practice/mistakes',
      storageWith({
        sessions: [makeSession({ correctCount: 1, totalCount: 1 })],
        attempts: [makeAttempt({ questionId: 'ch11-q001', isCorrect: true })],
      }),
    )
    expect(screen.getByText(/Every answer in your practice exams so far was correct/)).toBeInTheDocument()
  })
})
