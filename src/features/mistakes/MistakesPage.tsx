import { useId, useState } from 'react'
import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { formatDate } from '../../components/formatDate'
import { Notice } from '../../components/Notice'
import { PageHeader } from '../../components/PageHeader'
import { getChapter, getConcept, studyAnchorId, type Question } from '../../content'
import { useQuestionsById } from '../../content/useChapterContent'
import { useLearnerData } from '../../data/learnerDataContext'
import { CHOICE_MARKERS, keepBlanksTogether } from '../../domain/quiz/playableQuestion'
import {
  conceptStats,
  FIXED_BY_OTHER_QUESTIONS,
  listMissedQuestions,
  type ConceptStats,
  type MissedQuestion,
} from '../../domain/progress/mistakes'
import { reviewWaiting } from '../../domain/review/reviewWaiting'
import { PracticeTabs } from '../../practice/PracticeTabs'
import { PillToggle } from '../../practice/PillToggle'
import { PracticeConceptButton } from '../../practice/PracticeConceptButton'
import { TutorLink } from '../../practice/TutorLink'
import { rangeStart, useMistakeFilters, type DateRange, type StatusView } from './useMistakeFilters'
import styles from './MistakesPage.module.css'
import links from '../../components/links.module.css'
import { DiscardQuizButton } from '../../practice/DiscardQuizButton'

const STATUS_OPTIONS = [
  { value: 'open', label: 'Open' },
  { value: 'fixed', label: 'Fixed' },
  { value: 'all', label: 'All' },
] as const

