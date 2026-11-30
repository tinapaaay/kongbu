import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { formatReviewDay } from '../../components/formatDate'
import type { WordStats } from '../../domain/words/spacedReview'
import { ProgressMeter } from '../../practice/ProgressMeter'
import styles from './StudyTile.module.css'

interface StudyTileProps {
  /** The heading's id, so the jump bar can link here. */
  id: string
  kind: 'vocabulary' | 'grammar'
  labelKo: string
  labelEn: string
  /** One line: what this is. */
  description: string
  stats: WordStats
  /** "word" or "form", for "8 words due today". */
  unit: string
  /** What the button starts with: due items plus up to ten new ones. */
  toStudy: number
  verb: string
  to: string
}

/** DESIGN.md "Practice area": a small tile for words or form drills, above the chapter's practice exam. */
export function StudyTile({ id, kind, labelKo, labelEn, description, stats, unit, toStudy, verb, to }: StudyTileProps) {
  const plural = (n: number) => `${n} ${unit}${n === 1 ? '' : 's'}`
  return (
    <section className={`${styles.tile} ${styles[kind]}`} aria-labelledby={id}>
      <h2 id={id} className={styles.title}>
        <span lang="ko">{labelKo}</span> <span className={styles.english}>{labelEn}</span>
      </h2>
      <p className={styles.description}>{description}</p>
      <ProgressMeter unit={unit} total={stats.total} learned={stats.learned} practicing={stats.practicing} />
      <p className={styles.status}>
        <Waiting stats={stats} plural={plural} />
      </p>
      {stats.fresh < stats.total && stats.learned < stats.total && (
        <p className={styles.description}>A {unit} counts as learned after you get it right on 3 different days.</p>
      )}
      <div className={styles.action}>
        <Link to={to} className={buttons.secondary}>
          {toStudy > 0 ? `${verb} ${plural(toStudy)}` : `Open ${labelEn.toLowerCase()}`}
        </Link>
      </div>
    </section>
  )
}

/** One plain phrase about what is waiting, most urgent first. */
function Waiting({ stats, plural }: { stats: WordStats; plural: (n: number) => string }) {
  if (stats.due > 0) return <>{plural(stats.due)} due today</>
  if (stats.fresh === stats.total) return <>{plural(stats.total)} to start</>
  if (stats.fresh > 0) {
    return (
      <>
        {stats.total - stats.fresh} of {plural(stats.total)} practiced. {stats.fresh} not started yet.
      </>
    )
  }
  return <>All caught up.{stats.nextDueOn && <> Next review {formatReviewDay(stats.nextDueOn)}.</>}</>
}
