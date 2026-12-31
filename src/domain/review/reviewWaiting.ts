import type { LearnerData } from '../learnerData'
import { weakConcepts } from '../progress/mistakes'
import { drillHistory, dueCountsByChapter, wordHistory } from '../words/spacedReview'

/** What a Smart Review has to work with now: concepts with open mistakes, and words and forms due today. */
export function reviewWaiting(data: LearnerData, today: Date): { concepts: number; due: number } {
  const due = [wordHistory(data), drillHistory(data)].flatMap((h) => [...dueCountsByChapter(h, today).values()])
  return { concepts: weakConcepts(data.attempts).length, due: due.reduce((a, b) => a + b, 0) }
}
