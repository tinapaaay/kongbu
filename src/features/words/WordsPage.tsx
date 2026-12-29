import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { NotFoundPage } from '../../components/NotFoundPage'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { getChapterByNumber } from '../../content'
import { useChapterContent } from '../../content/useChapterContent'
import { useLearnerData } from '../../data/learnerDataContext'
import { parseChapterNumber } from '../../domain/chapterNumber'
import { defaultMakeId } from '../../domain/random'
import {
  buildReviewSession,
  cardsForLesson,
  cardStates,
  levelChanges,
  reviewStats,
  wordHistory,
  type WordCard,
} from '../../domain/words/spacedReview'
import { HowItWorks } from '../../practice/HowItWorks'
import { SessionSummary } from '../../practice/SessionSummary'
import { SpeakButton } from '../../practice/SpeakButton'
import styles from './WordsPage.module.css'

type FirstSide = 'ko' | 'en'

/**
 * Taps and clicks this soon after the meaning appears are ignored, so a double tap on "Show meaning" can't
 * grade a card by accident. Keys skip it: pressing Space then 2 is two deliberate keys, however fast.
 */
const GRADE_DELAY_MS = 300

/**
 * Flashcards for one chapter's vocabulary. Due words come first, then up to ten new ones.
 * Each answer is saved the moment you give it, so leaving halfway loses nothing.
 */
export function WordsPage({ now = () => new Date() }: { now?: () => Date }) {
  const chapterNumber = parseChapterNumber(useParams().chapterNumber)
  const chapter = chapterNumber === null ? undefined : getChapterByNumber(chapterNumber)
  const { lesson } = useChapterContent(chapter?.id ?? '')
  // A new visit to the same address ("Study 10 more") starts a fresh session.
  const visit = useLocation().key
  useDocumentTitle(chapter ? `${chapter.number} ${chapter.titleKo} · Words` : 'Words')
  if (!chapter || !lesson) return <NotFoundPage />
  return (
    <WordStudy
      key={`${chapter.id}:${visit}`}
      title={
        <>
          <span className={styles.num}>{chapter.number}</span> <span lang="ko">{chapter.titleKo}</span>
          <span className={styles.barSub}> · Words</span>
        </>
      }
      exitTo={`/learn/${chapter.number}#words`}
      cards={cardsForLesson(lesson)}
      now={now}
    />
  )
}

interface WordStudyProps {
  title: ReactNode
  exitTo: string
  exitLabel?: string
  cards: WordCard[]
  now: () => Date
}

