import { useState } from 'react'
import type { Lesson } from '../../content/schemas'
import { useLearnerData } from '../../data/learnerDataContext'
import { cardsForLesson, NEW_WORDS_PER_SESSION, reviewStats, wordHistory } from '../../domain/words/spacedReview'
import { StudyTile } from './StudyTile'

/** The Word practice tile: flashcards for this chapter's word lists. */
export function WordPracticeCard({ chapterNumber, lesson }: { chapterNumber: number; lesson: Lesson }) {
  const { data } = useLearnerData()
  const [today] = useState(() => new Date())
  const stats = reviewStats(cardsForLesson(lesson), wordHistory(data), today)
  return (
    <StudyTile
      id="words"
      kind="vocabulary"
      labelKo="단어 연습"
      labelEn="Word practice"
      description={`Flashcards for this chapter’s ${stats.total} words.`}
      stats={stats}
      unit="word"
      toStudy={stats.due + Math.min(stats.fresh, NEW_WORDS_PER_SESSION)}
      verb="Study"
      to={`/learn/${chapterNumber}/words`}
    />
  )
}
