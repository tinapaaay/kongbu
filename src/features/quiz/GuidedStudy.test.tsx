import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { conceptIdsForChapter, questions } from '../../content/allContent'
import { activeSessionSchema } from '../../domain/learnerData'
import { chapterProgress } from '../../domain/progress/chapterProgress'
import { listMistakes } from '../../domain/progress/mistakes'
import { buildChapterSession } from '../../domain/quiz/buildSession'
import { quizReducer } from '../../domain/quiz/quizReducer'
import { scoreSession } from '../../domain/quiz/scoreSession'
import { seededRandom } from '../../domain/random'
import { createBackup, parseBackup } from '../../data/backup'
import { MemoryStorage } from '../../data/storage'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith, unfinished } from '../../test/seed'

const now = new Date('2026-11-30T05:00:00Z')
const byId = new Map(questions.map((q) => [q.id, q]))

function makeStudy() {
  const result = buildChapterSession({ chapterId: 'ch11', questions, attempts: [], now, mode: 'guided-study', random: seededRandom(42) })
  if (!result.ok) throw new Error('Expected study questions')
  return result.session
}

describe('Study with tutor', () => {
  it('starts from the lesson with the existing chapter bank', async () => {
    const storage = new MemoryStorage()
    renderApp('/learn/11', { storage })
    const user = userEvent.setup()
    await user.click((await screen.findAllByRole('button', { name: 'Study with tutor' }))[0])
    await screen.findByRole('button', { name: 'Submit answer' })
    const saved = readSaved(storage).practiceSession!
    expect(saved.type).toBe('guided-study')
    expect(saved.questionIds).toHaveLength(10)
    expect(saved.questionIds.every((id) => byId.get(id)?.chapterId === 'ch11')).toBe(true)
  })

  it('reveals feedback only after checking, locks the first answer, and survives refresh and backup', async () => {
    const study = makeStudy()
    const storage = storageWith(unfinished(study))
    const view = renderApp(`/quiz/${study.id}`, { storage })
    const user = userEvent.setup()
    const question = byId.get(study.questionIds[0])!
    const wrong = question.choices.find((c) => c.id !== question.correctChoiceId)!
    expect(await screen.findByRole('button', { name: 'Submit answer' })).toBeDisabled()
    expect(screen.queryByText(question.explanation)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Question 2, not checked' })).toBeDisabled()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('group')).toHaveAccessibleName(/^1\./)
    await user.click(screen.getByRole('radio', { name: wrong.text }))
    expect(screen.queryByText(question.explanation)).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Submit answer' }))
    const feedback = screen.getByRole('region', { name: 'Answer feedback' })
    expect(feedback).toHaveTextContent('Not quite')
    expect(feedback).toHaveTextContent(question.explanation)
    for (const radio of screen.getAllByRole('radio')) expect(radio).toBeDisabled()
    await user.keyboard('1234')
    expect(readSaved(storage).practiceSession?.answers[question.id]).toBe(wrong.id)
    expect(activeSessionSchema.parse(readSaved(storage).practiceSession).checkedQuestionIds).toContain(question.id)
    const backup = parseBackup(createBackup(readSaved(storage), now))
    expect(backup.ok && backup.data.practiceSession?.checkedQuestionIds).toContain(question.id)
    view.unmount()
    renderApp(`/quiz/${study.id}`, { storage })
    expect(await screen.findByRole('region', { name: 'Answer feedback' })).toHaveTextContent(question.explanation)
    expect(screen.getByRole('button', { name: 'Next question →' })).toBeEnabled()
  })

  it('finishes with first-answer results and mistakes without creating an exam score', async () => {
    const study = makeStudy()
    const storage = storageWith(unfinished(study))
    renderApp(`/quiz/${study.id}`, { storage })
    const user = userEvent.setup()
    await screen.findByRole('button', { name: 'Submit answer' })
    for (let i = 0; i < study.questionIds.length; i++) {
      const question = byId.get(study.questionIds[i])!
      const choice = question.choices.find((c) => i === 0 ? c.id !== question.correctChoiceId : c.id === question.correctChoiceId)!
      await user.click(within(screen.getByRole('group')).getByRole('radio', { name: choice.text }))
      await user.click(screen.getByRole('button', { name: 'Submit answer' }))
      expect(screen.getByRole('region', { name: 'Answer feedback' })).toHaveTextContent(i === 0 ? 'Not quite.' : 'Right.')
      if (i < study.questionIds.length - 1) await user.click(screen.getByRole('button', { name: 'Next question →' }))
    }
    await user.click(screen.getByRole('button', { name: 'Finish study' }))
    await screen.findByRole('heading', { name: '결과 Results', level: 1 })
    const saved = readSaved(storage)
    expect(saved.practiceSession).toBeNull()
    expect(saved.sessions[0]).toMatchObject({ type: 'guided-study', correctCount: 9, totalCount: 10 })
    expect(listMistakes(saved.attempts)).toHaveLength(1)
    const progress = chapterProgress('ch11', saved, conceptIdsForChapter('ch11'))
    expect(progress.status).toBe('practiced')
    expect(progress.latestScore).toBeUndefined()
    expect(screen.getByText(/first-answer practice score, not an exam score/)).toBeInTheDocument()
  })

  it('offers a first exam after an all-correct study session, without inventing a prior exam score', async () => {
    const study = makeStudy()
    const scored = scoreSession({
      ...study,
      checkedQuestionIds: study.questionIds,
      answers: Object.fromEntries(study.questionIds.map((id) => [id, byId.get(id)!.correctChoiceId])),
    }, byId, now)
    const storage = storageWith({ sessions: [scored.session], attempts: scored.attempts })
    const view = renderApp('/', { storage })
    expect(await screen.findByText('You have practiced this chapter. Take a practice exam to assess chapter mastery.')).toBeInTheDocument()
    view.unmount()
    renderApp('/learn/11', { storage })
    expect(await screen.findAllByRole('button', { name: 'Start practice exam' })).toHaveLength(2)
    expect(screen.queryByRole('button', { name: 'Take another practice exam' })).not.toBeInTheDocument()
  })

  it('can study with the tutor while a practice exam stays saved, then resume the exam untouched', async () => {
    const exam = buildChapterSession({ chapterId: 'ch11', questions, attempts: [], now, random: seededRandom(1) })
    if (!exam.ok) throw new Error('Expected an exam')
    const half = quizReducer(exam.session, { type: 'select', questionId: exam.session.questionIds[0], choiceId: 'b' })
    const storage = storageWith(unfinished(half))
    const view = renderApp('/learn/11', { storage })
    const user = userEvent.setup()
    const card = await screen.findByRole('region', { name: /Practice exam/ })
    expect(within(card).getByRole('button', { name: /Resume practice exam/ })).toBeInTheDocument()
    await user.click(within(card).getByRole('button', { name: 'Study with tutor' }))
    await screen.findByRole('button', { name: 'Submit answer' })
    const saved = readSaved(storage)
    expect(saved.practiceSession?.type).toBe('guided-study')
    expect(saved.activeSession).toEqual(half)
    view.unmount()
    renderApp(`/quiz/${half.id}`, { storage })
    expect(await screen.findByRole('group', { name: /^1\./ })).toBeInTheDocument()
    expect(screen.getAllByRole('radio').find((r) => (r as HTMLInputElement).checked)).toBeDefined()
  })

  it('enforces checking and locking in the rules, not just disabled buttons', () => {
    const study = makeStudy()
    const id = study.questionIds[0]
    expect(quizReducer(study, { type: 'check' })).toBe(study)
    expect(quizReducer(study, { type: 'next' })).toBe(study)
    expect(quizReducer(study, { type: 'goTo', index: 9 }).currentIndex).toBe(0)
    expect(() => scoreSession(study, byId, now)).toThrow(/Check every answer/)
    const selected = quizReducer(study, { type: 'select', questionId: id, choiceId: 'a' })
    const checked = quizReducer(selected, { type: 'check' })
    expect(quizReducer(checked, { type: 'check' })).toBe(checked)
    expect(quizReducer(checked, { type: 'select', questionId: id, choiceId: 'b' })).toBe(checked)
    expect(quizReducer(checked, { type: 'next' }).currentIndex).toBe(1)
  })
})
