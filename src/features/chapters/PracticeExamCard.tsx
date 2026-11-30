import { Link } from 'react-router'
import { SectionHeader } from '../../components/SectionHeader'
import { getChapter } from '../../content'
import { percent, type ChapterProgress } from '../../domain/progress/chapterProgress'
import { QUIZ_SIZE } from '../../domain/quiz/buildSession'
import { useStartPractice } from '../../practice/useStartPractice'
import { StartPracticeButton } from './StartPracticeButton'
import styles from './PracticeExamCard.module.css'

/** The end of the chapter: start, resume, or retake the practice exam. */
export function PracticeExamCard({ chapterId, progress }: { chapterId: string; progress: ChapterProgress }) {
  const { problem, questionCount, otherActive, resumable } = useStartPractice(chapterId)
  const otherChapter = otherActive ? getChapter(otherActive.chapterId) : undefined

  return (
    <section className={styles.card} aria-labelledby="practice">
      <SectionHeader kind="reading" labelKo="연습 시험" labelEn="Practice exam" id="practice" />

      <p>
        {QUIZ_SIZE} original EPS-TOPIK-style questions, chosen from {questionCount} for this chapter. Answers and
        explanations appear after you submit.
      </p>
      <p className={styles.meta}>
        These are practice questions written for Kongbu, not real exam questions. Questions you missed before
        come back first.
      </p>

      {progress.latestScore && (
        <p className={styles.meta}>
          Last score: <strong>{progress.latestScore.correct}/{progress.latestScore.total}</strong> (
          {percent(progress.latestScore)}%) · {progress.sessionsCompleted}{' '}
          {progress.sessionsCompleted === 1 ? 'practice session' : 'practice sessions'} completed
        </p>
      )}

      {otherActive ? (
        <p className={styles.notice}>
          You have an unfinished quiz in Chapter {otherChapter?.number}.{' '}
          <Link to={`/quiz/${otherActive.id}`}>Resume it</Link> before starting a new one.
        </p>
      ) : (
        <>
          <div className={styles.actions}>
            <StartPracticeButton chapterId={chapterId} progress={progress} />
            <StartPracticeButton chapterId={chapterId} progress={progress} variant="secondary" mode="guided-study" />
          </div>
          {resumable ? (
            // Only one quiz can be open at a time, so the other button is hidden; say why instead of leaving a gap.
            <p className={styles.meta}>
              {resumable.type === 'guided-study'
                ? 'Finish your tutor session to start a practice exam.'
                : 'Finish your practice exam to study with the tutor.'}
            </p>
          ) : (
            <p className={styles.meta}>
              Want feedback after each answer? Study with tutor shows the right answer and the explanation as you go. It
              uses Kongbu’s own explanations, not AI.
            </p>
          )}
        </>
      )}

      {problem && (
        <p role="alert" className={styles.notice}>
          {problem}
        </p>
      )}
    </section>
  )
}
