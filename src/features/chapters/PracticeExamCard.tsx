import { SectionHeader } from '../../components/SectionHeader'
import { getChapter } from '../../content'
import { percent, type ChapterProgress } from '../../domain/progress/chapterProgress'
import { QUIZ_SIZE } from '../../domain/quiz/buildSession'
import { DiscardQuizButton } from '../../practice/DiscardQuizButton'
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
      {/* Only one exam and one study session are kept unfinished at a time. Say why a button opens another chapter. */}
      {exam.otherActive && (
        <p className={styles.meta}>
          One practice exam is kept at a time. Finish your Chapter {getChapter(exam.otherActive.chapterId)?.number} exam,
          or <DiscardQuizButton session={exam.otherActive} /> to start this chapter’s.
        </p>
      )}
      {study.otherActive && (
        <p className={styles.meta}>
          {study.otherActive.type === 'guided-study'
            ? `One study session is kept at a time. Finish Chapter ${getChapter(study.otherActive.chapterId)?.number}’s, or `
            : 'Finish your grammar quiz first, or '}
          <DiscardQuizButton session={study.otherActive} /> to study this chapter with the tutor.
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
