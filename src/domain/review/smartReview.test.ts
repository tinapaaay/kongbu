import { describe, expect, it } from 'vitest'
import { conceptIdsForChapter, drills, getLesson, questions } from '../../content/allContent'
import { emptyLearnerData, type ActiveSession, type LearnerData } from '../learnerData'
import { chapterProgress } from '../progress/chapterProgress'
import { currentChapter } from '../progress/nextStep'
import { chapters } from '../../content/allContent'
import { listMistakes } from '../progress/mistakes'
import { seededRandom } from '../random'
import { makeAttempt, makeSession } from '../testFixtures'
import { cardsForLesson } from '../words/spacedReview'
import { addCards, ownCards, ownWordCards } from '../words/ownCards'
import { buildSmartReview, QUESTIONS_PER_CONCEPT, SMART_REVIEW_SIZE, smartReviewChapterIds } from './smartReview'
import { isSmartReview, smartReviewSessionId } from './smartReviewId'

const now = new Date('2026-12-20T03:00:00.000Z')
const cards = [...cardsForLesson(getLesson('ch11')!), ...cardsForLesson(getLesson('ch12')!)]
const ch11Drills = drills.filter((d) => d.chapterId === 'ch11')

function data(overrides: Partial<LearnerData> = {}): LearnerData {
  return { ...emptyLearnerData(), ...overrides }
}
function build(d: LearnerData, size?: number) {
  return buildSmartReview({ data: d, questions, drills, cards, now, size, random: seededRandom(1) })
}
const word = (i: number, reviewedAt: string, result: 'again' | 'got-it' = 'got-it') => ({
  id: `w-${i}-${reviewedAt}`,
  cardId: cards[i].id,
  chapterId: cards[i].chapterId,
  result,
  reviewedAt,
})
const form = (i: number, reviewedAt: string, correct = true) => ({
  id: `d-${i}-${reviewedAt}`,
  drillId: ch11Drills[i].id,
  chapterId: 'ch11' as const,
  conceptId: ch11Drills[i].conceptId,
  chosen: 'x',
  correct,
  reviewedAt,
})
/** Two concepts from different chapters, each with several questions. */
const [conceptA, conceptB] = ['ch11', 'ch12'].map(
  (ch) => conceptIdsForChapter(ch).find((id) => questions.filter((q) => q.conceptId === id).length >= 4)!,
)
const inConcept = (id: string) => questions.filter((q) => q.conceptId === id)
const miss = (id: string, n = 0, more = {}) =>
  makeAttempt({ questionId: inConcept(id)[n].id, chapterId: inConcept(id)[n].chapterId, conceptId: id, isCorrect: false, answeredAt: '2026-12-10T03:00:00.000Z', ...more })