export function MistakesPage() {
  const { data } = useLearnerData()
  const { filters, update, clear, isFiltered } = useMistakeFilters()
  // Read the clock once per visit, not on every render.
  const [now] = useState(() => new Date())
  // Phones only: wide screens always show the filters.
  const [filtersOpen, setFiltersOpen] = useState(false)
  const filtersId = useId()
  const chapterSelectId = useId()
  const conceptSelectId = useId()
  const rangeSelectId = useId()

  const allMistakes = listMissedQuestions(data.attempts)
  // Everything the filters let through, open and fixed, for the counts. The Open / Fixed / All switch then picks from it.
  const matching = listMissedQuestions(data.attempts, {
    chapterId: filters.chapterId || undefined,
    conceptId: filters.conceptId || undefined,
    since: rangeStart(filters.range, now),
  })

  // Filter choices come from the learner's own mistakes, so every option has results.
  const chapterOptions = [...new Set(allMistakes.map((m) => m.attempt.chapterId))]
  const conceptOptions = [
    ...new Set(
      allMistakes
        .filter((m) => !filters.chapterId || m.attempt.chapterId === filters.chapterId)
        .map((m) => m.attempt.conceptId),
    ),
  ]

  // Loaded once for the whole page, so opening a concept never waits for a download.
  const questionsById = useQuestionsById(allMistakes.map((m) => m.attempt.chapterId))
  const filtersOn = [filters.chapterId, filters.conceptId, filters.range !== 'all'].filter(Boolean).length
  const groups = groupByConcept(matching, filters.status)
  const statsByConcept = new Map(conceptStats(data.attempts).map((s) => [s.conceptId, s]))
  const open = matching.filter((m) => m.status === 'open')
  const openCount = open.length
  const openConcepts = new Set(open.map((m) => m.attempt.conceptId)).size
  const fixedCount = matching.length - openCount
  const waiting = reviewWaiting(data, now)

  return (
    <>
      <PageHeader title="틀린 문제" lang="ko" gloss="Mistakes" eyebrow="Practice" />
      <PracticeTabs current="mistakes" />

      {data.savedCorrections.length > 0 && (
        <p className={styles.correctionsLink}>
          <Link to="/practice/corrections" className={links.go}>Practice saved AI corrections ({data.savedCorrections.length})</Link>
        </p>
      )}

      {waiting.concepts + waiting.due > 0 && (
        <section className={styles.start} aria-labelledby="smart-review-heading">
          <div>
            <h2 id="smart-review-heading" className={styles.startTitle}>
              Smart review
            </h2>
            <p>
              {waiting.concepts > 0
                ? 'One short session on your open mistakes from every chapter, plus any words and forms that are due.'
                : 'One short session on the words and forms that are due, from every chapter.'}
            </p>
          </div>
          <Link to="/practice/review" className={buttons.primary}>
            Start smart review
          </Link>
        </section>
      )}

      {allMistakes.length === 0 ? (
        <Notice>
          <p>
            {data.sessions.length === 0
              ? 'No mistakes yet. Wrong answers from your practice exams will appear here.'
              : 'No mistakes recorded. Every answer in your practice exams so far was correct.'}
          </p>
          <p>
            <Link to="/learn" className={links.go}>Choose a chapter</Link>
          </p>
        </Notice>
      ) : (
        <>
          {/* The number says a list is filtered even while the filters are folded away. */}
          <button
            type="button"
            className={`${buttons.secondary} ${styles.filtersToggle}`}
            aria-expanded={filtersOpen}
            aria-controls={filtersId}
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            {filtersOn > 0 ? `Filters (${filtersOn} on)` : 'Filters'}
          </button>
          <form
            id={filtersId}
            className={[styles.filters, isFiltered && styles.withClear, !filtersOpen && styles.folded].filter(Boolean).join(' ')}
            aria-label="Filter mistakes"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className={styles.field}>
              <label htmlFor={chapterSelectId}>Chapter</label>
              <select
                id={chapterSelectId}
                value={filters.chapterId}
                onChange={(e) => update({ chapterId: e.target.value })}
                className={styles.select}
              >
                <option value="">All chapters</option>
                {chapterOptions.map((id) => {
                  const chapter = getChapter(id)
                  return (
                    <option key={id} value={id}>
                      {chapter ? `${chapter.number} ${chapter.titleKo}` : id}
                    </option>
                  )
                })}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor={conceptSelectId}>Concept</label>
              <select
                id={conceptSelectId}
                value={filters.conceptId}
                onChange={(e) => update({ conceptId: e.target.value })}
                className={styles.select}
              >
                <option value="">All concepts</option>
                {conceptOptions.map((id) => (
                  <option key={id} value={id}>
                    {getConcept(id)?.label ?? id}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor={rangeSelectId}>Date</label>
              <select
                id={rangeSelectId}
                value={filters.range}
                onChange={(e) => update({ range: e.target.value as DateRange })}
                className={styles.select}
              >
                <option value="all">All time</option>
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
              </select>
            </div>
            {isFiltered && (
              <button type="button" className={buttons.secondary} onClick={clear}>
                Clear filters
              </button>
            )}
          </form>

          {data.practiceSession && (
            <Notice>
              <p>
                You have unfinished practice. <Link to={`/quiz/${data.practiceSession.id}`}>Finish it</Link> or{' '}
                <DiscardQuizButton session={data.practiceSession} /> to practice a concept from here.
              </p>
            </Notice>
          )}

          <div className={styles.listHead}>
            <div>
              <p className={styles.summary} aria-live="polite">
                <strong>{openCount}</strong> open {openCount === 1 ? 'mistake' : 'mistakes'} across{' '}
                <strong>{openConcepts}</strong> {openConcepts === 1 ? 'concept' : 'concepts'} ·{' '}
                <strong>{fixedCount}</strong> fixed
              </p>
              <p className={styles.meta}>
                A mistake is fixed when, in a later quiz, you get the same question right, or {FIXED_BY_OTHER_QUESTIONS}{' '}
                different questions on its concept.
              </p>
            </div>
            <PillToggle label="Show" options={STATUS_OPTIONS} value={filters.status} onChange={(status) => update({ status })} />
          </div>

          {matching.length === 0 ? (
            <Notice>
              <p>Nothing matches these filters.</p>
              <p>
                <button type="button" className={`${buttons.quiet} ${styles.clear}`} onClick={clear}>
                  Clear filters
                </button>
              </p>
            </Notice>
          ) : groups.length === 0 ? (
            <Notice>
              <p>
                {filters.status === 'open'
                  ? 'No open mistakes here. Choose Fixed to look back at the ones you fixed.'
                  : 'No fixed mistakes here yet.'}
              </p>
            </Notice>
          ) : (
            <div className={styles.groups}>
              {groups.map((group) => (
                <ConceptGroup
                  // A filter that leaves one concept opens it, so a new number of groups starts fresh.
                  key={`${group.conceptId}:${groups.length === 1}`}
                  group={group}
                  stats={statsByConcept.get(group.conceptId)}
                  questionsById={questionsById}
                  startOpen={groups.length === 1}
                />
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}

interface ConceptGroupProps {
  group: Group
  stats: ConceptStats | undefined
  questionsById: Map<string, Question>
  startOpen: boolean
}

/** One concept as a single row. Its name opens the missed questions; Practice works without opening it. */
function ConceptGroup({ group, stats, questionsById, startOpen }: ConceptGroupProps) {
  const { conceptId, shown, open } = group
  const [expanded, setExpanded] = useState(startOpen)
  const bodyId = useId()
  const concept = getConcept(conceptId)
  const chapter = getChapter(shown[0].attempt.chapterId)
  // The row already says "2 open" or "All fixed", so questions only need their own label when both kinds are listed.
  const mixed = new Set(shown.map((q) => q.status)).size > 1

  return (
    <section className={styles.group} aria-labelledby={`concept-${conceptId}`}>
      <header className={styles.groupHead}>
        <div className={styles.groupName}>
          <h2 id={`concept-${conceptId}`} className={styles.groupTitle}>
            <button
              type="button"
              className={styles.groupToggle}
              aria-expanded={expanded}
              aria-controls={expanded ? bodyId : undefined}
              onClick={() => setExpanded(!expanded)}
            >
              <span lang="ko">{concept?.label ?? conceptId}</span>
            </button>
          </h2>
          <p className={styles.gloss}>{concept?.labelEn}</p>
        </div>
        <span className={open > 0 ? styles.pillOpen : styles.pillFixed}>{open > 0 ? `${open} open` : 'All fixed'}</span>
        {open > 0 && <PracticeConceptButton conceptId={conceptId} />}
      </header>
      {expanded && (
        <div id={bodyId} className={styles.groupBody}>
          {stats && (
            <p className={styles.meta}>
              Missed <span className={styles.num}>{stats.total - stats.correct}</span>{' '}
              {stats.total - stats.correct === 1 ? 'time' : 'times'} ·{' '}
              <span className={styles.num}>
                {stats.correct}/{stats.total}
              </span>{' '}
              correct overall
              {stats.lastMissedAt && ` · last missed ${formatDate(stats.lastMissedAt)}`}
            </p>
          )}
          <div className={styles.studyLinks}>
            {chapter && concept && (
              <Link to={`/learn/${chapter.number}#${studyAnchorId(conceptId)}`} className={`${links.go} ${links.small}`}>
                Study in Chapter {chapter.number} (p.{concept.textbookRef.page})
              </Link>
            )}
            {open > 0 && <TutorLink conceptId={conceptId} className={`${links.go} ${links.small}`} />}
          </div>
          <ul className={styles.list}>
            {shown.map((missed) => (
              <li key={missed.attempt.questionId}>
                <MistakeItem missed={missed} question={questionsById.get(missed.attempt.questionId)} showStatus={mixed} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

interface MistakeItemProps {
  missed: MissedQuestion
  question: Question | undefined
  showStatus: boolean
}

/** One missed question, shown as it was asked. The answer stays hidden until asked for, so you can try it again first. */
function MistakeItem({ missed, question, showStatus }: MistakeItemProps) {
  const { attempt, status, timesMissed, fixedAt } = missed
  const { data } = useLearnerData()
  const [revealed, setRevealed] = useState(false)
  const mock = data.mockResults.find((r) => r.id === attempt.sessionId)
  const quiz = mock ?? data.sessions.find((s) => s.id === attempt.sessionId)
  const choiceIds = quiz?.choiceOrder[attempt.questionId] ?? question?.choices.map((c) => c.id) ?? []
  const choiceText = (id: string) => question?.choices.find((c) => c.id === id)?.text ?? id

  return (
    <article className={styles.item}>
      <div className={styles.itemHead}>
        <p lang="ko">
          {question?.prompt ?? 'Question no longer available'}
        </p>
        {showStatus && (
          <span className={status === 'open' ? styles.pillOpen : styles.pillFixed}>
            {status === 'open' ? 'Open' : 'Fixed'}
          </span>
        )}
      </div>
      {question?.context && (
        <p className={styles.context} lang="ko">
          {keepBlanksTogether(question.context.text)}
        </p>
      )}
      {question && (
        <ul className={styles.choices} aria-label="Choices">
          {choiceIds.map((id, i) => (
            <li key={id}>
              <span aria-hidden="true">{CHOICE_MARKERS[i]}</span> <span lang="ko">{choiceText(id)}</span>
            </li>
          ))}
        </ul>
      )}
      <details className={styles.answer} onToggle={(e) => setRevealed(e.currentTarget.open)}>
        <summary>{revealed ? 'Hide answer' : 'Show answer'}</summary>
        <dl className={styles.answers}>
          <dt>Your answer</dt>
          <dd lang={attempt.selectedChoiceId ? 'ko' : undefined} className={styles.wrong}>
            {attempt.selectedChoiceId ? choiceText(attempt.selectedChoiceId) : 'Skipped'}
          </dd>
          <dt>Correct</dt>
          <dd lang="ko" className={styles.right}>
            {choiceText(attempt.correctChoiceId)}
          </dd>
        </dl>
        {question && <p className={styles.explanation}>{question.explanation}</p>}
      </details>
      <p className={styles.meta}>
        {timesMissed > 1 ? `Missed ${timesMissed} times, last on ` : 'Missed '}
        {formatDate(attempt.answeredAt)}
        {fixedAt && ` · fixed ${formatDate(fixedAt)}`} ·{' '}
        {mock ? (
          <Link to={`/mock/${attempt.sessionId}/results`}>See that mock test</Link>
        ) : (
          <Link to={`/quiz/${attempt.sessionId}/results`}>See that quiz</Link>
        )}
      </p>
    </article>
  )
}

interface Group {
  conceptId: string
  /** The questions the Open / Fixed / All switch lets through. Never empty. */
  shown: MissedQuestion[]
  /** Open questions on this concept, whichever view is chosen. */
  open: number
}

/** Groups missed questions by concept: concepts with more open mistakes first, then the most recently missed. */
function groupByConcept(questions: MissedQuestion[], status: StatusView): Group[] {
  const map = new Map<string, MissedQuestion[]>()
  for (const question of questions) {
    const list = map.get(question.attempt.conceptId) ?? []
    list.push(question)
    map.set(question.attempt.conceptId, list)
  }
  const latest = (g: Group) => g.shown[0].attempt.answeredAt
  return [...map.entries()]
    .map(([conceptId, list]) => ({
      conceptId,
      shown: list.filter((q) => status === 'all' || q.status === status),
      open: list.filter((q) => q.status === 'open').length,
    }))
    .filter((g) => g.shown.length > 0)
    .sort((a, b) => b.open - a.open || latest(b).localeCompare(latest(a)))
}
