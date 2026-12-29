import type { ChoiceId, Drill, Question } from '../../content/schemas'
import { findOpenQuestionIds, type LearnerData } from '../learnerData'
import { listMistakes, weakConcepts, type ConceptStats, type MistakeEntry } from '../progress/mistakes'
import { defaultRandom, shuffle, type Random } from '../random'
import { cardStates, drillHistory, isDue, wordHistory, type CardState, type HistoryInput, type WordCard } from '../words/spacedReview'

/** Short enough to finish in one sitting; the rest waits for the next review. */
export const SMART_REVIEW_SIZE = 15
/**
 * At most this many questions on one concept. It also keeps the mistake rule honest: a question missed here needs two
 * other questions right later (FIXED_BY_OTHER_QUESTIONS), so it can never be missed and fixed in the same review.
 */
export const QUESTIONS_PER_CONCEPT = 2

/** Why an item was chosen. Always a fact from saved progress, never a guess. */
export type ReviewReason =
  | { kind: 'missed'; at: string; skipped: boolean }
  | { kind: 'weak-concept'; openMistakes: number }
  | { kind: 'due'; dueOn: string; missedLast: boolean }

export type ReviewItem =
  | { kind: 'question'; id: string; question: Question; choiceOrder: ChoiceId[]; reason: ReviewReason }
  | { kind: 'form'; id: string; drill: Drill; forms: string[]; reason: ReviewReason }
  | { kind: 'word'; id: string; card: WordCard; reason: ReviewReason }

/** The chapters a review needs, so only those download. Empty when there is nothing to review. */
export function smartReviewChapterIds(data: LearnerData, now: Date): string[] {
  const ids = new Set(weakConcepts(data.attempts).map((c) => c.chapterId))
  for (const history of [wordHistory(data), drillHistory(data)]) {
    for (const [, state] of dueStates(history, now)) ids.add(state.chapterId)
  }
  return [...ids]
}

export interface BuildSmartReviewInput {
  data: LearnerData
  questions: readonly Question[]
  drills: readonly Drill[]
  cards: readonly WordCard[]
  now: Date
  size?: number
  random?: Random
}

/**
 * One review across chapters: questions for open mistakes and weak concepts, then forms and words that are due.
 * The three kinds take turns filling the review, so a long list of due words can't push out the mistakes;
 * a kind that runs out leaves its places to the others. Each kind is then asked together, so the keys don't
 * keep changing meaning. Nothing new is ever added: only things already studied come back.
 */
export function buildSmartReview(input: BuildSmartReviewInput): ReviewItem[] {
  const { data, now } = input
  const size = input.size ?? SMART_REVIEW_SIZE
  const random = input.random ?? defaultRandom

  const drillsById = new Map(input.drills.map((d) => [d.id, d]))
  const cardsById = new Map(input.cards.map((c) => [c.id, c]))
  const forms = dueStates(drillHistory(data), now).flatMap(([id, state]): ReviewItem[] => {
    const drill = drillsById.get(id)
    return drill ? [{ kind: 'form', id, drill, forms: shuffle([drill.answer, ...drill.wrong], random), reason: dueReason(state) }] : []
  })
  const words = dueStates(wordHistory(data), now).flatMap(([id, state]): ReviewItem[] => {
    const card = cardsById.get(id)
    return card ? [{ kind: 'word', id, card, reason: dueReason(state) }] : []
  })

  const queues = [questionItems(data, input.questions, random), forms, words]
  const taken = queues.map(() => 0)
  let left = size
  while (left > 0 && queues.some((q, i) => taken[i] < q.length)) {
    queues.forEach((q, i) => {
      if (left > 0 && taken[i] < q.length) {
        taken[i]++
        left--
      }
    })
  }
  return queues.flatMap((q, i) => q.slice(0, taken[i]))
}

/** Questions for weak concepts, the weakest first: one for every concept before any concept gets its second. */
function questionItems(data: LearnerData, questions: readonly Question[], random: Random): ReviewItem[] {
  const openByQuestion = new Map<string, MistakeEntry>()
  // Newest first, so each question keeps its latest open mistake.
  for (const entry of listMistakes(data.attempts)) {
    if (entry.status === 'open' && !openByQuestion.has(entry.attempt.questionId)) openByQuestion.set(entry.attempt.questionId, entry)
  }
  const lastSeen = new Map<string, string>()
  for (const a of data.attempts) if (a.answeredAt > (lastSeen.get(a.questionId) ?? '')) lastSeen.set(a.questionId, a.answeredAt)
  // The review shows answers, so it leaves out anything still being asked in an unfinished exam, quiz or mock test.
  const inUse = findOpenQuestionIds(data)

  const byConcept = weakConcepts(data.attempts).map((concept) =>
    shuffle(questions.filter((q) => q.conceptId === concept.conceptId && !inUse.has(q.id)), random)
      // Missed ones first, then never seen, then the ones seen longest ago.
      .sort((x, y) => Number(openByQuestion.has(y.id)) - Number(openByQuestion.has(x.id)) || (lastSeen.get(x.id) ?? '').localeCompare(lastSeen.get(y.id) ?? ''))
      .slice(0, QUESTIONS_PER_CONCEPT)
      .map((question) => questionItem(question, concept, openByQuestion.get(question.id), random)),
  )
  return Array.from({ length: QUESTIONS_PER_CONCEPT }, (_, round) => byConcept.flatMap((items) => items.slice(round, round + 1))).flat()
}

function questionItem(question: Question, concept: ConceptStats, mistake: MistakeEntry | undefined, random: Random): ReviewItem {
  return {
    kind: 'question',
    id: question.id,
    question,
    choiceOrder: shuffle(question.choices.map((c) => c.id), random),
    reason: mistake
      ? { kind: 'missed', at: mistake.attempt.answeredAt, skipped: mistake.attempt.selectedChoiceId === null }
      : { kind: 'weak-concept', openMistakes: concept.openMistakes },
  }
}

/** Everything due today or earlier, the longest-waiting first. */
function dueStates(history: HistoryInput, now: Date): [string, CardState][] {
  return [...cardStates(history)].filter(([, s]) => isDue(s, now)).sort(([, a], [, b]) => a.dueOn.localeCompare(b.dueOn))
}

function dueReason(state: CardState): ReviewReason {
  return { kind: 'due', dueOn: state.dueOn, missedLast: state.box === 0 }
}