describe('buildSmartReview', () => {
  it('has nothing for a new learner, and never adds things not studied yet', () => {
    expect(build(data())).toEqual([])
    expect(smartReviewChapterIds(data(), now)).toEqual([])
    // Reviewed today, so not due until tomorrow.
    expect(build(data({ wordReviews: [word(0, now.toISOString())] }))).toEqual([])
  })

  it('draws on open mistakes, weak concepts, and due words and forms across chapters, each with its reason', () => {
    const d = data({
      attempts: [miss(conceptA), miss(conceptB)],
      wordReviews: [word(0, '2026-12-01T03:00:00.000Z', 'again')],
      drillReviews: [form(0, '2026-12-01T03:00:00.000Z')],
    })
    expect(smartReviewChapterIds(d, now).sort()).toEqual(['ch11', 'ch12'])
    const items = build(d)
    expect(items.map((i) => [i.kind, i.reason.kind])).toEqual([
      ['question', 'missed'],
      ['question', 'missed'],
      ['question', 'weak-concept'],
      ['question', 'weak-concept'],
      ['form', 'due'],
      ['word', 'due'],
    ])
    expect(items[0].reason).toEqual({ kind: 'missed', at: '2026-12-10T03:00:00.000Z', skipped: false })
    expect(items[2].reason).toEqual({ kind: 'weak-concept', openMistakes: 1 })
    expect(items[4].reason).toMatchObject({ missedLast: false })
    expect(items[5].reason).toMatchObject({ missedLast: true })
  })

  it('leaves out mistakes already fixed', () => {
    const [q1] = inConcept(conceptA)
    const fixed = makeAttempt({ questionId: q1.id, conceptId: conceptA, isCorrect: true, sessionId: 'later', answeredAt: '2026-12-11T03:00:00.000Z' })
    expect(build(data({ attempts: [miss(conceptA), fixed] }))).toEqual([])
  })

  it('stays short, asks nothing twice, and lets no kind push out another', () => {
    const d = data({
      attempts: [0, 1, 2, 3].map((n) => miss(conceptA, n)),
      wordReviews: cards.slice(0, 40).map((_, i) => word(i, '2026-12-01T03:00:00.000Z')),
      drillReviews: [form(0, '2026-12-01T03:00:00.000Z')],
    })
    const items = build(d)
    expect(items).toHaveLength(SMART_REVIEW_SIZE)
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length)
    const count = (kind: string) => items.filter((i) => i.kind === kind).length
    expect([count('question'), count('form'), count('word')]).toEqual([QUESTIONS_PER_CONCEPT, 1, SMART_REVIEW_SIZE - QUESTIONS_PER_CONCEPT - 1])
  })

  it('puts the longest-waiting word first', () => {
    const d = data({ wordReviews: [word(0, '2026-12-10T03:00:00.000Z'), word(1, '2026-12-01T03:00:00.000Z')] })
    expect(build(d).map((i) => i.id)).toEqual([cards[1].id, cards[0].id])
  })

  it('leaves out questions still being asked in an unfinished exam, so it never shows their answers', () => {
    const missed = inConcept(conceptA)[0].id
    const exam: ActiveSession = {
      id: 'exam', type: 'chapter-practice', chapterId: 'ch11', startedAt: now.toISOString(),
      questionIds: [missed], choiceOrder: {}, answers: {}, durationsMs: {}, currentIndex: 0,
    }
    const items = build(data({ attempts: [miss(conceptA)], activeSession: { ...exam, type: 'chapter-practice' } }))
    expect(items.length).toBeGreaterThan(0)
    expect(items.map((i) => i.id)).not.toContain(missed)
  })

  it('includes the learner’s own cards when they are due', () => {
    const own = { id: 'mine:연장', ko: '연장', en: 'tool', addedAt: '2026-12-01T03:00:00.000Z' }
    const d = data({ cardRecords: addCards([], [own]), wordReviews: [{ ...word(0, '2026-12-01T03:00:00.000Z'), cardId: own.id, chapterId: 'mine' }] })
    const items = buildSmartReview({ data: d, questions, drills, cards: ownWordCards(ownCards(d)), now })
    expect(items).toMatchObject([{ kind: 'word', card: { ko: '연장', chapterId: 'mine' } }])
  })

  it('skips words and forms that are no longer in the app', () => {
    const gone = { ...word(0, '2026-12-01T03:00:00.000Z'), cardId: 'ch11:없는말' }
    expect(build(data({ wordReviews: [gone] }))).toEqual([])
  })
})

describe('Smart Review answers and the existing progress rules', () => {
  it('never changes the exam score, and cannot fix a mistake made in the same review', () => {
    const reviewed = inConcept(conceptA).slice(0, QUESTIONS_PER_CONCEPT)
    const attempts = reviewed.map((q, i) =>
      makeAttempt({ questionId: q.id, conceptId: conceptA, isCorrect: i > 0, sessionId: smartReviewSessionId('r', q.id), answeredAt: `2026-12-20T03:0${i}:00.000Z` }),
    )
    expect(listMistakes(attempts).map((m) => m.status)).toEqual(['open'])

    const exam = makeSession({ correctCount: 7, totalCount: 10 })
    const review = makeSession({ id: smartReviewSessionId('r', 'q'), type: 'concept-review', correctCount: 1, totalCount: 1, submittedAt: now.toISOString() })
    const progress = chapterProgress('ch11', data({ sessions: [exam, review], attempts }), conceptIdsForChapter('ch11'))
    expect(progress.latestScore).toEqual({ correct: 7, total: 10 })
    expect(progress.status).toBe('practiced')
  })

  it('does not move the learner to another chapter', () => {
    const review = makeSession({ id: smartReviewSessionId('r', 'q'), type: 'concept-review', chapterId: 'ch12', correctCount: 1, totalCount: 1, submittedAt: now.toISOString() })
    expect(isSmartReview(review)).toBe(true)
    const d = data({ sessions: [makeSession({ correctCount: 7, totalCount: 10 }), review] })
    expect(currentChapter(d, chapters).id).toBe('ch11')
  })
})
