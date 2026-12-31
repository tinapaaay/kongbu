import { Link, useParams } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { formatDate } from '../../components/formatDate'
import { Notice } from '../../components/Notice'
import { PageHeader } from '../../components/PageHeader'
import { getChapter, getConcept } from '../../content'
import { useLearnerData } from '../../data/learnerDataContext'
import { scoresByChapter } from '../../domain/mock/mockTest'
import { percent } from '../../domain/progress/chapterProgress'
import { conceptStats } from '../../domain/progress/mistakes'
import { AnswerReview } from './AnswerReview'
import links from '../../components/links.module.css'
import styles from './ResultsPage.module.css'

/** A submitted mock test: the score, how each chapter and concept went, and every answer with its explanation. */
export function MockResultsPage() {
  const { sessionId } = useParams()
  const { data } = useLearnerData()
  const result = data.mockResults.find((r) => r.id === sessionId)

  if (!result) {
    return (
      <>
        <PageHeader title="Results not found" />
        <Notice>
          <p>There are no results for this mock test in this browser.</p>
          <p>
            <Link to="/mock">Go to mock tests</Link>
          </p>
        </Notice>
      </>
    )
  }

  // Answers in the order the questions were asked. Each keeps its own chapter and concept.
  const attempts = result.questionIds
    .map((id) => data.attempts.find((a) => a.sessionId === result.id && a.questionId === id))
    .filter((a) => a !== undefined)
  const byChapter = scoresByChapter(attempts)
  const byConcept = conceptStats(attempts)
    .filter((c) => c.correct < c.total)
    .sort((a, b) => a.correct / a.total - b.correct / b.total)
  const missed = attempts.filter((a) => !a.isCorrect).length
  const score = { correct: result.correctCount, total: result.totalCount }

  return (
    <>
      <PageHeader title="모의시험 결과" lang="ko" gloss="Mock test results" eyebrow={formatDate(result.submittedAt)} />

      <div className={styles.top}>
        <section className={styles.score} aria-labelledby="score-heading">
          <h2 id="score-heading" className={styles.visuallyHidden}>
            Score
          </h2>
          <p className={styles.scoreLine}>
            <span className={styles.big}>{score.correct}</span>
            <span className={styles.outOf}>/ {score.total}</span>
            <span className={styles.percent}>{percent(score)}%</span>
          </p>
          <p className={styles.meta}>
            {result.timedOut ? 'Time ran out, so the test was submitted with the answers you had. ' : ''}
            Practice only: this score doesn't change chapter mastery. Missed questions are in Mistakes.
          </p>
          <div className={styles.actions}>
            {missed > 0 && (
              <Link to="/practice/mistakes" className={buttons.primary}>
                Review mistakes
              </Link>
            )}
            <Link to="/mock" className={missed > 0 ? buttons.secondary : buttons.primary}>
              New mock test
            </Link>
          </div>
        </section>

        <section className={styles.concepts} aria-labelledby="chapters-heading">
          <h2 id="chapters-heading" className={styles.sectionTitle}>
            By chapter
          </h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Chapter</th>
                <th scope="col" className={styles.right}>
                  Correct
                </th>
              </tr>
            </thead>
            <tbody>
              {byChapter.map((row) => {
                const chapter = getChapter(row.chapterId)
                return (
                  <tr key={row.chapterId}>
                    <td>
                      <Link to={`/learn/${chapter?.number}`} className={links.go}>
                        <span className={styles.num}>{chapter?.number}</span> <span lang="ko">{chapter?.titleKo}</span>
                      </Link>
                    </td>
                    <td className={`${styles.right} ${styles.num}`}>
                      {row.correct}/{row.total}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {byConcept.length > 0 && (
            <>
              <h2 className={styles.sectionTitle}>Concepts to review</h2>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Concept</th>
                    <th scope="col" className={styles.right}>
                      Correct
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {byConcept.map((stat) => {
                    const concept = getConcept(stat.conceptId)
                    const chapter = concept ? getChapter(concept.chapterId) : undefined
                    return (
                      <tr key={stat.conceptId}>
                        <td>
                          <span lang="ko">{concept?.label ?? stat.conceptId}</span>
                          <span className={styles.gloss}>
                            {concept?.labelEn}
                            {chapter ? ` · Chapter ${chapter.number}` : ''}
                          </span>
                        </td>
                        <td className={`${styles.right} ${styles.num}`}>
                          {stat.correct}/{stat.total}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </>
          )}
        </section>
      </div>

      <section aria-labelledby="review-heading" className={styles.review}>
        <h2 id="review-heading" className={styles.sectionTitle}>
          Answers and explanations
        </h2>
        <p className={styles.meta}>Wrong and skipped answers are open. Select any question to show or hide it.</p>
        <ol className={styles.reviewList}>
          {attempts.map((attempt, i) => (
            <li key={attempt.id}>
              <AnswerReview attempt={attempt} number={i + 1} choiceOrder={result.choiceOrder[attempt.questionId]} />
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
