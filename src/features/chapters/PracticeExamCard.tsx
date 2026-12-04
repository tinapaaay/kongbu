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
  const exam = useStartPractice(chapterId)
  const study = useStartPractice(chapterId, 'guided-study')
  const { problem, questionCount } = exam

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

      <div className={styles.actions}>
        <StartPracticeButton chapterId={chapterId} progress={progress} />
        <StartPracticeButton chapterId={chapterId} progress={progress} variant="secondary" mode="guided-study" />
      </div>
      {/* A button is hidden while a quiz of its kind is unfinished elsewhere; say why instead of leaving a gap. */}
      {exam.otherActive && (
        <p className={styles.notice}>
          You have an unfinished practice exam in Chapter {getChapter(exam.otherActive.chapterId)?.number}.{' '}
          <Link to={`/quiz/${exam.otherActive.id}`}>Resume it</Link> before starting a new one.
        </p>
      )}
      {study.otherActive && (
        <p className={styles.notice}>
          You have unfinished practice in Chapter {getChapter(study.otherActive.chapterId)?.number}.{' '}
          <Link to={`/quiz/${study.otherActive.id}`}>Resume it</Link> to study with the tutor here.
        </p>
      )}
      {!exam.otherActive && !study.otherActive && (
        <p className={styles.meta}>
          Want feedback after each answer? Study with tutor shows the right answer and the explanation as you go. It
          uses Kongbu’s own explanations, not AI.
        </p>
      )}

      {problem && (
        <p role="alert" className={styles.notice}>
          {problem}
        </p>
      )}
    </section>
  )
}
