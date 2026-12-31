import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { formatDate } from '../../components/formatDate'
import { PageHeader } from '../../components/PageHeader'
import { PracticeTabs } from '../../practice/PracticeTabs'
import { chapters, forgetFailedChapters, loadChapterContent } from '../../content'
import type { Chapter, ChapterId } from '../../content/schemas'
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
  const presets = chapterPresets(data, available)
  // The first preset is the starting choice: the chapters you have studied, or every chapter if you haven't started any.
  const [chosen, setChosen] = useState<Set<string>>(() => new Set(presets[0].ids))
  const activePreset = presets.find((p) => sameChapters(p.ids, chosen))
  const [starting, setStarting] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const pending = data.mockSession
  // Read the clock once per visit, not on every render. The player shows the live countdown.
  const [openedAt] = useState(() => new Date())
  const left = pending ? remainingMs(pending, openedAt) : 0
  const recent = [...data.mockResults].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)).slice(0, RECENT_RESULTS)

  function choose(ids: string[]) {
    setProblem(null)
    setChosen(new Set(ids))
  }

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
      <PageHeader title="모의시험" lang="ko" gloss="Mock test" eyebrow="Practice" />
      <PracticeTabs current="mock" />
      <p className={styles.intro}>
        {MOCK_SIZE} reading questions from the chapters you choose, in {MOCK_MINUTES} minutes.
      </p>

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
            <div role="group" aria-label="Quick choices" className={styles.presets}>
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={preset === activePreset}
                  className={preset === activePreset ? `${styles.preset} ${styles.presetOn}` : styles.preset}
                  onClick={() => choose(preset.ids)}
                >
                  {preset.label} ({preset.ids.length})
                </button>
              ))}
            </div>
            <details className={styles.details}>
              <summary className={styles.summary}>Choose one by one</summary>
              <button type="button" className={`${buttons.quiet} ${styles.clear}`} onClick={() => choose([])}>
                Clear
              </button>
              <fieldset className={styles.chapters}>
                <legend className={styles.visuallyHidden}>Chapters to include</legend>
                {available.map((chapter) => (
                  <label key={chapter.id} className={styles.chapter}>
                    <input type="checkbox" checked={chosen.has(chapter.id)} onChange={() => toggle(chapter.id)} />
                    <span className={styles.num}>{chapter.number}</span>
                    <span>
                      <span lang="ko">{chapter.titleKo}</span> <span className={styles.gloss}>{chapter.titleEn}</span>
                    </span>
                  </label>
                ))}
              </fieldset>
            </details>
            <ul className={styles.rules}>
              <li>Questions are spread evenly across the chapters you choose and their topics.</li>
              <li>No right or wrong is shown until you submit. Unanswered questions count as wrong.</li>
              <li>There is no pause. The clock keeps running if you leave, and the test submits itself when time runs out.</li>
              <li>Practice only, not an official EPS-TOPIK exam. It doesn't change chapter mastery, but missed questions appear in Mistakes.</li>
            </ul>
            <div className={styles.startBar}>
              {problem && (
                <p role="alert" className={styles.problem}>
                  {problem}
                </p>
              )}
              <button type="button" className={buttons.primary} onClick={() => void start()} disabled={starting}>
                Start {MOCK_MINUTES}-minute test{chosen.size > 0 ? ` (${chosen.size} ${chosen.size === 1 ? 'chapter' : 'chapters'})` : ''}
              </button>
            </div>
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

interface ChapterPreset {
  label: string
  ids: string[]
}

/** One-tap choices. "Studied" (chapters you have opened or answered questions in) comes first, and only when it adds something. */
function chapterPresets(data: LearnerData, available: Chapter[]): ChapterPreset[] {
  const inBook = (volume: number) => available.filter((c) => c.textbookRef.volume === volume).map((c) => c.id)
  const books: ChapterPreset[] = [
    { label: 'All chapters', ids: available.map((c) => c.id) },
    { label: 'Book 1', ids: inBook(1) },
    { label: 'Book 2', ids: inBook(2) },
  ]
  const seen = new Set<string>([...Object.keys(data.chapterVisits), ...data.attempts.map((a) => a.chapterId)])
  const studied = available.filter((c) => seen.has(c.id)).map((c) => c.id)
  if (studied.length === 0) return books
  const same = books.find((b) => sameChapters(b.ids, new Set(studied)))
  // Everything studied is exactly one of the others: put that one first instead of showing the same choice twice.
  return same ? [same, ...books.filter((b) => b !== same)] : [{ label: 'Studied', ids: studied }, ...books]
}

function sameChapters(ids: string[], chosen: Set<string>): boolean {
  return ids.length === chosen.size && ids.every((id) => chosen.has(id))
}
