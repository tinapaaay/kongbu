import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { questions } from '../../content/allContent'
import type { ChapterId } from '../../content/schemas'
import type { ActiveSession, MockSession } from '../../domain/learnerData'
import { buildMockSession, scoreMock } from '../../domain/mock/mockTest'
import { buildChapterSession } from '../../domain/quiz/buildSession'
import { seededRandom, sequentialIds } from '../../domain/random'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'

const byId = new Map(questions.map((q) => [q.id, q]))

/** A fixed mock test that started `startedMsAgo` before now, on the real clock (the player reads the real time). */
function makeMock(startedMsAgo = 0, chapterIds: ChapterId[] = ['ch9', 'ch10']): MockSession {
  const result = buildMockSession({
    chapterIds,
    questions,
    now: new Date(Date.now() - startedMsAgo),
    random: seededRandom(3),
    makeId: sequentialIds('mock'),
  })
  if (!result.ok) throw new Error('expected a mock test')
  return result.session
}

function makeExam(): ActiveSession {
  const result = buildChapterSession({ chapterId: 'ch11', questions, attempts: [], now: new Date(), random: seededRandom(1), makeId: sequentialIds('exam') })
  if (!result.ok) throw new Error('expected an exam')
  return result.session
}

describe('Mock test: starting', () => {
  it('starts with the chapters you have studied, saves the test in its own slot, and leaves an unfinished exam alone', async () => {
    const exam = makeExam()
    const storage = storageWith({
      activeSession: { ...exam, type: 'chapter-practice' },
      chapterVisits: { ch9: { firstAt: '2026-12-01T00:00:00.000Z', lastAt: '2026-12-01T00:00:00.000Z' }, ch10: { firstAt: '2026-12-02T00:00:00.000Z', lastAt: '2026-12-02T00:00:00.000Z' } },
    })
    const user = userEvent.setup()
    renderApp('/mock', { storage })

    expect(await screen.findByRole('button', { name: 'Studied (2)' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByText('Choose one by one'))
    expect(screen.getByRole('checkbox', { name: /^9/ })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: /^10/ })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: /^11/ })).not.toBeChecked()
    expect(screen.getByText(/not an official EPS-TOPIK exam/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Start 25-minute test \(2 chapters\)/ }))
    await screen.findByRole('group', { name: /^1\./ })

    const saved = readSaved(storage)
    expect(saved.mockSession?.questionIds).toHaveLength(20)
    expect(new Set(saved.mockSession!.questionIds.map((id) => byId.get(id)!.chapterId))).toEqual(new Set(['ch9', 'ch10']))
    expect(saved.activeSession?.id).toBe(exam.id)
    expect(screen.getByText(/^2[45]:\d\d$/)).toBeInTheDocument()
  })

  it('needs at least one chapter', async () => {
    const user = userEvent.setup()
    renderApp('/mock')
    await user.click(await screen.findByText('Choose one by one'))
    await user.click(screen.getByRole('button', { name: 'Clear' }))
    await user.click(screen.getByRole('button', { name: /^Start 25-minute test$/ }))
    expect(screen.getByRole('alert')).toHaveTextContent('Choose at least one chapter.')
  })

  it('picks a whole book in one tap, and shows no quick choice once the chapters differ', async () => {
    const user = userEvent.setup()
    renderApp('/mock')
    const all = await screen.findByRole('button', { name: 'All chapters (60)' })
    const book2 = screen.getByRole('button', { name: 'Book 2 (30)' })
    expect(all).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByRole('button', { name: /^Studied/ })).not.toBeInTheDocument()

    await user.click(book2)
    expect(all).toHaveAttribute('aria-pressed', 'false')
    expect(book2).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Start 25-minute test (30 chapters)' })).toBeInTheDocument()

    await user.click(screen.getByText('Choose one by one'))
    expect(screen.getByRole('checkbox', { name: /^30/ })).not.toBeChecked()
    await user.click(screen.getByRole('checkbox', { name: /^31/ }))
    expect(book2).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('button', { name: 'Start 25-minute test (29 chapters)' })).toBeInTheDocument()
  })

  it('offers to resume an unfinished mock test instead of starting another', async () => {
    const mock = makeMock(5 * 60_000)
    renderApp('/mock', { storage: storageWith({ mockSession: mock }) })
    expect(await screen.findByRole('link', { name: 'Resume mock test' })).toHaveAttribute('href', `/mock/${mock.id}`)
    expect(screen.getByText(/About 2\d:\d\d left/)).toBeInTheDocument()
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })
})

