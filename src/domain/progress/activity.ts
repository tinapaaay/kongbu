import type { LearnerData } from '../learnerData'

/** What was studied on one local calendar day. Each kind is counted separately and never relabelled. */
export interface DayActivity {
  /** Local calendar date, YYYY-MM-DD. */
  date: string
  weekday: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'
  /** Quiz answers: practice exams, Study with tutor and concept reviews. */
  questions: number
  /** Flashcard answers. */
  words: number
  /** Form-drill answers. */
  forms: number
  /** Listening answers. */
  listening: number
  /** Replies you sent to the AI tutor. The tutor's own opening line doesn't count. */
  aiReplies: number
  /** True if anything at all was studied that day. */
  studied: boolean
}

const WEEKDAYS: DayActivity['weekday'][] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

type Kind = 'questions' | 'words' | 'forms' | 'listening' | 'aiReplies'

/**
 * Everything studied on each day of the current week, Monday to Sunday, in the learner's local time zone.
 * Built only from saved facts that have their own date. Each fact counts once, even if a backup or
 * a second tab saved it twice. AI replies count only if the reply's own time was saved
 * (from saved-data version 9); older replies have no date and are not guessed from the session's start.
 */
export function weekActivity(
  data: Pick<LearnerData, 'attempts' | 'wordReviews' | 'drillReviews' | 'listeningAnswers' | 'tutorSessions'>,
  now: Date,
): DayActivity[] {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  // getDay(): Sunday is 0. Shift so Monday is the first day of the week.
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))

  const seen = new Set<string>()
  const counts = new Map<string, Record<Kind, number>>()
  function add(kind: Kind, id: string, at: string) {
    if (seen.has(`${kind}:${id}`)) return
    seen.add(`${kind}:${id}`)
    const key = localDateKey(new Date(at))
    const day = counts.get(key) ?? { questions: 0, words: 0, forms: 0, listening: 0, aiReplies: 0 }
    day[kind]++
    counts.set(key, day)
  }

  // One answer per question per quiz, so a quiz saved twice still counts once.
  for (const a of data.attempts) add('questions', `${a.sessionId}/${a.questionId}`, a.answeredAt)
  for (const r of data.wordReviews) add('words', r.id, r.reviewedAt)
  for (const r of data.drillReviews) add('forms', r.id, r.reviewedAt)
  for (const a of data.listeningAnswers) add('listening', a.id, a.answeredAt)
  for (const s of data.tutorSessions) {
    s.turns.forEach((turn, i) => {
      if (turn.user !== null && turn.at) add('aiReplies', `${s.id}/${i}`, turn.at)
    })
  }

  return WEEKDAYS.map((weekday, i) => {
    const date = localDateKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i))
    const day = counts.get(date) ?? { questions: 0, words: 0, forms: 0, listening: 0, aiReplies: 0 }
    return { date, weekday, ...day, studied: day.questions + day.words + day.forms + day.listening + day.aiReplies > 0 }
  })
}

/** How many of each were studied this week, and on how many different days. */
export function weekTotals(week: DayActivity[]) {
  const sum = (kind: Kind) => week.reduce((total, d) => total + d[kind], 0)
  return {
    questions: sum('questions'),
    words: sum('words'),
    forms: sum('forms'),
    listening: sum('listening'),
    aiReplies: sum('aiReplies'),
    studyDays: week.filter((d) => d.studied).length,
  }
}

export function localDateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
