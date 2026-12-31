import { useState } from 'react'
import { Link } from 'react-router'
import { formatDate } from '../../components/formatDate'
import { PageHeader } from '../../components/PageHeader'
import { getChapter, getConcept } from '../../content'
import { useLearnerData } from '../../data/learnerDataContext'
import { MASTERY_ACCURACY, percent } from '../../domain/progress/chapterProgress'
import {
  longestOpenConcepts,
  MAX_EXAMS_SHOWN,
  repeatedExams,
  scoreHistory,
  studyDaysByWeek,
  weakConceptsByWeek,
  type ScorePoint,
  type WeekPoint,
} from '../../domain/progress/trends'
import { PracticeConceptButton } from '../../practice/PracticeConceptButton'
import { ColumnChart, type Column } from './ColumnChart'
import links from '../../components/links.module.css'
import styles from './ProgressPage.module.css'

const LONGEST_SHOWN = 3
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`
const scoreText = (s: ScorePoint) => `${s.correct}/${s.total} (${percent(s)}%)`

/** Progress over time (issue #55): three questions, each answered from saved study history. A trend needs two points; until then the page says so. */
export function ProgressPage({ now = () => new Date() }: { now?: () => Date }) {
  const { data } = useLearnerData()
  const [today] = useState(now)
  const exams = scoreHistory(data, 'exam')
  const mocks = scoreHistory(data, 'mock')
  const repeated = repeatedExams(exams)
  const weak = weakConceptsByWeek(data.attempts, today)
  const longest = longestOpenConcepts(data.attempts)
  const days = studyDaysByWeek(data, today)
  const mostWeak = niceMax(Math.max(...weak.map((w) => w.value), 0))

  return (
    <>
      <PageHeader title="학습 기록" lang="ko" gloss="Progress over time" />
      <p className={styles.intro}>Worked out only from the study saved in this browser. Weeks before you started are left out.</p>

      <div className={styles.sections}>
        <section className={styles.box} aria-labelledby="scores-heading">
          <h2 id="scores-heading" className={styles.title}>
            Are my scores going up?
          </h2>
          <ScoreTrend exams={exams} kind="practice exam" empty="Your practice exam scores will appear here after your first exam." />
          {repeated.length > 0 && (
            <>
              <h3 className={styles.subtitle}>Chapters you took more than once</h3>
              <ul className={styles.list}>
                {repeated.map((r) => (
                  <li key={r.chapterId} className={styles.row}>
                    <span className={styles.strong}>{chapterName(r.chapterId)}</span>
                    <span className={styles.meta}>
                      First {scoreText(r.first)}, latest <strong>{scoreText(r.latest)}</strong>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {mocks.length > 0 && (
            <>
              <h3 className={styles.subtitle}>Mock tests</h3>
              <ScoreTrend exams={mocks} kind="mock test" empty="" />
            </>
          )}
        </section>

        <section className={styles.box} aria-labelledby="weak-heading">
          <h2 id="weak-heading" className={styles.title}>
            Am I clearing my weak concepts?
          </h2>
          {weak.length === 0 ? (
            <p className={styles.meta}>Concepts you miss will be counted here after your first quiz.</p>
          ) : weak.length === 1 ? (
            <p className={styles.meta}>
              {count(weak[0].value, 'concept')} with open mistakes now. This is your first week of quizzes; a trend needs two.
            </p>
          ) : (
            <>
              <p className={styles.meta}>Concepts with an open mistake at the end of each week. Fewer is better.</p>
              <ColumnChart
                label="Weak concepts by week"
                nameHeading="Week"
                valueHeading="Weak concepts"
                columns={weekColumns(weak, 'concept', 'now')}
                max={mostWeak}
                marks={[mostWeak, mostWeak / 2, 0].map((value) => ({ value, text: String(value) }))}
              />
            </>
          )}
          {longest.length > 0 && (
            <>
              <h3 className={styles.subtitle}>Waiting longest</h3>
              <ul className={styles.list}>
                {longest.slice(0, LONGEST_SHOWN).map(({ conceptId, since }) => (
                  <li key={conceptId} className={styles.row}>
                    <span>
                      <span className={styles.strong} lang="ko">
                        {getConcept(conceptId)?.label ?? conceptId}
                      </span>{' '}
                      <span className={styles.gloss}>{getConcept(conceptId)?.labelEn}</span>
                      <br />
                      <span className={styles.meta}>Open since {formatDate(since)}</span>
                    </span>
                    <PracticeConceptButton conceptId={conceptId} />
                  </li>
                ))}
              </ul>
              <Link to="/practice/mistakes" className={`${links.row} ${links.foot}`}>
                See all mistakes
              </Link>
            </>
          )}
        </section>

        <section className={styles.box} aria-labelledby="days-heading">
          <h2 id="days-heading" className={styles.title}>
            Am I studying regularly?
          </h2>
          {days.length === 0 ? (
            <p className={styles.meta}>The days you study will be counted here.</p>
          ) : days.length === 1 ? (
            <p className={styles.meta}>
              {count(days[0].value, 'study day')} so far. This is your first week; a trend needs two.
            </p>
          ) : (
            <>
              <p className={styles.meta}>Days each week with a quiz, flashcards, form drills or an AI reply.</p>
              <ColumnChart
                label="Study days by week"
                nameHeading="Week"
                valueHeading="Study days"
                columns={weekColumns(days, 'day', 'so far')}
                max={7}
                marks={[7, 0].map((value) => ({ value, text: String(value) }))}
              />
            </>
          )}
        </section>
      </div>
    </>
  )
}

function ScoreTrend({ exams, kind, empty }: { exams: ScorePoint[]; kind: 'practice exam' | 'mock test'; empty: string }) {
  if (exams.length === 0) return <p className={styles.meta}>{empty}</p>
  if (exams.length === 1)
    return (
      <p className={styles.meta}>
        One {kind} so far: <strong>{scoreText(exams[0])}</strong>, {formatDate(exams[0].at)}. A trend needs two.
      </p>
    )
  const shown = exams.slice(-MAX_EXAMS_SHOWN)
  const isExam = kind === 'practice exam'
  const last = shown.length - 1
  return (
    <>
      <p className={styles.meta}>
        {exams.length > shown.length ? `Your last ${shown.length} of ${exams.length} ${kind}s` : `Your ${exams.length} ${kind}s`}, oldest first
        {isExam ? ', with the chapter number below each. Chapters differ, so a lower score isn’t always a step back.' : '.'}
      </p>
      <ColumnChart
        label={isExam ? 'Practice exam scores' : 'Mock test scores'}
        nameHeading={isExam ? 'Exam' : 'Mock test'}
        valueHeading="Score"
        columns={shown.map((exam, i): Column => ({
          id: exam.id,
          value: percent(exam),
          valueText: scoreText(exam),
          name: isExam ? `Chapter ${getChapter(exam.chapterId!)?.number ?? '?'}, ${formatDate(exam.at)}` : formatDate(exam.at),
          tick: isExam ? String(getChapter(exam.chapterId!)?.number ?? '') : i === 0 || i === last ? shortDate(new Date(exam.at)) : undefined,
        }))}
        max={100}
        marks={[100, 50, 0].map((value) => ({ value, text: `${value}%` }))}
        line={isExam ? { value: MASTERY_ACCURACY * 100, text: `${MASTERY_ACCURACY * 100}% for mastery` } : undefined}
      />
    </>
  )
}

/** Only the first and last week are labelled under the axis; the line above the chart names each one. */
function weekColumns(weeks: WeekPoint[], unit: string, current: 'now' | 'so far'): Column[] {
  return weeks.map(({ weekStart, value }, i) => {
    const [y, m, d] = weekStart.split('-').map(Number)
    const start = shortDate(new Date(y, m - 1, d))
    const isLast = i === weeks.length - 1
    return {
      id: weekStart,
      value,
      valueText: count(value, unit),
      name: isLast ? `This week, ${current}` : `Week of ${start}`,
      tick: isLast ? 'This week' : i === 0 ? start : undefined,
    }
  })
}

const shortDate = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

/** An even top for the axis, so its middle mark is a whole number too. */
const niceMax = (highest: number) => Math.max(4, Math.ceil(highest / 2) * 2)

function chapterName(chapterId: string) {
  const chapter = getChapter(chapterId)
  return chapter ? (
    <>
      {chapter.number} <span lang="ko">{chapter.titleKo}</span>
    </>
  ) : (
    chapterId
  )
}
