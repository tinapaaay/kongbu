import type { Chapter } from '../../content/schemas'
import { unfinishedSessions, type ActiveSession, type LearnerData } from '../learnerData'
import { isSmartReview } from '../review/smartReviewId'
import { chapterProgress, type ChapterProgress } from './chapterProgress'
import { weakConcepts, type ConceptStats } from './mistakes'

/** Where a new learner starts: the beginning of the book. Used until they have studied something. */
export const FIRST_CHAPTER_NUMBER = 1

export type NextStep =
  | {
      kind: 'resume-quiz'
      session: ActiveSession
      chapter: Chapter
      answered: number
      total: number
      /** The other unfinished quiz, if both an exam and practice are waiting. */
      alsoUnfinished?: { session: ActiveSession; chapter: Chapter }
    }
  | { kind: 'review-mistakes'; concept: ConceptStats; openConcepts: number }
  | {
      kind: 'start-chapter'
      chapter: Chapter
      progress: ChapterProgress
      /** Nothing studied yet, so the chapter is a suggestion rather than where they left off. */
      newLearner: boolean
    }
  | { kind: 'practice-chapter'; chapter: Chapter; progress: ChapterProgress }
  | { kind: 'chapter-mastered'; chapter: Chapter; progress: ChapterProgress }

/**
 * The current chapter: the most recently visited or quizzed chapter that has content,
 * or Chapter 1 for a new learner. A Smart Review crosses chapters, so it never moves you to another one.
 */
export function currentChapter(data: LearnerData, chapters: Chapter[]): Chapter {
  const available = chapters.filter((c) => c.contentStatus === 'available')
  const lastActivity = (c: Chapter) => {
    const visit = data.chapterVisits[c.id]?.lastAt ?? ''
    const quiz = data.sessions.filter((s) => s.chapterId === c.id && !isSmartReview(s)).map((s) => s.submittedAt).sort().at(-1) ?? ''
    return visit > quiz ? visit : quiz
  }
  const recent = [...available].sort((a, b) => lastActivity(b).localeCompare(lastActivity(a)))[0]
  if (recent && lastActivity(recent)) return recent
  return available.find((c) => c.number === FIRST_CHAPTER_NUMBER) ?? available[0] ?? chapters[0]
}

/**
 * One recommended next action, in priority order:
 *   1. Finish an unfinished quiz (the exam first, then practice).
 *   2. Review open mistakes.
 *   3. Work on the current chapter: open it, practice it, or move on once mastered.
 */
export function nextStep(
  data: LearnerData,
  chapters: Chapter[],
  conceptIdsFor: (chapterId: string) => string[],
): NextStep {
  const waiting = unfinishedSessions(data)
    .map((session) => ({ session, chapter: chapters.find((c) => c.id === session.chapterId) }))
    .filter((w): w is { session: ActiveSession; chapter: Chapter } => w.chapter !== undefined)
  if (waiting.length > 0) {
    const [{ session, chapter }, other] = waiting
    return {
      kind: 'resume-quiz',
      session,
      chapter,
      answered: Object.keys(session.answers).length,
      total: session.questionIds.length,
      ...(other ? { alsoUnfinished: other } : {}),
    }
  }

  const weak = weakConcepts(data.attempts)
  if (weak.length > 0) return { kind: 'review-mistakes', concept: weak[0], openConcepts: weak.length }

  const chapter = currentChapter(data, chapters)
  const progress = chapterProgress(chapter.id, data, conceptIdsFor(chapter.id))
  if (progress.status === 'mastered') return { kind: 'chapter-mastered', chapter, progress }
  if (progress.status === 'practiced') return { kind: 'practice-chapter', chapter, progress }
  return { kind: 'start-chapter', chapter, progress, newLearner: progress.status === 'not-started' }
}
