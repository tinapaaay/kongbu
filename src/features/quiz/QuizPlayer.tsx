import { useEffect, useReducer, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { SectionHeader } from '../../components/SectionHeader'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { HowItWorks } from '../../practice/HowItWorks'
import { quizKindLabel } from '../../practice/quizKindLabel'
import { getChapter, getConcept, studyAnchorId } from '../../content'
import { useQuestionsById } from '../../content/useChapterContent'
import { StorageNotice } from '../../app/StorageNotice'
import { useLearnerData } from '../../data/learnerDataContext'
import type { ActiveSession } from '../../domain/learnerData'
import { CHOICE_MARKERS, keepBlanksTogether, toPlayableQuestion } from '../../domain/quiz/playableQuestion'
import { quizReducer, unansweredQuestionIds, type QuizAction } from '../../domain/quiz/quizReducer'
import { scoreSession } from '../../domain/quiz/scoreSession'
import styles from './QuizPlayer.module.css'


/** Time on one question is capped, so leaving the tab open doesn't inflate it. */
const MAX_VIEW_MS = 10 * 60 * 1000

export function QuizPlayer({ initial }: { initial: ActiveSession }) {
  const { saveActiveSession, submitSession, discardSession } = useLearnerData()
  const navigate = useNavigate()
  const [session, dispatch] = useReducer(quizReducer, initial)
  const [dialog, setDialog] = useState<'none' | 'submit' | 'exit'>('none')
  const [submitting, setSubmitting] = useState(false)
  const questionRef = useRef<HTMLFieldSetElement>(null)
  const viewStartedAt = useRef<number | null>(null)
  const lastSaved = useRef(initial)
  const firstQuestionShown = useRef(true)

  const questionsById = useQuestionsById([session.chapterId])
  const chapter = getChapter(session.chapterId)
  const kind = quizKindLabel(session)
  useDocumentTitle(`${kind} · ${chapter?.titleKo ?? ''}`)

  const total = session.questionIds.length
  const index = session.currentIndex
  const questionId = session.questionIds[index]
  const question = questionsById.get(questionId)
  const playable = question ? toPlayableQuestion(question, session.choiceOrder[questionId]) : null
  const selected = session.answers[questionId]
  const guided = session.type === 'guided-study'
  const checkedIds = session.checkedQuestionIds ?? []
  const revealed = guided && checkedIds.includes(questionId)
  const allChecked = session.questionIds.every((id) => checkedIds.includes(id))
  const firstUnchecked = session.questionIds.findIndex((id) => !checkedIds.includes(id))
  const feedbackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (revealed) feedbackRef.current?.focus()
  }, [revealed, questionId])

  function checkAnswer() {
    if (!selected || revealed) return
    const time = elapsedAction()
    if (time) dispatch(time)
    dispatch({ type: 'check' })
    viewStartedAt.current = null
  }
  const answeredCount = total - unansweredQuestionIds(session).length

  // Save every change immediately, so a refresh resumes exactly here.
  useEffect(() => {
    if (session === lastSaved.current) return
    lastSaved.current = session
    void saveActiveSession(session)
  }, [session, saveActiveSession])

  // When the question changes: restart its timer and move focus to it so it is read aloud.
  useEffect(() => {
    viewStartedAt.current = Date.now()
    if (firstQuestionShown.current) {
      firstQuestionShown.current = false
      return
    }
    questionRef.current?.focus()
  }, [index])

  /** Time spent on the current question since it was shown. */
  function elapsedAction(): QuizAction | null {
    if (viewStartedAt.current === null || revealed) return null
    const ms = Math.min(Date.now() - viewStartedAt.current, MAX_VIEW_MS)
    viewStartedAt.current = Date.now()
    return ms > 0 ? { type: 'addTime', questionId, ms } : null
  }

  function move(action: QuizAction) {
    const time = elapsedAction()
    if (time) dispatch(time)
    dispatch(action)
  }

  async function submit() {
    if (submitting || (guided && !allChecked)) return
    setSubmitting(true)
    const time = elapsedAction()
    const final = time ? quizReducer(session, time) : session
    const scored = scoreSession(final, questionsById, new Date())
    // Saving the result clears the unfinished quiz; the page then shows the results.
    await submitSession(scored.session, scored.attempts)
  }

  /** Throws the quiz away unscored and returns to its chapter, where a new one can start. */
  async function discard() {
    // Leave first: once the quiz is cleared, this address would show "Quiz not found".
    navigate(chapter ? `/learn/${chapter.number}#practice` : '/')
    await discardSession(session.id)
  }

  // Keyboard shortcuts: 1–4 choose an answer; ← → change question (except inside the answer list,
  // where arrow keys already move between answers).
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (dialog !== 'none' || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target as HTMLElement | null
      const inTextField = target?.matches('input:not([type=radio]), textarea, select')
      if (inTextField || !playable) return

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

  const unanswered = unansweredQuestionIds(session).map((id) => session.questionIds.indexOf(id) + 1)
  const readyToSubmit = index === total - 1 || unanswered.length === 0

  return (
    <>
      <header className={styles.bar}>
        <button type="button" className={styles.exit} onClick={() => setDialog('exit')}>
          <span aria-hidden="true">✕</span> Exit quiz
        </button>
        <p className={styles.barTitle}>
          <span className={styles.num}>{chapter?.number}</span> <span lang="ko">{chapter?.titleKo}</span>
          <span className={styles.barSub}> · {kind}</span>
        </p>
      </header>

      <main id="main" className={styles.main}>
        <StorageNotice />
        <h1 className={guided ? styles.studyTitle : styles.visuallyHidden}>{kind}</h1>
        {guided ? (
          <HowItWorks
            id="tutor"
            title="How Study with tutor works"
            steps={[
              { text: 'Choose an answer.', keys: ['1–4'] },
              { text: 'Check it to see the right answer and why. Your first answer is locked once checked. The explanations are Kongbu’s own, not AI.' },
              { text: 'Go on to the next question. Finish after the last one.' },
            ]}
          />
        ) : (
          <HowItWorks
            id="quiz"
            title="How a quiz works"
            steps={[
              { text: 'Choose an answer.', keys: ['1–4'] },
              { text: 'Move between questions with Next and Previous, or tap a question number.', keys: ['←', '→'] },
              { text: 'Submit when you’re done. Answers and explanations appear after you submit.' },
            ]}
          />
        )}

        <div className={styles.progressRow}>
          <nav aria-label="Questions">
            <ol className={styles.navigator}>
              {session.questionIds.map((id, i) => {
                const answered = guided ? checkedIds.includes(id) : Boolean(session.answers[id])
                return (
                  <li key={id}>
                    <button
                      type="button"
                      className={`${styles.dot} ${answered ? styles.dotAnswered : ''}`}
                      aria-current={i === index ? 'step' : undefined}
                      aria-label={`Question ${i + 1}, ${guided ? (answered ? 'checked' : 'not checked') : (answered ? 'answered' : 'not answered')}`}
                      disabled={guided && firstUnchecked !== -1 && i > firstUnchecked}
                      onClick={() => move({ type: 'goTo', index: i })}
                    >
                      {i + 1}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>
          <p className={styles.meta} aria-live="polite">
            <span className={styles.num}>{guided ? checkedIds.length : answeredCount}</span> of <span className={styles.num}>{total}</span> {guided ? 'checked' : 'answered'}
          </p>
        </div>

        <SectionHeader kind="reading" labelKo="읽기" labelEn="Reading" as="h2" />

        {playable ? (
          <fieldset ref={questionRef} tabIndex={-1} className={styles.question}>
            <legend className={styles.prompt}>
              <span className={styles.num}>{index + 1}.</span> <span lang="ko">{playable.prompt}</span>
            </legend>
            {playable.reviewStatus === 'draft' && <p className={styles.draft}>Draft question · not yet reviewed</p>}
            {playable.reviewStatus === 'ai-reviewed' && (
              <p className={styles.draft}>Reviewed by AI · not teacher-checked</p>
            )}

            {playable.context && (
              <div className={styles.context} lang="ko">
                {keepBlanksTogether(playable.context.text)}
              </div>
            )}

            <div className={styles.choices}>
              {playable.choices.map((choice, i) => {
                const checked = selected === choice.id
                const correct = revealed && question?.correctChoiceId === choice.id
                const wrong = revealed && checked && !correct
                return (
                  <label key={choice.id} className={`${styles.choice} ${checked ? styles.choiceSelected : ''} ${correct ? styles.choiceCorrect : wrong ? styles.choiceWrong : ''}`}>
                    <input
                      type="radio"
                      name={`answer-${questionId}`}
                      value={choice.id}
                      checked={checked}
                      disabled={revealed}
                      onChange={() => dispatch({ type: 'select', questionId, choiceId: choice.id })}
                      className={styles.radio}
                    />
                    <span className={styles.marker} aria-hidden="true">
                      {CHOICE_MARKERS[i]}
                    </span>
                    <span lang="ko" className={styles.choiceText}>
                      {choice.text}
                    </span>
                    {(checked || correct) && <span className={styles.tag}>{correct ? (checked ? 'Your answer · Correct' : 'Correct answer') : wrong ? 'Your answer' : 'Selected'}</span>}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ) : (
          <p role="alert" className={styles.problem}>
            This question is no longer available. You can still submit the quiz, or exit and start a new one.
          </p>
        )}

        {revealed && question && (
          <div ref={feedbackRef} tabIndex={-1} className={`${styles.feedback} ${selected === question.correctChoiceId ? styles.feedbackCorrect : styles.feedbackWrong}`} role="region" aria-label="Answer feedback">
            <h2 className={styles.feedbackTitle}>{selected === question.correctChoiceId ? 'Right.' : 'Not quite.'}</h2>
            <p>{question.explanation}</p>
            <Link to={`/learn/${chapter?.number}#${studyAnchorId(question.conceptId)}`}>Review <span lang="ko">{getConcept(question.conceptId)?.label ?? 'this'}</span> in the lesson</Link>
          </div>
        )}


        {guided ? (
          <div className={styles.controls}>
            <button type="button" className={buttons.secondary} onClick={() => move({ type: 'previous' })} disabled={index === 0}>← Previous</button>
            {!revealed ? (
              <button type="button" className={buttons.primary} onClick={checkAnswer} disabled={!selected}>Check answer</button>
            ) : index < total - 1 ? (
              <button type="button" className={buttons.primary} onClick={() => move({ type: 'next' })}>Next question →</button>
            ) : (
              <button type="button" className={buttons.primary} onClick={submit} disabled={!allChecked || submitting}>Finish study</button>
            )}
          </div>
        ) : <>
        {/* One main button at a time: Next while you work through the quiz,
            Submit once you reach the last question or have answered everything. */}
        <div className={styles.controls}>
          <button
            type="button"
            className={buttons.secondary}
            onClick={() => move({ type: 'previous' })}
            disabled={index === 0}
          >
            ← Previous
          </button>
          <button
            type="button"
            className={readyToSubmit ? buttons.secondary : buttons.primary}
            onClick={() => move({ type: 'next' })}
            disabled={index === total - 1}
          >
            Next →
          </button>
          <button
            type="button"
            className={`${readyToSubmit ? buttons.primary : buttons.secondary} ${styles.submit}`}
            onClick={() => setDialog('submit')}
          >
            Submit quiz
          </button>
        </div>
        </>}

      </main>

      <ConfirmDialog
        open={dialog === 'submit'}
        title="Submit your quiz?"
        confirmLabel={unanswered.length > 0 ? 'Submit anyway' : 'Submit quiz'}
        cancelLabel="Go back"
        busy={submitting}
        onCancel={() => setDialog('none')}
        onConfirm={submit}
      >
        {unanswered.length > 0 ? (
          <p>
            <strong>{unanswered.length}</strong> {unanswered.length === 1 ? 'question is' : 'questions are'} unanswered:{' '}
            {unanswered.join(', ')}. Unanswered questions count as incorrect.
          </p>
        ) : (
          <p>All {total} questions are answered.</p>
        )}
        <p className={styles.meta}>You can't change answers after submitting.</p>
      </ConfirmDialog>

      <ConfirmDialog
        open={dialog === 'exit'}
        title="Leave this quiz?"
        confirmLabel="Save and leave"
        cancelLabel="Keep going"
        onCancel={() => setDialog('none')}
        onConfirm={() => navigate('/')}
        destructiveAction={{ label: 'Discard quiz', onClick: () => void discard() }}
      >
        <p>Save and leave keeps your answers, so you can resume from the dashboard or the chapter page.</p>
        <p>Discard quiz throws it away without scoring it, so you can start a different one.</p>
      </ConfirmDialog>
    </>
  )
}
