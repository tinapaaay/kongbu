import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { formatDate } from '../../components/formatDate'
import { PageHeader } from '../../components/PageHeader'
import { chapters, forgetFailedChapters, loadChapterContent } from '../../content'
import type { ChapterId } from '../../content/schemas'
import { useLearnerData } from '../../data/learnerDataContext'
import type { LearnerData } from '../../domain/learnerData'
import { buildMockSession, formatClock, MOCK_MINUTES, MOCK_SIZE, remainingMs } from '../../domain/mock/mockTest'
import { percent } from '../../domain/progress/chapterProgress'
import styles from './MockSetupPage.module.css'

/** How many past results to list. */
const RECENT_RESULTS = 5

/**
 * /mock: choose chapters and start a timed mock test, or resume the one in progress.
 * Only one mock test can be unfinished at a time, and it has its own slot, so it never blocks or replaces a chapter quiz.
 */
export function MockSetupPage() {
  const { data, saveMockSession } = useLearnerData()
  const navigate = useNavigate()
  const available = chapters.filter((c) => c.contentStatus === 'available')
  const [chosen, setChosen] = useState<Set<string>>(() => defaultChapters(data, available.map((c) => c.id)))
  const [starting, setStarting] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const pending = data.mockSession
  // Read the clock once per visit, not on every render. The player shows the live countdown.
  const [openedAt] = useState(() => new Date())
  const left = pending ? remainingMs(pending, openedAt) : 0
  const recent = [...data.mockResults].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)).slice(0, RECENT_RESULTS)

  function toggle(id: string) {
    setProblem(null)
    setChosen((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  async function start() {
    if (chosen.size === 0) {
      setProblem('Choose at least one chapter.')
      return
    }
    setStarting(true)
    setProblem(null)
    const chapterIds = available.filter((c) => chosen.has(c.id)).map((c) => c.id as ChapterId)
    let questions
    try {
      // Only the chosen chapters are downloaded, and usually they already are.
      questions = (await Promise.all(chapterIds.map((id) => loadChapterContent(id)))).flatMap((c) => c.questions)
    } catch {
      forgetFailedChapters()
      setProblem("Some chapters couldn't be loaded. Check your internet connection, then try again.")
      setStarting(false)
      return
    }
    const result = buildMockSession({ chapterIds, questions, now: new Date() })
    if (!result.ok) {
      setProblem(
        result.reason === 'not-enough-questions'
          ? `These chapters have ${result.available} questions, and a mock test needs ${result.needed}. Add another chapter.`
          : 'Choose at least one chapter.',
      )
      setStarting(false)
      return
    }
    const saved = await saveMockSession(result.session)
    // If another tab started a mock test first, open that one rather than a test that wasn't saved.
    navigate(`/mock/${saved.mockSession?.id ?? result.session.id}`)
  }

  return (
    <>
      <PageHeader title="Mock test" gloss={`${MOCK_SIZE} reading questions from the chapters you choose, in ${MOCK_MINUTES} minutes.`} />

      <section className={styles.box} aria-labelledby="mock-start-heading">
        {pending ? (
          <>
            <h2 id="mock-start-heading" className={styles.boxTitle}>
              Unfinished mock test
            </h2>
            <p className={styles.meta}>
              {left > 0
                ? `About ${formatClock(left)} left. The clock kept running while you were away.`
                : 'Time ran out while you were away. Open it to see your score.'}
            </p>
            <Link to={`/mock/${pending.id}`} className={buttons.primary}>
              {left > 0 ? 'Resume mock test' : 'See score'}
            </Link>
          </>
        ) : (
          <>
            <h2 id="mock-start-heading" className={styles.boxTitle}>
              Choose chapters
            </h2>
            <fieldset className={styles.chapters}>
              <legend className={styles.visuallyHidden}>Chapters to include</legend>
              {available.map((chapter) => (
                <label key={chapter.id} className={styles.chapter}>
                  <input type="checkbox" checked={chosen.has(chapter.id)} onChange={() => toggle(chapter.id)} />
                  <span className={styles.num}>{chapter.number}</span>
                  <span lang="ko">{chapter.titleKo}</span>
                </label>
              ))}
            </fieldset>
            <div className={styles.quick}>
              <button type="button" className={buttons.textButton} onClick={() => setChosen(new Set(available.map((c) => c.id)))}>
                Select all
              </button>
              <button type="button" className={buttons.textButton} onClick={() => setChosen(new Set())}>
                Clear
              </button>
            </div>
            <ul className={styles.rules}>
              <li>Questions are spread evenly across the chapters you choose and their topics.</li>
              <li>No right or wrong is shown until you submit. Unanswered questions count as wrong.</li>
              <li>There is no pause. The clock keeps running if you leave, and the test submits itself when time runs out.</li>
              <li>Practice only, not an official EPS-TOPIK exam. It doesn't change chapter mastery, but missed questions appear in Mistakes.</li>
            </ul>
            {problem && (
              <p role="alert" className={styles.problem}>
                {problem}
              </p>
            )}
            <button type="button" className={buttons.primary} onClick={() => void start()} disabled={starting}>
              Start {MOCK_MINUTES}-minute test{chosen.size > 0 ? ` (${chosen.size} ${chosen.size === 1 ? 'chapter' : 'chapters'})` : ''}
            </button>
          </>
        )}
      </section>

      {recent.length > 0 && (
        <section className={styles.box} aria-labelledby="mock-past-heading">
          <h2 id="mock-past-heading" className={styles.boxTitle}>
            Past mock tests
          </h2>
          <ul className={styles.past}>
            {recent.map((r) => (
              <li key={r.id}>
                <Link to={`/mock/${r.id}/results`}>{formatDate(r.submittedAt)}</Link>{' '}
                <span className={styles.meta}>
                  <span className={styles.num}>
                    {r.correctCount}/{r.totalCount}
                  </span>{' '}
                  ({percent({ correct: r.correctCount, total: r.totalCount })}%) · {r.chapterIds.length} {r.chapterIds.length === 1 ? 'chapter' : 'chapters'}
                  {r.timedOut ? ' · time ran out' : ''}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

/** The chapters you have opened or answered questions in; every chapter if you haven't started any yet. */
function defaultChapters(data: LearnerData, availableIds: string[]): Set<string> {
  const studied = new Set([...Object.keys(data.chapterVisits), ...data.attempts.map((a) => a.chapterId)])
  const picked = availableIds.filter((id) => studied.has(id))
  return new Set(picked.length > 0 ? picked : availableIds)
}