/** One flashcard session, for a chapter's words or the learner's own cards. */
export function WordStudy({ title, exitTo, exitLabel, cards, now }: WordStudyProps) {
  const { data, recordWordReview } = useLearnerData()
  // The deck is chosen once when the page opens; answers given here don't reshuffle it.
  const [queue, setQueue] = useState(() => buildReviewSession(cards, wordHistory(data), now()))
  // Where things stood when the session opened, so the summary can show what changed.
  const [opening] = useState(() => ({
    ids: queue.map((c) => c.id),
    states: cardStates(wordHistory(data)),
    stats: reviewStats(cards, wordHistory(data), now()),
  }))
  const [missed, setMissed] = useState<ReadonlySet<string>>(new Set())
  const [shown, setShown] = useState(false)
  const [firstSide, setFirstSide] = useState<FirstSide>('ko')
  const [saving, setSaving] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  /** When the meaning appeared. A double tap on "Show meaning" must not also press the button that replaces it. */
  const shownAt = useRef(0)

  const card = queue[0]

  function show() {
    shownAt.current = performance.now()
    setShown(true)
  }

  async function grade(result: 'again' | 'got-it', from: 'pointer' | 'key' = 'pointer') {
    if (!card || saving) return
    if (from === 'pointer' && performance.now() - shownAt.current < GRADE_DELAY_MS) return
    setSaving(true)
    try {
      await recordWordReview({
        id: defaultMakeId(),
        cardId: card.id,
        chapterId: card.chapterId,
        result,
        reviewedAt: now().toISOString(),
      })
    } finally {
      setSaving(false)
    }
    if (result === 'again') setMissed((m) => new Set(m).add(card.id))
    // A missed word goes to the back of the line and comes round again before you finish.
    setQueue((q) => (result === 'again' ? [...q.slice(1), q[0]] : q.slice(1)))
    setShown(false)
    cardRef.current?.focus()
  }

  // Keys: Space or Enter shows the meaning; 1 is Again, 2 is Got it. L belongs to the Listen button.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!card || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target as HTMLElement | null
      if (target?.matches('a, button, input, textarea, select')) return
      if (!shown && (event.key === ' ' || event.key === 'Enter')) {
        event.preventDefault()
        show()
      } else if (shown && event.key === '1') {
        void grade('again', 'key')
      } else if (shown && event.key === '2') {
        void grade('got-it', 'key')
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
          {title}
        </p>
      </header>

      <main id="main" className={styles.main}>
        <h1 className={styles.visuallyHidden}>Word practice</h1>

        {card ? (
          <>
            <HowItWorks
              id="flashcards"
              title="How flashcards work"
              steps={[
                { text: 'Look at the word and say its meaning to yourself.' },
                { text: 'Hear the word whenever the Korean is showing.', keys: ['L'] },
                { text: 'Show the meaning to check.', keys: ['Space'] },
                { text: 'Choose Again if you missed it, or Got it if you knew it. Missed words come back before you finish.', keys: ['1', '2'] },
              ]}
            />
            <div className={styles.topRow}>
              <p className={styles.meta} aria-live="polite">
                <span className={styles.num}>{queue.length}</span> {queue.length === 1 ? 'card' : 'cards'} left
              </p>
              <div className={styles.switch} role="group" aria-label="Show first">
                <span className={styles.switchLabel}>Show first</span>
                <button
                  type="button"
                  className={firstSide === 'ko' ? styles.switchOn : styles.switchOff}
                  aria-pressed={firstSide === 'ko'}
                  onClick={() => setFirstSide('ko')}
                  lang="ko"
                >
                  한국어
                </button>
                <button
                  type="button"
                  className={firstSide === 'en' ? styles.switchOn : styles.switchOff}
                  aria-pressed={firstSide === 'en'}
                  onClick={() => setFirstSide('en')}
                >
                  English
                </button>
              </div>
            </div>

            <div ref={cardRef} tabIndex={-1} className={styles.card} aria-live="polite">
              {firstSide === 'ko' ? (
                <p className={styles.front} lang="ko">
                  {card.ko}
                </p>
              ) : (
                <p className={styles.frontEn}>{card.en}</p>
              )}
              {shown && (
                <div className={styles.answer}>
                  {firstSide === 'ko' ? (
                    <p className={styles.answerEn}>{card.en}</p>
                  ) : (
                    <p className={styles.answerKo} lang="ko">
                      {card.ko}
                    </p>
                  )}
                </div>
              )}
              {/* Only once the Korean is on screen, so neither the button nor its L key gives away a hidden answer. Keyed by card: the next card stops this one. */}
              {(firstSide === 'ko' || shown) && <SpeakButton key={card.id} text={card.ko} className={styles.listen} listenKey />}
            </div>

            <div className={styles.controls}>
              {shown ? (
                <>
                  {/* Keys make these new buttons, not the Show meaning button restyled, so nothing fades or moves under a finger. */}
                  <button key="again" type="button" className={buttons.secondary} disabled={saving} onClick={() => void grade('again')}>
                    Again
                  </button>
                  <button key="got-it" type="button" className={buttons.primary} disabled={saving} onClick={() => void grade('got-it')}>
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
        ) : (
          <WordsDone cards={cards} opening={opening} missed={missed} exitTo={exitTo} exitLabel={exitLabel} now={now} />
        )}
      </main>
    </>
  )
}

/** The session summary for flashcards: what you achieved, then what comes next. */
function WordsDone({
  cards,
  opening,
  missed,
  exitTo,
  exitLabel,
  now,
}: {
  cards: WordCard[]
  opening: { ids: string[]; states: ReturnType<typeof cardStates>; stats: ReturnType<typeof reviewStats> }
  missed: ReadonlySet<string>
  exitTo: string
  exitLabel?: string
  now: () => Date
}) {
  const { data } = useLearnerData()
  const after = cardStates(wordHistory(data))
  const changes = levelChanges(opening.states, after, opening.ids)
  const koById = new Map(cards.map((c) => [c.id, c.ko]))
  return (
    <SessionSummary
      unit="word"
      practiced={opening.ids.length}
      rightFirstTime={opening.ids.filter((id) => !missed.has(id)).length}
      before={opening.stats}
      after={reviewStats(cards, wordHistory(data), now())}
      newlyLearned={changes.newlyLearned.map((id) => koById.get(id) ?? id)}
      exitTo={exitTo}
      exitLabel={exitLabel}
      verb="Study"
    />
  )
}
