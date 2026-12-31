import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { NotFoundPage } from '../../components/NotFoundPage'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { getChapterByNumber, getConcept, studyAnchorId, type Drill } from '../../content'
import { useChapterContent } from '../../content/useChapterContent'
import { useLearnerData } from '../../data/learnerDataContext'
import { parseChapterNumber } from '../../domain/chapterNumber'
import { mixGrammar } from '../../domain/drills/mixGrammar'
import { checkTyped, tidyTyped, type TypedResult } from '../../domain/drills/typedAnswer'
import { defaultMakeId, shuffle } from '../../domain/random'
import { buildReviewSession, cardStates, drillHistory, levelChanges, reviewStats } from '../../domain/words/spacedReview'
import { HowItWorks } from '../../practice/HowItWorks'
import { PillToggle } from '../../practice/PillToggle'
import { SessionSummary } from '../../practice/SessionSummary'
import links from '../../components/links.module.css'
import styles from '../../practice/practiceScreen.module.css'

const MARKERS = ['①', '②', '③', '④']

type DrillMode = 'choose' | 'type'
/*
  Choose or Type is a per-device convenience, like the listening speed: it lives outside learner data and backups.
  If storage is blocked, it starts at Choose next time.
*/
const MODE_KEY = 'kongbu:drill-mode'

function useDrillMode(): [DrillMode, (mode: DrillMode) => void] {
  const [mode, setMode] = useState<DrillMode>(() => {
    try {
      return localStorage.getItem(MODE_KEY) === 'type' ? 'type' : 'choose'
    } catch {
      return 'choose'
    }
  })
  function choose(next: DrillMode) {
    setMode(next)
    try {
      localStorage.setItem(MODE_KEY, next)
    } catch {
      // Storage blocked: the choice lasts for this visit only.
    }
  }
  return [mode, choose]
}

/** What was answered for the drill on screen, kept with how it was answered, so switching modes never changes it. */
type Answer =
  | { mode: 'choose'; text: string; correct: boolean }
  | { mode: 'type'; text: string; correct: boolean; result: TypedResult }

/**
 * Form drills: change a word into the right form, with the rule shown right after each answer.
 * Due drills come first, then up to ten new ones, taking turns between grammar points. `?concept=` limits it to one grammar point.
 */
export function DrillsPage({ now = () => new Date() }: { now?: () => Date }) {
  const chapterNumber = parseChapterNumber(useParams().chapterNumber)
  const chapter = chapterNumber === null ? undefined : getChapterByNumber(chapterNumber)
  const conceptId = useSearchParams()[0].get('concept')
  const { drills = [] } = useChapterContent(chapter?.id ?? '')
  const chosen = conceptId ? drills.filter((d) => d.conceptId === conceptId) : drills
  // A new visit to the same address ("Drill 10 more") starts a fresh session.
  const visit = useLocation().key
  useDocumentTitle(chapter ? `${chapter.number} ${chapter.titleKo} · Form drills` : 'Form drills')
  if (!chapter || chosen.length === 0) return <NotFoundPage />
  return (
    <DrillSession
      key={`${chapter.id}:${conceptId ?? 'all'}:${visit}`}
      chapterNumber={chapter.number}
      titleKo={chapter.titleKo}
      conceptId={conceptId}
      drills={chosen}
      now={now}
    />
  )
}

interface DrillSessionProps {
  chapterNumber: number
  titleKo: string
  conceptId: string | null
  drills: Drill[]
  now: () => Date
}

