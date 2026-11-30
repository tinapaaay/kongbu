import { useEffect, useState } from 'react'
import styles from './ProgressMeter.module.css'

export interface MeterCounts {
  learned: number
  practicing: number
  total: number
}

interface ProgressMeterProps extends MeterCounts {
  /** "word" or "form", for the labels. */
  unit: string
  /** Where the bar starts before growing to the counts above (the session summary's one animation). */
  from?: Pick<MeterCounts, 'learned' | 'practicing'>
}

const percent = (n: number, total: number) => (total === 0 ? 0 : (n / total) * 100)

/**
 * DESIGN.md "Progress meter": learned (Success) and practicing (Primary) on a beige track, with a written legend,
 * so progress shows even on day one, before anything counts as learned.
 */
export function ProgressMeter({ learned, practicing, total, unit, from }: ProgressMeterProps) {
  // Start at `from`, then grow to the real counts on the next frame, so the change is visible.
  const [shown, setShown] = useState(from ?? { learned, practicing })
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown({ learned, practicing }))
    return () => cancelAnimationFrame(frame)
  }, [learned, practicing])

  const fresh = Math.max(0, total - learned - practicing)
  const plural = (n: number) => `${unit}${n === 1 ? '' : 's'}`
  return (
    <div className={styles.meter}>
      <div
        className={styles.track}
        role="img"
        aria-label={`${learned} learned, ${practicing} practicing, ${fresh} not started, of ${total} ${plural(total)}`}
      >
        <span className={styles.learned} style={{ width: `${percent(shown.learned, total)}%` }} />
        <span className={styles.practicing} style={{ width: `${percent(shown.practicing, total)}%` }} />
      </div>
      <ul className={styles.legend} aria-hidden="true">
        <li>
          <span className={`${styles.swatch} ${styles.swatchLearned}`} />
          <span className={styles.num}>{learned}</span> learned
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.swatchPracticing}`} />
          <span className={styles.num}>{practicing}</span> practicing
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.swatchFresh}`} />
          <span className={styles.num}>{fresh}</span> not started
        </li>
      </ul>
    </div>
  )
}
