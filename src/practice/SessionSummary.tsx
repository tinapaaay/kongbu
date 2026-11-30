import { Link, useLocation } from 'react-router'
import buttons from '../components/buttons.module.css'
import { formatReviewDay } from '../components/formatDate'
import type { WordStats } from '../domain/words/spacedReview'
import { ProgressMeter } from './ProgressMeter'
import styles from './SessionSummary.module.css'

interface SessionSummaryProps {
  /** "word" or "form". */
  unit: string
  /** How many items this session started with. 0 means nothing was due or new. */
  practiced: number
  /** Items answered right the first time they came up in this session. */
  rightFirstTime: number
  /** Stats when the session opened and now, so the bar can grow from one to the other. */
  before: WordStats
  after: WordStats
  movedUp: number
  /** Korean of each item that became learned in this session. */
  newlyLearned: string[]
  exitTo: string
  /** "Study" or "Drill", for the button that starts the next batch. */
  verb: string
}

/**
 * DESIGN.md "Session summary": what you achieved first (a big number, the bar growing, what moved up),
 * then what comes next. It reports only what really happened; it never invents praise.
 */
export function SessionSummary({ unit, practiced, rightFirstTime, before, after, movedUp, newlyLearned, exitTo, verb }: SessionSummaryProps) {
  const { pathname, search } = useLocation()
  const plural = (n: number) => `${unit}${n === 1 ? '' : 's'}`
  const more = Math.min(after.fresh, 10) + after.due

  return (
    <section className={styles.summary} aria-labelledby="done-heading">
      <h2 id="done-heading" className={styles.title}>
        {practiced === 0 ? 'All caught up' : 'Done for today'}
      </h2>

      {practiced > 0 && (
        <p className={styles.headline}>
          <span className={styles.bigNumber}>{practiced}</span> {plural(practiced)} practiced
        </p>
      )}

      <ProgressMeter
        unit={unit}
        total={after.total}
        learned={after.learned}
        practicing={after.practicing}
        from={practiced > 0 ? { learned: before.learned, practicing: before.practicing } : undefined}
      />

      {practiced > 0 && (
        <ul className={styles.wins}>
          <li>
            <span className={styles.check} aria-hidden="true">✓</span>
            <span>
              <span className={styles.num}>{rightFirstTime}</span> of <span className={styles.num}>{practiced}</span> right
              the first time
            </span>
          </li>
          {movedUp > 0 && (
            <li>
              <span className={styles.check} aria-hidden="true">✓</span>
              <span>
                <span className={styles.num}>{movedUp}</span> {plural(movedUp)} moved up a level
              </span>
            </li>
          )}
          {newlyLearned.length > 0 && (
            <li className={styles.learned}>
              <span className={styles.check} aria-hidden="true">✓</span>
              <span>
                Learned today:{' '}
                <span lang="ko" className={styles.learnedWords}>
                  {newlyLearned.join(', ')}
                </span>
              </span>
            </li>
          )}
        </ul>
      )}

      {after.nextDueOn && (
        <p className={styles.next}>
          Next review {formatReviewDay(after.nextDueOn)}: <span className={styles.num}>{after.nextDueCount}</span>{' '}
          {plural(after.nextDueCount)}. Coming back on different days is what makes them stick.
        </p>
      )}

      <div className={styles.controls}>
        <Link to={exitTo} className={buttons.primary}>
          Back to the chapter
        </Link>
        {more > 0 && (
          // Same address, new visit (a new history entry has a new key): the page opens a fresh session.
          <Link to={`${pathname}${search}`} className={buttons.secondary}>
            {verb} {more} more
          </Link>
        )}
      </div>
    </section>
  )
}