function DrillSession({ chapterNumber, titleKo, conceptId, drills, now }: DrillSessionProps) {
  const { data, recordDrillReview } = useLearnerData()
  // Chosen once when the page opens, like a quiz: answering doesn't reshuffle the session.
  const [queue, setQueue] = useState(() => buildReviewSession(mixGrammar(drills), drillHistory(data), now()))
  const [startSize] = useState(queue.length)
  // Where things stood when the session opened, so the summary can show what changed.
  const [opening] = useState(() => ({
    ids: queue.map((d) => d.id),
    states: cardStates(drillHistory(data)),
    stats: reviewStats(drills, drillHistory(data), now()),
  }))
  // Each drill's four forms in a shuffled order, fixed for this visit, so the answer's position teaches nothing.
  const [orders] = useState(() => new Map(drills.map((d) => [d.id, shuffle([d.answer, ...d.wrong])])))
  const [answer, setAnswer] = useState<Answer | null>(null)
  // Counts drills shown, so a missed drill coming round again gets a fresh, empty text box.
  const [turn, setTurn] = useState(0)
  const [mode, setMode] = useDrillMode()
  const [firstTry, setFirstTry] = useState({ right: 0, missed: new Set<string>() })
  const [saving, setSaving] = useState(false)
  const nextRef = useRef<HTMLButtonElement>(null)

  const drill = queue[0]
  const forms = drill ? orders.get(drill.id)! : []
  // Type mode is offered only where drills declare their typed forms; a drill without them is always chosen.
  const canType = drills.some((d) => d.typed)
  const typing = answer ? answer.mode === 'type' : mode === 'type' && Boolean(drill?.typed)
  const picked = answer?.mode === 'choose' ? answer.text : null
  const exitTo = `/learn/${chapterNumber}#drills`
  const concept = conceptId ? getConcept(conceptId) : undefined

  /** Saves one answer for the drill on screen. Ignored while one is saving or already given, so it can't count twice. */
  async function record(next: Answer) {
    if (!drill || answer !== null || saving) return
    const correct = next.correct
    setSaving(true)
    try {
      await recordDrillReview({
        id: defaultMakeId(),
        drillId: drill.id,
        chapterId: drill.chapterId,
        conceptId: drill.conceptId,
        chosen: next.text,
        correct,
        reviewedAt: now().toISOString(),
        ...(next.mode === 'type' ? { mode: 'typed' as const } : {}),
      })
    } finally {
      setSaving(false)
    }
    setAnswer(next)
    setFirstTry((f) => {
      if (f.missed.has(drill.id)) return f
      return correct ? { ...f, right: f.right + 1 } : { ...f, missed: new Set(f.missed).add(drill.id) }
    })
  }

  function choose(form: string) {
    if (!drill) return
    void record({ mode: 'choose', text: form, correct: form === drill.answer })
  }

  function check(typed: string) {
    if (!drill) return
    const text = tidyTyped(typed)
    // A blank answer is never checked (or marked wrong): the Check button stays off until something is typed.
    if (text === '') return
    const result = checkTyped(drill, text)
    void record({ mode: 'type', text, correct: result.kind === 'right', result })
  }

  function next() {
    if (!drill || answer === null) return
    // A missed form goes to the back of the line and comes round again before you finish.
    setQueue((q) => (answer.correct ? q.slice(1) : [...q.slice(1), q[0]]))
    setAnswer(null)
    setTurn((t) => t + 1)
  }

  // Move focus to Next once an answer is shown, so Enter continues and screen readers hear the result.
  useEffect(() => {
    if (answer !== null) nextRef.current?.focus()
  }, [answer])

  // Keys: 1–4 choose a form; Enter (on Next) continues. In Type mode the digits are left to the text box.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!drill || answer !== null || typing || event.altKey || event.ctrlKey || event.metaKey) return
      const n = Number(event.key)
      if (n >= 1 && n <= 4) {
        event.preventDefault()
        void choose(forms[n - 1])
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <>
      <header className={styles.bar}>
        <Link to={exitTo} className={styles.exit}>
          <span aria-hidden="true">✕</span> Exit
        </Link>
        <p className={styles.barTitle}>
          <span className={styles.num}>{chapterNumber}</span> <span lang="ko">{titleKo}</span>
          <span className={styles.barSub}> · Form drills{concept && <> · <span lang="ko">{concept.label}</span></>}</span>
        </p>
      </header>

      <main id="main" className={styles.main}>
        <h1 className={styles.visuallyHidden}>Form drills</h1>

        {drill ? (
          <>
            <HowItWorks
              id="drills"
              title="How form drills work"
              steps={
                mode === 'type' && canType
                  ? [
                      { text: 'Type the form of the word in Korean, then check it.', keys: ['Enter'] },
                      { text: 'See what it means and the rule behind it. Forms you miss come back before you finish.' },
                      { text: 'Go on to the next form.', keys: ['Enter'] },
                    ]
                  : [
                      { text: 'Choose the right form of the word.', keys: ['1–4'] },
                      { text: 'See what it means and the rule behind it. Forms you miss come back before you finish.' },
                      { text: 'Go on to the next form.', keys: ['Enter'] },
                    ]
              }
            />
            <div className={styles.metaRow}>
              <p className={styles.meta} aria-live="polite">
                <span className={styles.num}>{queue.length}</span> {queue.length === 1 ? 'form' : 'forms'} left
              </p>
              {canType && (
                <PillToggle
                  label="Answer by"
                  options={[
                    { value: 'choose', label: 'Choose' },
                    { value: 'type', label: 'Type' },
                  ]}
                  value={mode}
                  onChange={setMode}
                />
              )}
            </div>

            <fieldset className={styles.drill}>
              <legend className={styles.prompt}>
                <span lang="ko" className={styles.base}>
                  {drill.base}
                </span>{' '}
                <span className={styles.plus} aria-hidden="true">
                  +
                </span>
                <span className={styles.visuallyHidden}> with </span>{' '}
                <span lang="ko" className={styles.ending}>
                  {drill.ending}
                </span>
              </legend>
              {/* In Type mode the text box's own label gives the instruction, so it isn't said twice. */}
              {!typing && <p className={styles.ask}>Choose the right form.</p>}
              {drill.reviewStatus === 'draft' && <p className={styles.draft}>Draft form · not yet reviewed</p>}

              {typing ? (
                <TypedAnswer
                  key={turn}
                  answered={answer?.mode === 'type' ? answer : null}
                  busy={saving}
                  onCheck={check}
                />
              ) : (
              <div className={styles.choices}>
                {forms.map((form, i) => {
                  const isAnswer = form === drill.answer
                  const state =
                    picked === null ? 'open' : isAnswer ? 'correct' : form === picked ? 'incorrect' : 'other'
                  return (
                    <button
                      key={form}
                      type="button"
                      className={styles[state]}
                      disabled={picked !== null || saving}
                      onClick={() => void choose(form)}
                    >
                      <span className={styles.marker} aria-hidden="true">
                        {MARKERS[i]}
                      </span>
                      <span lang="ko" className={styles.form}>
                        {form}
                      </span>
                      {/* The space keeps screen readers from running the form and the tag together. */}
                      {state === 'correct' && <span className={styles.tag}> {picked === form ? 'Correct' : 'Correct answer'}</span>}
                      {state === 'incorrect' && <span className={styles.tag}> Your answer</span>}
                    </button>
                  )
                })}
              </div>
              )}
            </fieldset>

            {answer !== null && (
              <div className={styles.feedback} role="status">
                <p className={styles.result}>{resultLine(answer, drill)}</p>
                {answer.mode === 'type' && !answer.correct && (
                  <p>
                    You wrote{' '}
                    <span lang="ko" className={styles.typedWrong}>
                      {answer.text}
                    </span>
                  </p>
                )}
                {/* What the right form means, so a drill teaches meaning as well as spelling. */}
                <p className={styles.meaning}>
                  <span lang="ko" className={styles.meaningKo}>
                    {drill.answer}
                  </span>{' '}
                  <span className={styles.meaningEn}>{drill.meaning}</span>
                </p>
                <p>{drill.explanation}</p>
                <p>
                  <Link to={`/learn/${chapterNumber}#${studyAnchorId(drill.conceptId)}`} className={links.go}>Study this grammar in the lesson</Link>
                </p>
              </div>
            )}

            <div className={styles.controls}>
              {answer !== null && (
                <button ref={nextRef} type="button" className={buttons.primary} onClick={next}>
                  Next
                </button>
              )}
            </div>
          </>
        ) : (
          <DrillsDone
            drills={drills}
            opening={opening}
            practiced={startSize}
            rightFirstTime={firstTry.right}
            exitTo={exitTo}
            now={now}
          />
        )}
      </main>
    </>
  )
}

