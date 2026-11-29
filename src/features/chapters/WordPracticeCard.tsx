import { useState } from 'react'
import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { SectionHeader } from '../../components/SectionHeader'
import type { Lesson } from '../../content/schemas'
import { useLearnerData } from '../../data/learnerDataContext'
import { cardsForLesson, NEW_WORDS_PER_SESSION, reviewStats } from '../../domain/words/spacedReview'
import styles from './WordPracticeCard.module.css'

/** DESIGN.md "Word practice": flashcards for this chapter's word lists, before the practice exam. */
export function WordPracticeCard({ chapterNumber, lesson }: { chapterNumber: number; lesson: Lesson }) {
  const { data } = useLearnerData()
  const [today] = useState(() => new Date())
  const stats = reviewStats(cardsForLesson(lesson), data.wordReviews, today)
  const toStudy = stats.due + Math.min(stats.fresh, NEW_WORDS_PER_SESSION)

  return (
    <section className={styles.card} aria-labelledby="words">
      <SectionHeader kind="vocabulary" labelKo="단어 연습" labelEn="Word practice" id="words" />
      <p>
        Flashcards for the <span className={styles.num}>{stats.total}</span> words above. Say the meaning to yourself,
        then check. Words you know come back less often; words you miss come back tomorrow.
      </p>
      <p className={styles.meta}>
        <span className={styles.num}>{stats.due}</span> due today · <span className={styles.num}>{stats.fresh}</span>{' '}
        new · <span className={styles.num}>{stats.learned}</span> learned
      </p>
      <div>
        <Link to={`/learn/${chapterNumber}/words`} className={buttons.secondary}>
          {toStudy > 0 ? `Study ${toStudy} ${toStudy === 1 ? 'word' : 'words'}` : 'Open word practice'}
        </Link>
      </div>
    </section>
  )
}
