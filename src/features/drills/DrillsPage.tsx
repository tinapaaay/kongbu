import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { NotFoundPage } from '../../components/NotFoundPage'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { getChapterByNumber, getConcept, type Drill } from '../../content'
import { useChapterContent } from '../../content/useChapterContent'
import { useLearnerData } from '../../data/learnerDataContext'
import { parseChapterNumber } from '../../domain/chapterNumber'
import { defaultMakeId, shuffle } from '../../domain/random'
import { buildReviewSession, cardStates, drillHistory, levelChanges, reviewStats } from '../../domain/words/spacedReview'
import { HowItWorks } from '../../practice/HowItWorks'
import { SessionSummary } from '../../practice/SessionSummary'
import styles from '../../practice/practiceScreen.module.css'

const MARKERS = ['①', '②', '③', '④']

/**
 * Form drills: change a word into the right form, with the rule shown right after each answer.
 * Due drills come first, then up to ten new ones. `?concept=` limits it to one grammar point.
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
  const [queue, setQueue] = useState(() => buildReviewSession(drills, drillHistory(data), now()))
  const [startSize] = useState(queue.length)
  // Where things stood when the session opened, so the summary can show what changed.
  const [opening] = useState(() => ({
    ids: queue.map((d) => d.id),
    states: cardStates(drillHistory(data)),
    stats: reviewStats(drills, drillHistory(data), now()),
  }))
  // Each drill's four forms in a shuffled order, fixed for this visit, so the answer's position teaches nothing.
  const [orders] = useState(() => new Map(drills.map((d) => [d.id, shuffle([d.answer, ...d.wrong])])))
  const [picked, setPicked] = useState<string | null>(null)
  const [firstTry, setFirstTry] = useState({ right: 0, missed: new Set<string>() })
  const [saving, setSaving] = useState(false)
  const nextRef = useRef<HTMLButtonElement>(null)

  const drill = queue[0]
  const forms = drill ? orders.get(drill.id)! : []
  const exitTo = `/learn/${chapterNumber}#drills`
  const concept = conceptId ? getConcept(conceptId) : undefined

  async function choose(form: string) {
    if (!drill || picked !== null || saving) return
    const correct = form === drill.answer
    setSaving(true)
    try {
      await recordDrillReview({
        id: defaultMakeId(),
        drillId: drill.id,
        chapterId: drill.chapterId,
        conceptId: drill.conceptId,
        chosen: form,
        correct,
        reviewedAt: now().toISOString(),
      })
    } finally {
      setSaving(false)
    }
    setPicked(form)
    setFirstTry((f) => {
      if (f.missed.has(drill.id)) return f
      return correct ? { ...f, right: f.right + 1 } : { ...f, missed: new Set(f.missed).add(drill.id) }
    })
  }

  function next() {
    if (!drill || picked === null) return
    // A missed form goes to the back of the line and comes round again before you finish.
    setQueue((q) => (picked === drill.answer ? q.slice(1) : [...q.slice(1), q[0]]))
    setPicked(null)
  }

  // Move focus to Next once an answer is shown, so Enter continues and screen readers hear the result.
  useEffect(() => {
    if (picked !== null) nextRef.current?.focus()
  }, [picked])

  // Keys: 1–4 choose a form; Enter (on Next) continues.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!drill || picked !== null || event.altKey || event.ctrlKey || event.metaKey) return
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
              steps={[
                { text: 'Choose the right form of the word.', keys: ['1–4'] },
                { text: 'See what it means and the rule behind it. Forms you miss come back before you finish.' },
                { text: 'Go on to the next form.', keys: ['Enter'] },
              ]}
            />
            <p className={styles.meta} aria-live="polite">
              <span className={styles.num}>{queue.length}</span> {queue.length === 1 ? 'form' : 'forms'} left
            </p>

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
              <p className={styles.ask}>Choose the right form.</p>
              {drill.reviewStatus === 'draft' && <p className={styles.draft}>Draft form · not yet reviewed</p>}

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
            </fieldset>

            {picked !== null && (
              <div className={styles.feedback} role="status">
                <p className={styles.result}>{picked === drill.answer ? 'Right.' : 'Not quite.'}</p>
                {/* What the right form means, so a drill teaches meaning as well as spelling. */}
                <p className={styles.meaning}>
                  <span lang="ko" className={styles.meaningKo}>
                    {drill.answer}
                  </span>{' '}
                  <span className={styles.meaningEn}>{drill.meaning}</span>
                </p>
                <p>{drill.explanation}</p>
              </div>
            )}

            <div className={styles.controls}>
              {picked !== null && (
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
