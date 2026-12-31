import { use, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { formatDate } from '../../components/formatDate'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { getChapter, getConcept, hasContent, loadChapterContent, studyAnchorId } from '../../content'
import { useLearnerData } from '../../data/learnerDataContext'
import { CHOICE_MARKERS, keepBlanksTogether } from '../../domain/quiz/playableQuestion'
import { scoreSession } from '../../domain/quiz/scoreSession'
import { defaultMakeId } from '../../domain/random'
import { buildSmartReview, smartReviewChapterIds, type ReviewItem } from '../../domain/review/smartReview'
import { smartReviewSessionId } from '../../domain/review/smartReviewId'
import { cardsForLesson, localDay } from '../../domain/words/spacedReview'
import { ownWordCards } from '../../domain/words/ownCards'
import { HowItWorks } from '../../practice/HowItWorks'
import screen from '../../practice/practiceScreen.module.css'
import { SpeakButton } from '../../practice/SpeakButton'
import links from '../../components/links.module.css'
import styles from './SmartReviewPage.module.css'

/** As in Word practice: taps this soon after the meaning appears are ignored, so a double tap can't grade a card. */
const GRADE_DELAY_MS = 300

/**
 * Smart Review: open mistakes, weak concepts, and due words and forms from every chapter, in one short session.
 * Each answer is saved the moment it is given, by the same rules as everywhere else, so leaving halfway loses nothing.
 */
export function SmartReviewPage({ now = () => new Date() }: { now?: () => Date }) {
  useDocumentTitle('Smart review')
  // A new visit to the same address ("Review more") starts a fresh review.
  return <LoadedReview key={useLocation().key} now={now} />
}

function LoadedReview({ now }: { now: () => Date }) {
  const { data } = useLearnerData()
  // Chosen once, so answering here never starts another download.
  const [chapterIds] = useState(() => smartReviewChapterIds(data, now()).filter(hasContent))
  // Start every download together, then wait for each.
  const loading = chapterIds.map(loadChapterContent)
  const contents = loading.map((chapter) => use(chapter))
  return (
    <ReviewSession
      now={now}
      build={() =>
        buildSmartReview({
          data,
          questions: contents.flatMap((c) => c.questions),
          drills: contents.flatMap((c) => c.drills ?? []),
          cards: [...contents.flatMap((c) => (c.lesson ? cardsForLesson(c.lesson) : [])), ...ownWordCards(data.ownCards)],
          now: now(),
        })
      }
    />
  )
}

const KINDS = [
  { kind: 'question', one: 'question', many: 'questions' },
  { kind: 'form', one: 'form', many: 'forms' },
  { kind: 'word', one: 'word', many: 'words' },
] as const

function ReviewSession({ build, now }: { build: () => ReviewItem[]; now: () => Date }) {
  const { submitSession, recordDrillReview, recordWordReview } = useLearnerData()
  const [items] = useState(build)
  const [queue, setQueue] = useState(items)
  const [reviewId] = useState(defaultMakeId)
  const [missed, setMissed] = useState<ReadonlySet<string>>(new Set())
  const [picked, setPicked] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  // Counts items shown, so one that comes round again starts fresh.
  const [turn, setTurn] = useState(0)
  const itemRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const item = queue[0]

  /** Saves one answer, once. Returns false if one is already being saved. */
  async function save(correct: boolean, write: () => Promise<void>) {
    if (!item || saving) return false
    setSaving(true)
    try {
      await write()
    } finally {
      setSaving(false)
    }
    if (!correct) setMissed((m) => new Set(m).add(item.id))
    return true
  }

  function advance(again: boolean) {
    setQueue((q) => (again ? [...q.slice(1), q[0]] : q.slice(1)))
    setPicked(null)
    setTurn((t) => t + 1)
    itemRef.current?.focus()
  }

  async function choose(value: string) {
    if (!item || item.kind === 'word' || picked !== null) return
    const at = now()
    const saved =
      item.kind === 'question'
        ? await save(value === item.question.correctChoiceId, () => {
            const scored = scoreSession(
              {
                id: smartReviewSessionId(reviewId, item.id),
                type: 'concept-review',
                chapterId: item.question.chapterId,
                conceptId: item.question.conceptId,
                startedAt: at.toISOString(),
                questionIds: [item.id],
                choiceOrder: { [item.id]: item.choiceOrder },
                answers: { [item.id]: value as ReviewChoice },
                durationsMs: {},
                currentIndex: 0,
              },
              new Map([[item.id, item.question]]),
              at,
            )
            return submitSession(scored.session, scored.attempts)
          })
        : await save(value === item.drill.answer, () =>
            recordDrillReview({
              id: defaultMakeId(),
              drillId: item.id,
              chapterId: item.drill.chapterId,
              conceptId: item.drill.conceptId,
              chosen: value,
              correct: value === item.drill.answer,
              reviewedAt: at.toISOString(),
            }),
          )
    if (saved) setPicked(value)
  }

  async function grade(result: 'again' | 'got-it') {
    if (item?.kind !== 'word') return
    const saved = await save(result === 'got-it', () =>
      recordWordReview({ id: defaultMakeId(), cardId: item.id, chapterId: item.card.chapterId, result, reviewedAt: now().toISOString() }),
    )
    if (saved) advance(result === 'again')
  }

  useEffect(() => {
    if (picked !== null) nextRef.current?.focus()
  }, [picked])

  return (
    <>
      <header className={screen.bar}>
        <Link to="/" className={screen.exit}>
          <span aria-hidden="true">✕</span> Exit
        </Link>
        <p className={screen.barTitle}>Smart review</p>
      </header>

      <main id="main" className={screen.main}>
        <h1 className={screen.visuallyHidden}>Smart review</h1>
        {item ? (
          <>
            <HowItWorks
              id="smart-review"
              title="How smart review works"
              steps={[
                { text: 'It mixes questions from concepts you missed with words and forms due today, from every chapter you’ve studied.' },
                { text: 'Each one says why it was chosen.' },
                { text: 'Choose an answer to see the result right away.', keys: ['1–4'] },
                { text: 'For a word, show the meaning, then choose Again or Got it.', keys: ['Space', '1', '2'] },
                { text: 'Words and forms you miss come back before you finish. Every answer is saved as you go.' },
              ]}
            />
            <p className={screen.meta} aria-live="polite">
              <span className={screen.num}>{queue.length}</span> left
            </p>
            <div ref={itemRef} tabIndex={-1} className={styles.item}>
              <p className={styles.why}>
                <strong>Why this one:</strong> {reasonText(item, now())}
              </p>
              {item.kind === 'word' ? (
                <WordItem key={turn} item={item} saving={saving} onGrade={(result) => void grade(result)} />
              ) : (
                <ChoiceItem key={turn} item={item} picked={picked} saving={saving} onChoose={(value) => void choose(value)} />
              )}
            </div>
            {picked !== null && item.kind !== 'word' && (
              <>
                <Feedback item={item} picked={picked} />
                <div className={screen.controls}>
                  {/* A missed form comes round again. A question doesn't: seeing its answer a minute ago proves nothing. */}
                  <button ref={nextRef} type="button" className={buttons.primary} onClick={() => advance(item.kind === 'form' && picked !== item.drill.answer)}>
                    Next
                  </button>
                </div>
              </>
            )}
          </>
        ) : (
          <ReviewDone items={items} missed={missed} now={now} />
        )}
      </main>
    </>
  )
}

type ReviewChoice = Extract<ReviewItem, { kind: 'question' }>['question']['correctChoiceId']

function reasonText(item: ReviewItem, today: Date): ReactNode {
  const { reason } = item
  if (reason.kind === 'missed') return `you ${reason.skipped ? 'skipped' : 'missed'} this question on ${formatDate(reason.at)}.`
  if (reason.kind === 'weak-concept') {
    const concept = item.kind === 'question' ? getConcept(item.question.conceptId) : undefined
    return `you have ${reason.openMistakes} open ${reason.openMistakes === 1 ? 'mistake' : 'mistakes'} in ${concept?.labelEn ?? 'this concept'}.`
  }
  const what = item.kind === 'form' ? 'form' : 'word'
  // Midday, so the date can't slip a day in any time zone.
  const due = reason.dueOn === localDay(today) ? 'is due today' : `has been due since ${formatDate(`${reason.dueOn}T12:00:00`)}`
  return reason.missedLast ? `you missed this ${what} last time, and it ${due}.` : `this ${what} ${due}.`
}

type ChoiceItemProps = {
  item: Exclude<ReviewItem, { kind: 'word' }>
  picked: string | null
  saving: boolean
  onChoose: (value: string) => void
}

/** A question or a form: four answer rows, with the result shown as soon as one is chosen. */
function ChoiceItem({ item, picked, saving, onChoose }: ChoiceItemProps) {
  const answer = answerOf(item)
  const rows =
    item.kind === 'question'
      ? item.choiceOrder.map((id) => ({ value: id as string, text: item.question.choices.find((c) => c.id === id)!.text }))
      : item.forms.map((form) => ({ value: form, text: form }))

  // Keys: 1–4 choose; Enter (on Next) continues.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (picked !== null || event.altKey || event.ctrlKey || event.metaKey) return
      const row = rows[Number(event.key) - 1]
      if (!row) return
      event.preventDefault()
      onChoose(row.value)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <fieldset className={screen.drill}>
      {item.kind === 'question' ? (
        <>
          <legend className={styles.question} lang="ko">
            {item.question.prompt}
          </legend>
          <div className={styles.afterQuestion}>
            {item.question.reviewStatus === 'draft' && <p className={screen.draft}>Draft question · not yet reviewed</p>}
            {item.question.reviewStatus === 'ai-reviewed' && <p className={screen.draft}>Reviewed by AI · not teacher-checked</p>}
            {item.question.context && (
              <div className={styles.context} lang="ko">
                {keepBlanksTogether(item.question.context.text)}
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <legend className={screen.prompt}>
            <span lang="ko">{item.drill.base}</span>{' '}
            <span className={screen.plus} aria-hidden="true">
              +
            </span>
            <span className={screen.visuallyHidden}> with </span>{' '}
            <span lang="ko" className={screen.ending}>
              {item.drill.ending}
            </span>
          </legend>
          <p className={screen.ask}>Choose the right form.</p>
          {item.drill.reviewStatus === 'draft' && <p className={screen.draft}>Draft form · not yet reviewed</p>}
        </>
      )}
      <div className={screen.choices}>
        {rows.map((row, i) => {
          const state = picked === null ? 'open' : row.value === answer ? 'correct' : row.value === picked ? 'incorrect' : 'other'
          return (
            <button key={row.value} type="button" className={screen[state]} disabled={picked !== null || saving} onClick={() => onChoose(row.value)}>
              <span className={screen.marker} aria-hidden="true">
                {CHOICE_MARKERS[i]}
              </span>
              <span lang="ko" className={screen.form}>
                {row.text}
              </span>
              {state === 'correct' && <span className={screen.tag}> {picked === row.value ? 'Correct' : 'Correct answer'}</span>}
              {state === 'incorrect' && <span className={screen.tag}> Your answer</span>}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

function answerOf(item: ChoiceItemProps['item']): string {
  return item.kind === 'question' ? item.question.correctChoiceId : item.drill.answer
}

function Feedback({ item, picked }: { item: ChoiceItemProps['item']; picked: string }) {
  const { chapterId, conceptId, explanation } = item.kind === 'question' ? item.question : item.drill
  return (
    <div className={screen.feedback} role="status">
      <p className={screen.result}>{picked === answerOf(item) ? 'Right.' : 'Not quite.'}</p>
      {item.kind === 'form' && (
        <p className={screen.meaning}>
          <span lang="ko" className={screen.meaningKo}>
            {item.drill.answer}
          </span>{' '}
          <span className={screen.meaningEn}>{item.drill.meaning}</span>
        </p>
      )}
      <p>{explanation}</p>
      <p>
        <Link to={`/learn/${getChapter(chapterId)?.number}#${studyAnchorId(conceptId)}`} className={links.go}>
          <span>Study this in Chapter {getChapter(chapterId)?.number}</span>
        </Link>
      </p>
    </div>
  )
}

/** A flashcard, Korean first. */
function WordItem({ item, saving, onGrade }: { item: Extract<ReviewItem, { kind: 'word' }>; saving: boolean; onGrade: (result: 'again' | 'got-it') => void }) {
  const [shown, setShown] = useState(false)
  const shownAt = useRef(0)

  function show() {
    shownAt.current = performance.now()
    setShown(true)
  }

  function tap(result: 'again' | 'got-it') {
    if (performance.now() - shownAt.current >= GRADE_DELAY_MS) onGrade(result)
  }

  // Keys: Space or Enter shows the meaning; 1 is Again, 2 is Got it. L belongs to the Listen button.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if ((event.target as HTMLElement | null)?.matches('a, button, input, textarea, select')) return
      if (!shown && (event.key === ' ' || event.key === 'Enter')) {
        event.preventDefault()
        show()
      } else if (shown && event.key === '1') onGrade('again')
      else if (shown && event.key === '2') onGrade('got-it')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <>
      <div className={styles.card} aria-live="polite">
        <p className={styles.word} lang="ko">
          {item.card.ko}
        </p>
        {shown && <p className={styles.meaning}>{item.card.en}</p>}
        <SpeakButton text={item.card.ko} listenKey />
      </div>
      <div className={screen.controls}>
        {shown ? (
          <>
            <button key="again" type="button" className={buttons.secondary} disabled={saving} onClick={() => tap('again')}>
              Again
            </button>
            <button key="got-it" type="button" className={buttons.primary} disabled={saving} onClick={() => tap('got-it')}>
              Got it
            </button>
          </>
        ) : (
          <button key="show" type="button" className={buttons.primary} onClick={show}>
            Show meaning
          </button>
        )}
      </div>
    </>
  )
}

/** The end of a review: each kind counted on its own, then what is left. */
function ReviewDone({ items, missed, now }: { items: ReviewItem[]; missed: ReadonlySet<string>; now: () => Date }) {
  const { data } = useLearnerData()
  const more = items.length > 0 && smartReviewChapterIds(data, now()).length > 0
  return (
    <section className={screen.done} aria-labelledby="review-done">
      <h2 id="review-done" className={screen.doneTitle}>
        {items.length === 0 ? 'Nothing to review right now' : 'Review done'}
      </h2>
      {items.length === 0 ? (
        <p>Questions you miss, and words and forms you’ve studied, come back here when it’s time.</p>
      ) : (
        <ul className={styles.results}>
          {KINDS.map(({ kind, one, many }) => {
            const asked = items.filter((i) => i.kind === kind)
            if (asked.length === 0) return null
            return (
              <li key={kind}>
                <span className={screen.num}>{asked.filter((i) => !missed.has(i.id)).length}</span> of{' '}
                <span className={screen.num}>{asked.length}</span> {asked.length === 1 ? one : many} right the first time
              </li>
            )
          })}
        </ul>
      )}
      <div className={screen.controls}>
        {more && (
          <Link to="/practice/review" className={buttons.secondary}>
            Review more
          </Link>
        )}
        <Link to="/" className={buttons.primary}>
          Back to the dashboard
        </Link>
      </div>
    </section>
  )
}
