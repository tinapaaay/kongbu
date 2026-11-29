import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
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
  reviewStats,
  type WordCard,
} from '../../domain/words/spacedReview'
import styles from './WordsPage.module.css'

type FirstSide = 'ko' | 'en'

/** Taps this soon after the meaning appears are ignored, so a double tap can't grade a card by accident. */
const GRADE_DELAY_MS = 300

/**
 * Flashcards for one chapter's vocabulary. Due words come first, then up to ten new ones.
 * Each answer is saved the moment you give it, so leaving halfway loses nothing.
 */
export function WordsPage({ now = () => new Date() }: { now?: () => Date }) {
  const chapterNumber = parseChapterNumber(useParams().chapterNumber)
  const chapter = chapterNumber === null ? undefined : getChapterByNumber(chapterNumber)
  const { lesson } = useChapterContent(chapter?.id ?? '')
  useDocumentTitle(chapter ? `${chapter.number} ${chapter.titleKo} · Words` : 'Words')
  if (!chapter || !lesson) return <NotFoundPage />
  return <WordStudy key={chapter.id} chapterNumber={chapter.number} titleKo={chapter.titleKo} cards={cardsForLesson(lesson)} now={now} />
}

interface WordStudyProps {
  chapterNumber: number
  titleKo: string
  cards: WordCard[]
  now: () => Date
}

function WordStudy({ chapterNumber, titleKo, cards, now }: WordStudyProps) {
  const { data, recordWordReview } = useLearnerData()
  // The deck is chosen once when the page opens; answers given here don't reshuffle it.
  const [queue, setQueue] = useState(() => buildReviewSession(cards, data.wordReviews, now()))
  const [startSize] = useState(queue.length)
  const [shown, setShown] = useState(false)
  const [firstSide, setFirstSide] = useState<FirstSide>('ko')
  const [counts, setCounts] = useState({ gotIt: 0, again: 0 })
  const [saving, setSaving] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  /** When the meaning appeared. A double tap on "Show meaning" must not also press the button that replaces it. */
  const shownAt = useRef(0)

  const card = queue[0]
  const exitTo = `/learn/${chapterNumber}#words`

  function show() {
    shownAt.current = performance.now()
    setShown(true)
  }

  async function grade(result: 'again' | 'got-it') {
    if (!card || saving || performance.now() - shownAt.current < GRADE_DELAY_MS) return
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
    setCounts((c) => (result === 'got-it' ? { ...c, gotIt: c.gotIt + 1 } : { ...c, again: c.again + 1 }))
    // A missed word goes to the back of the line and comes round again before you finish.
    setQueue((q) => (result === 'again' ? [...q.slice(1), q[0]] : q.slice(1)))
    setShown(false)
    cardRef.current?.focus()
  }

  // Keys: Space or Enter shows the meaning; 1 is Again, 2 is Got it.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!card || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target as HTMLElement | null
      if (target?.matches('a, button, input, textarea, select')) return
      if (!shown && (event.key === ' ' || event.key === 'Enter')) {
        event.preventDefault()
        show()
      } else if (shown && event.key === '1') {
        void grade('again')
      } else if (shown && event.key === '2') {
        void grade('got-it')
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
          <span className={styles.barSub}> · Words</span>
        </p>
      </header>

      <main id="main" className={styles.main}>
        <h1 className={styles.visuallyHidden}>Word practice</h1>

        {card ? (
          <>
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
              <p className={styles.group}>
                <span lang="ko">{card.groupKo}</span> · {card.groupEn}
              </p>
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
            <p className={styles.hint}>Keys: Space shows the meaning · 1 Again · 2 Got it</p>
          </>
        ) : (
          <Finished
            startSize={startSize}
            counts={counts}
            exitTo={exitTo}
            stats={reviewStats(cards, data.wordReviews, now())}
          />
        )}
      </main>
    </>
  )
}

function Finished({
  startSize,
  counts,
  exitTo,
  stats,
}: {
  startSize: number
  counts: { gotIt: number; again: number }
  exitTo: string
  stats: ReturnType<typeof reviewStats>
}) {
  return (
    <section className={styles.done} aria-labelledby="done-heading">
      <h2 id="done-heading" className={styles.doneTitle}>
        {startSize === 0 ? 'All caught up' : 'Done for today'}
      </h2>
      {startSize > 0 && (
        <p>
          You went through <span className={styles.num}>{startSize}</span> {startSize === 1 ? 'word' : 'words'}
          {counts.again > 0 && (
            <>
              {' '}
              and repeated the ones you missed (<span className={styles.num}>{counts.again}</span>{' '}
              {counts.again === 1 ? 'time' : 'times'})
            </>
          )}
          .
        </p>
      )}
      <p className={styles.meta}>
        <span className={styles.num}>{stats.learned}</span> of <span className={styles.num}>{stats.total}</span> words
        learned · <span className={styles.num}>{stats.fresh}</span> not seen yet
        {stats.nextDueOn && <> · next review {formatDay(stats.nextDueOn)}</>}
      </p>
      <div className={styles.controls}>
        <Link to={exitTo} className={buttons.primary}>
          Back to the chapter
        </Link>
      </div>
    </section>
  )
}

/** "tomorrow", or a short date like "Wed 3 Dec". */
function formatDay(day: string): string {
  const [y, m, d] = day.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  if (date.toDateString() === tomorrow.toDateString()) return 'tomorrow'
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}