/** The first line of the feedback: right or not, and for typing, what exactly differed. */
function resultLine(answer: Answer, drill: Drill): string {
  if (answer.mode === 'choose') return answer.correct ? 'Right.' : 'Not quite.'
  if (answer.result.kind === 'right') return answer.text === drill.answer ? 'Right.' : `Right. ${answer.text} is correct too; this is the usual form:`
  if (answer.result.kind === 'spacing') return 'Not quite: the letters are right, but the spacing is different.'
  return 'Not quite.'
}

/**
 * The Korean text box for Type mode, with its Check button.
 * A Korean keyboard builds each syllable in steps (ㄷ, 다, 닦) and the text isn't final until that composition ends.
 * So Enter during composition never checks, and Check reads the box's own value at that moment, not an older copy.
 */
function TypedAnswer({
  answered,
  busy,
  onCheck,
}: {
  answered: { text: string; correct: boolean } | null
  busy: boolean
  onCheck: (text: string) => void
}) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const composing = useRef(false)
  const [text, setText] = useState('')
  const blank = tidyTyped(text) === ''

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function submit() {
    if (answered || busy || composing.current) return
    onCheck(inputRef.current?.value ?? text)
  }

  return (
    <form
      className={styles.typed}
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <label htmlFor={inputId} className={styles.typedLabel}>
        Type the form in Korean
      </label>
      <div className={styles.typedRow}>
        <input
          ref={inputRef}
          id={inputId}
          lang="ko"
          type="text"
          className={answered ? (answered.correct ? styles.inputRight : styles.inputWrong) : styles.input}
          value={answered ? answered.text : text}
          readOnly={answered !== null}
          maxLength={40}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="done"
          onChange={(event) => setText(event.target.value)}
          onCompositionStart={() => {
            composing.current = true
          }}
          onCompositionEnd={(event) => {
            composing.current = false
            setText(event.currentTarget.value)
          }}
          onKeyDown={(event) => {
            // Enter that only finishes a syllable (isComposing, or keyCode 229 in Safari) must not check the answer.
            if (event.key === 'Enter' && (event.nativeEvent.isComposing || composing.current || event.keyCode === 229)) {
              event.preventDefault()
            }
          }}
        />
        {!answered && (
          <button type="submit" className={buttons.primary} disabled={blank || busy}>
            Check
          </button>
        )}
      </div>
    </form>
  )
}

/** The session summary for form drills: what you achieved, then what comes next. */
function DrillsDone({
  drills,
  opening,
  practiced,
  rightFirstTime,
  exitTo,
  now,
}: {
  drills: Drill[]
  opening: { ids: string[]; states: ReturnType<typeof cardStates>; stats: ReturnType<typeof reviewStats> }
  practiced: number
  rightFirstTime: number
  exitTo: string
  now: () => Date
}) {
  const { data } = useLearnerData()
  const changes = levelChanges(opening.states, cardStates(drillHistory(data)), opening.ids)
  const answerById = new Map(drills.map((d) => [d.id, d.answer]))
  return (
    <SessionSummary
      unit="form"
      practiced={practiced}
      rightFirstTime={rightFirstTime}
      before={opening.stats}
      after={reviewStats(drills, drillHistory(data), now())}
      newlyLearned={changes.newlyLearned.map((id) => answerById.get(id) ?? id)}
      exitTo={exitTo}
      verb="Drill"
    />
  )
}
