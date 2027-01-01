import type { Attempt, LearnerData } from '../learnerData'
import { localDateKey, weekActivity, weekTotals } from './activity'
import type { Score } from './chapterProgress'
import { listMistakes } from './mistakes'

/*
  Progress over time (issue #55). The page answers three questions, each from saved facts only:
  1. Are my scores going up?              → scoreHistory, repeatedExams
  2. Am I clearing my weak concepts?      → weakConceptsByWeek, longestOpenConcepts
  3. Am I studying regularly?             → studyDaysByWeek
  Nothing is estimated: weeks before the learner's first saved study are left out, not shown as zero.
*/

/** At most this many weeks, this week included. Flashcard answers are kept day by day for 60 days, which covers 8 weeks. */
export const TREND_WEEKS = 8
export const MAX_EXAMS_SHOWN = 12

export interface ScorePoint extends Score {
  id: string
  /** Missing for a mock test, which covers several chapters. */
  chapterId?: string
  at: string
}

/** Submitted practice exams, or mock tests, oldest first. Short reviews and guided study are practice, so they aren't scores. */
export function scoreHistory(data: Pick<LearnerData, 'sessions' | 'mockResults'>, kind: 'exam' | 'mock'): ScorePoint[] {
  const points: ScorePoint[] =
    kind === 'exam'
      ? data.sessions
          .filter((s) => s.type === 'chapter-practice')
          .map((s) => ({ id: s.id, chapterId: s.chapterId, at: s.submittedAt, correct: s.correctCount, total: s.totalCount }))
      : data.mockResults.map((m) => ({ id: m.id, at: m.submittedAt, correct: m.correctCount, total: m.totalCount }))
  return points.sort((a, b) => a.at.localeCompare(b.at))
}

export interface RepeatedExam {
  chapterId: string
  times: number
  first: ScorePoint
  latest: ScorePoint
}

/** Chapters whose exam was taken more than once: the fairest comparison, because the chapter is the same. Latest first. */
export function repeatedExams(exams: ScorePoint[]): RepeatedExam[] {
  const byChapter = new Map<string, ScorePoint[]>()
  for (const exam of exams) if (exam.chapterId) byChapter.set(exam.chapterId, [...(byChapter.get(exam.chapterId) ?? []), exam])
  return [...byChapter.entries()]
    .filter(([, list]) => list.length > 1)
    .map(([chapterId, list]) => ({ chapterId, times: list.length, first: list[0], latest: list.at(-1)! }))
    .sort((a, b) => b.latest.at.localeCompare(a.latest.at))
}

export interface WeekPoint {
  /** The Monday the week starts on, local time, YYYY-MM-DD. */
  weekStart: string
  value: number
}

/** The start of this week and the weeks before it, oldest first, but never earlier than the week of `firstAt`. */
function weeksSince(firstAt: string | undefined, now: Date): Date[] {
  if (!firstAt) return []
  const first = mondayOf(new Date(firstAt))
  return Array.from({ length: TREND_WEEKS }, (_, i) => mondayOf(now, i - TREND_WEEKS + 1)).filter((monday) => monday >= first)
}

/** Local midnight on the Monday of the week `date` is in, moved by whole weeks. Built from date parts, so clock changes don't shift it. */
function mondayOf(date: Date, moveWeeks = 0): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7) + moveWeeks * 7)
}

/** Different days with any study in each week, by the same rule as the Dashboard's "This week". */
export function studyDaysByWeek(
  data: Pick<LearnerData, 'attempts' | 'wordReviews' | 'drillReviews' | 'listeningAnswers' | 'tutorSessions'>,
  now: Date,
): WeekPoint[] {
  const first = earliest([
    ...data.attempts.map((a) => a.answeredAt),
    ...data.wordReviews.map((r) => r.reviewedAt),
    ...data.drillReviews.map((r) => r.reviewedAt),
    ...data.listeningAnswers.map((a) => a.answeredAt),
    ...data.tutorSessions.flatMap((s) => s.turns.flatMap((t) => (t.user !== null && t.at ? [t.at] : []))),
  ])
  return weeksSince(first, now).map((monday) => ({
    weekStart: localDateKey(monday),
    value: weekTotals(weekActivity(data, monday)).studyDays,
  }))
}

/** How many concepts had an open mistake when each week ended. The last week is as of now, so it matches the Mistakes page. */
export function weakConceptsByWeek(attempts: Attempt[], now: Date): WeekPoint[] {
  const mistakes = listMistakes(attempts)
  const weeks = weeksSince(earliest(attempts.map((a) => a.answeredAt)), now)
  return weeks.map((monday, i) => {
    const end = i === weeks.length - 1 ? undefined : mondayOf(monday, 1).toISOString()
    const open = mistakes.filter(({ attempt, status, fixedAt }) =>
      end === undefined ? status === 'open' : attempt.answeredAt < end && (!fixedAt || fixedAt >= end),
    )
    return { weekStart: localDateKey(monday), value: new Set(open.map((m) => m.attempt.conceptId)).size }
  })
}

/** Concepts still open, the one waiting longest first, with the date of its oldest open mistake. */
export function longestOpenConcepts(attempts: Attempt[]): { conceptId: string; since: string }[] {
  const since = new Map<string, string>()
  for (const { attempt, status } of listMistakes(attempts)) {
    if (status !== 'open') continue
    const known = since.get(attempt.conceptId)
    if (!known || attempt.answeredAt < known) since.set(attempt.conceptId, attempt.answeredAt)
  }
  return [...since.entries()].map(([conceptId, at]) => ({ conceptId, since: at })).sort((a, b) => a.since.localeCompare(b.since))
}

function earliest(times: string[]): string | undefined {
  return times.reduce<string | undefined>((min, at) => (min === undefined || at < min ? at : min), undefined)
}
