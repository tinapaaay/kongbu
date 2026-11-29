import { useState } from 'react'
import type { Drill } from '../../content/schemas'
import { useLearnerData } from '../../data/learnerDataContext'
import { factsFromDrills, NEW_WORDS_PER_SESSION, reviewStats } from '../../domain/words/spacedReview'
import { StudyTile } from './StudyTile'

/** The Form drills tile: quick conjugation practice for this chapter's grammar. Only chapters with drills show it. */
export function FormDrillCard({ chapterNumber, drills }: { chapterNumber: number; drills: Drill[] }) {
  const { data } = useLearnerData()
  const [today] = useState(() => new Date())
  if (drills.length === 0) return null
  const stats = reviewStats(drills, factsFromDrills(data.drillReviews), today)
  return (
    <StudyTile
      id="drills"
      kind="grammar"
      labelKo="형태 연습"
      labelEn="Form drills"
      description="Change words into this chapter’s grammar forms, like 닦다 → 닦아야 돼요."
      stats={stats}
      unit="form"
      toStudy={stats.due + Math.min(stats.fresh, NEW_WORDS_PER_SESSION)}
      verb="Drill"
      to={`/learn/${chapterNumber}/drills`}
    />
  )
}
