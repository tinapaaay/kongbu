import { useState } from 'react'
import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { SectionHeader } from '../../components/SectionHeader'
import type { Drill } from '../../content/schemas'
import { useLearnerData } from '../../data/learnerDataContext'
import { factsFromDrills, NEW_WORDS_PER_SESSION, reviewStats } from '../../domain/words/spacedReview'
import styles from './WordPracticeCard.module.css'

/** DESIGN.md "Form drills": quick conjugation practice for all of this chapter's grammar. Only chapters with drills show it. */
export function FormDrillCard({ chapterNumber, drills }: { chapterNumber: number; drills: Drill[] }) {
  const { data } = useLearnerData()
  const [today] = useState(() => new Date())
  if (drills.length === 0) return null
  const stats = reviewStats(drills, factsFromDrills(data.drillReviews), today)
  const toDo = stats.due + Math.min(stats.fresh, NEW_WORDS_PER_SESSION)

  return (
    <section className={`${styles.card} ${styles.grammarBorder}`} aria-labelledby="drills">
      <SectionHeader kind="grammar" labelKo="형태 연습" labelEn="Form drills" id="drills" />
      <p>
        Quick practice changing words into this chapter’s grammar forms, like 닦다 → 닦아야 돼요. You see the rule right
        after each answer, and forms you miss come back sooner.
      </p>
      <p className={styles.meta}>
        <span className={styles.num}>{stats.due}</span> due today · <span className={styles.num}>{stats.fresh}</span>{' '}
        new · <span className={styles.num}>{stats.learned}</span> learned
      </p>
      <div>
        <Link to={`/learn/${chapterNumber}/drills`} className={buttons.secondary}>
          {toDo > 0 ? `Drill ${toDo} ${toDo === 1 ? 'form' : 'forms'}` : 'Open form drills'}
        </Link>
      </div>
    </section>
  )
}
