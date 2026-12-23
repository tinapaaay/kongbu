import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { SectionHeader } from '../../components/SectionHeader'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { useQuestionsById } from '../../content/useChapterContent'
import { StorageNotice } from '../../app/StorageNotice'
import { useLearnerData } from '../../data/learnerDataContext'
import type { MockSession } from '../../domain/learnerData'
import { formatClock, remainingMs, scoreMock } from '../../domain/mock/mockTest'
import { toPlayableQuestion } from '../../domain/quiz/playableQuestion'
import { quizReducer, unansweredQuestionIds, type QuizAction } from '../../domain/quiz/quizReducer'
import { QuestionCard } from './QuestionCard'
import quiz from './QuizPlayer.module.css'
import styles from './MockPlayer.module.css'

/** Time on one question is capped, so leaving the tab open doesn't inflate it. */
const MAX_VIEW_MS = 10 * 60 * 1000
/** The clock turns to its warning colour, and screen readers hear a reminder, at these points. */
const WARN_MS = 5 * 60 * 1000
const LAST_MINUTE_MS = 60 * 1000

interface MockPlayerProps {
  initial: MockSession
  /** The current time. Tests pass a fake clock. */
  now?: () => number
}

/**
 * A timed mock test. Like a real exam, nothing says right or wrong until it is submitted.
 * The deadline is saved with the test, so the time left is always worked out from the clock: a refresh, a closed app
 * or a phone in your pocket doesn't pause it. When time runs out the test submits itself, once.
 */