describe('Mock test: taking it', () => {
  it('saves answers as you go and shows no right or wrong before submitting', async () => {
    const mock = makeMock()
    const storage = storageWith({ mockSession: mock })
    const user = userEvent.setup()
    renderApp(`/mock/${mock.id}`, { storage })
    const question = await screen.findByRole('group', { name: /^1\./ })
    await user.click(within(question).getAllByRole('radio')[0])

    expect(Object.keys(readSaved(storage).mockSession!.answers)).toEqual([mock.questionIds[0]])
    expect(screen.queryByText(byId.get(mock.questionIds[0])!.explanation)).not.toBeInTheDocument()
    expect(screen.queryByText(/Correct answer|Your answer · Correct/)).not.toBeInTheDocument()
  })

  it('resumes after a reload with the time that is really left, and warns in the last five minutes', async () => {
    const mock = makeMock(22 * 60_000)
    renderApp(`/mock/${mock.id}`, { storage: storageWith({ mockSession: mock }) })
    await screen.findByRole('group', { name: /^1\./ })
    expect(screen.getByText(/^[23]:\d\d$/)).toBeInTheDocument()
    expect(screen.getByText('Five minutes left.')).toBeInTheDocument()
  })

  it('submits by hand and shows the score by chapter, without touching chapter exam results', async () => {
    const mock = makeMock()
    const storage = storageWith({ mockSession: mock })
    const user = userEvent.setup()
    renderApp(`/mock/${mock.id}`, { storage })
    await screen.findByRole('group', { name: /^1\./ })
    await user.click(screen.getByRole('button', { name: 'Submit test' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Submit anyway' }))

    expect(await screen.findByRole('heading', { name: '모의시험 결과 Mock test results' })).toBeInTheDocument()
    const saved = readSaved(storage)
    expect(saved.mockSession).toBeNull()
    expect(saved.mockResults).toHaveLength(1)
    expect(saved.mockResults[0]).toMatchObject({ correctCount: 0, totalCount: 20, timedOut: false })
    expect(saved.sessions).toHaveLength(0)
    expect(screen.getByRole('link', { name: /^9/ })).toHaveAttribute('href', '/learn/9')
    expect(screen.getByRole('link', { name: /^10/ })).toHaveAttribute('href', '/learn/10')
  })

  it('submits itself exactly once when reopened after time ran out', async () => {
    const mock = makeMock(26 * 60_000)
    const answered = { ...mock, answers: { [mock.questionIds[0]]: byId.get(mock.questionIds[0])!.correctChoiceId } }
    const storage = storageWith({ mockSession: answered })
    renderApp(`/mock/${mock.id}`, { storage })

    expect(await screen.findByText(/Time ran out, so the test was submitted/)).toBeInTheDocument()
    const saved = readSaved(storage)
    expect(saved.mockResults).toHaveLength(1)
    expect(saved.mockResults[0]).toMatchObject({ timedOut: true, correctCount: 1, submittedAt: mock.deadline })
    expect(saved.attempts.filter((a) => a.sessionId === mock.id)).toHaveLength(20)
    expect(saved.mockSession).toBeNull()
  })
})

describe('Mock test: afterwards', () => {
  it('lists missed mock questions in Mistakes, linked back to the mock test', async () => {
    const mock = makeMock(26 * 60_000, ['ch10'])
    const { result, attempts } = scoreMock(mock, byId, new Date())
    renderApp('/practice/mistakes', { storage: storageWith({ mockResults: [result], attempts }) })
    const concept = within((await screen.findAllByRole('region', { name: /./ })).at(-1)!).getByRole('button', { expanded: false })
    await userEvent.setup().click(concept)
    const links = await screen.findAllByRole('link', { name: 'See that mock test' })
    expect(links[0]).toHaveAttribute('href', `/mock/${mock.id}/results`)
  })
})