export function MockPlayer({ initial, now = Date.now }: MockPlayerProps) {
  const { saveMockSession, submitMock, discardMockSession } = useLearnerData()
  const navigate = useNavigate()
  const [session, dispatch] = useReducer(quizReducer<MockSession>, initial)
  const [clock, setClock] = useState(now)
  const [dialog, setDialog] = useState<'none' | 'submit' | 'exit'>('none')
  const [submitting, setSubmitting] = useState(false)
  const submitted = useRef(false)
  const questionRef = useRef<HTMLFieldSetElement>(null)
  const viewStartedAt = useRef<number | null>(null)
  const lastSaved = useRef(initial)
  const firstQuestionShown = useRef(true)
  useDocumentTitle('Mock test')

  const questionsById = useQuestionsById(session.chapterIds)
  const total = session.questionIds.length
  const index = session.currentIndex
  const questionId = session.questionIds[index]
  const question = questionsById.get(questionId)
  const playable = question ? toPlayableQuestion(question, session.choiceOrder[questionId]) : null
  const selected = session.answers[questionId]
  const unanswered = unansweredQuestionIds(session).map((id) => session.questionIds.indexOf(id) + 1)
  const answeredCount = total - unanswered.length
  const left = remainingMs(session, new Date(clock))
  const readyToSubmit = index === total - 1 || unanswered.length === 0

  // Tick once a second, and catch up at once when the app comes back to the front.
  useEffect(() => {
    const tick = () => setClock(now())
    const timer = window.setInterval(tick, 1000)
    document.addEventListener('visibilitychange', tick)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [now])

  // Save every change immediately, so a refresh resumes exactly here.
  useEffect(() => {
    if (session === lastSaved.current || submitted.current) return
    lastSaved.current = session
    void saveMockSession(session)
  }, [session, saveMockSession])

  useEffect(() => {
    viewStartedAt.current = now()
    if (firstQuestionShown.current) {
      firstQuestionShown.current = false
      return
    }
    questionRef.current?.focus()
  }, [index, now])

  function elapsedAction(): QuizAction | null {
    if (viewStartedAt.current === null) return null
    const ms = Math.min(now() - viewStartedAt.current, MAX_VIEW_MS)
    viewStartedAt.current = now()
    return ms > 0 ? { type: 'addTime', questionId, ms } : null
  }

  function move(action: QuizAction) {
    const time = elapsedAction()
    if (time) dispatch(time)
    dispatch(action)
  }

  async function submit() {
    // Once only, even if the clock runs out while the Submit dialog is being confirmed.
    if (submitted.current) return
    submitted.current = true
    setSubmitting(true)
    setDialog('none')
    const time = remainingMs(session, new Date(now())) > 0 ? elapsedAction() : null
    const final = time ? quizReducer(session, time) : session
    const scored = scoreMock(final, questionsById, new Date(now()))
    // Saving the result clears the unfinished test; the page then shows the results.
    await submitMock(scored.result, scored.attempts)
  }

  // Time's up: submit what there is. Also runs at once when a test is reopened after its deadline.
  useEffect(() => {
    if (left === 0) void submit()
  })

  async function discard() {
    navigate('/mock')
    await discardMockSession(session.id)
  }

  // Keyboard shortcuts, as in chapter quizzes: 1–4 choose an answer; ← → change question.
  // A layout effect starts listening before the screen appears, so a quick first key press is never lost.
  useLayoutEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (dialog !== 'none' || submitting || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target as HTMLElement | null
      if (target?.matches('input:not([type=radio]), textarea, select') || !playable) return
      const number = Number(event.key)
      if (number >= 1 && number <= 4) {
        event.preventDefault()
        dispatch({ type: 'select', questionId, choiceId: playable.choices[number - 1].id })
        return
      }
      const onRadio = target?.matches('input[type=radio]')
      if (event.key === 'ArrowRight' && !onRadio) move({ type: 'next' })
      if (event.key === 'ArrowLeft' && !onRadio) move({ type: 'previous' })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const low = left <= WARN_MS
  // Screen readers hear the time only at the two reminders, not every second.
  const reminder = left === 0 ? 'Time is up. Submitting your answers.' : left <= LAST_MINUTE_MS ? 'One minute left.' : low ? 'Five minutes left.' : ''

  return (
    <>
      <header className={quiz.bar}>
        <button type="button" className={quiz.exit} onClick={() => setDialog('exit')} disabled={submitting}>
          <span aria-hidden="true">✕</span> Exit
        </button>
        <p className={quiz.barTitle}>
          Mock test<span className={quiz.barSub}> · {session.chapterIds.length} {session.chapterIds.length === 1 ? 'chapter' : 'chapters'}</span>
        </p>
        <p className={`${styles.timer} ${low ? styles.timerLow : ''}`}>
          <span className={quiz.visuallyHidden}>Time left: </span>
          <span>{formatClock(left)}</span>
        </p>
      </header>
      <p className={quiz.visuallyHidden} aria-live="polite">{reminder}</p>

      <main id="main" className={quiz.main}>
        <StorageNotice />
        <h1 className={quiz.visuallyHidden}>Mock test</h1>
        <p className={`${quiz.meta} ${styles.rules}`}>
          No feedback until you submit. The clock keeps running if you leave, and the test submits itself when time runs out.
        </p>

        <div className={quiz.progressRow}>
          <nav aria-label="Questions">
            <ol className={quiz.navigator}>
              {session.questionIds.map((id, i) => {
                const answered = Boolean(session.answers[id])
                return (
                  <li key={id}>
                    <button
                      type="button"
                      className={`${quiz.dot} ${answered ? quiz.dotAnswered : ''}`}
                      aria-current={i === index ? 'step' : undefined}
                      aria-label={`Question ${i + 1}, ${answered ? 'answered' : 'not answered'}`}
                      onClick={() => move({ type: 'goTo', index: i })}
                    >
                      {i + 1}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>
          <p className={quiz.meta} aria-live="polite">
            <span className={quiz.num}>{answeredCount}</span> of <span className={quiz.num}>{total}</span> answered
          </p>
        </div>

        <SectionHeader kind="reading" labelKo="읽기" labelEn="Reading" as="h2" />

        {playable ? (
          <QuestionCard
            playable={playable}
            index={index}
            selected={selected}
            onSelect={(choiceId) => dispatch({ type: 'select', questionId, choiceId })}
            questionRef={questionRef}
          />
        ) : (
          <p role="alert" className={quiz.problem}>
            This question is no longer available. You can still submit the test.
          </p>
        )}

        <div className={quiz.controls}>
          <button type="button" className={buttons.secondary} onClick={() => move({ type: 'previous' })} disabled={index === 0}>
            ← Previous
          </button>
          <button type="button" className={readyToSubmit ? buttons.secondary : buttons.primary} onClick={() => move({ type: 'next' })} disabled={index === total - 1}>
            Next →
          </button>
          <button type="button" className={`${readyToSubmit ? buttons.primary : buttons.secondary} ${quiz.submit}`} onClick={() => setDialog('submit')} disabled={submitting}>
            Submit test
          </button>
        </div>
      </main>

      <ConfirmDialog
        open={dialog === 'submit'}
        title="Submit your mock test?"
        confirmLabel={unanswered.length > 0 ? 'Submit anyway' : 'Submit test'}
        cancelLabel="Go back"
        busy={submitting}
        onCancel={() => setDialog('none')}
        onConfirm={() => void submit()}
      >
        {unanswered.length > 0 ? (
          <p>
            <strong>{unanswered.length}</strong> {unanswered.length === 1 ? 'question is' : 'questions are'} unanswered: {unanswered.join(', ')}. Unanswered questions count as incorrect.
          </p>
        ) : (
          <p>All {total} questions are answered.</p>
        )}
        <p className={quiz.meta}>You can't change answers after submitting.</p>
      </ConfirmDialog>

      <ConfirmDialog
        open={dialog === 'exit'}
        title="Leave this mock test?"
        confirmLabel="Save and leave"
        cancelLabel="Keep going"
        onCancel={() => setDialog('none')}
        onConfirm={() => navigate('/mock')}
        destructiveAction={{ label: 'Discard test', onClick: () => void discard() }}
      >
        <p>Save and leave keeps your answers, but the clock keeps running: {formatClock(left)} left. If time runs out first, the test is scored when you come back.</p>
        <p>Discard test throws it away without scoring it.</p>
      </ConfirmDialog>
    </>
  )
}
