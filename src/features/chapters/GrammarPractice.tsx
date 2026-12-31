import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { getChapter } from '../../content'
import { useChapterContent } from '../../content/useChapterContent'
import { useLearnerData } from '../../data/learnerDataContext'
import { REVIEW_SIZE } from '../../domain/quiz/buildSession'
import { DiscardQuizButton } from '../../practice/DiscardQuizButton'
import { PracticeConceptButton } from '../../practice/PracticeConceptButton'
import { TutorLink } from '../../practice/TutorLink'
import links from '../../components/links.module.css'
import styles from './LessonContent.module.css'

/**
 * DESIGN.md "Grammar practice": a short quiz on just this grammar point, at the end of its box.
 * It is the same concept review that Mistakes offers, so it counts as practice but not toward mastery.
 * Form drills are always available: they keep their own history and never touch an unfinished quiz.
 */
export function GrammarPractice({ chapterId, conceptId }: { chapterId: string; conceptId: string }) {
  const { data } = useLearnerData()
  const { questions, drills = [] } = useChapterContent(chapterId)
  const count = questions.filter((q) => q.conceptId === conceptId).length
  const drillCount = drills.filter((d) => d.conceptId === conceptId).length
  if (count === 0 && drillCount === 0) return null
  const number = getChapter(chapterId)?.number

  // Only unfinished practice (guided study or a concept review) holds back the quiz button; an exam doesn't.
  const pending = data.practiceSession
  const quizAvailable = count > 0 && !pending
  return (
    <div className={styles.grammarPractice}>
      {quizAvailable && <PracticeConceptButton conceptId={conceptId} label="Practice this grammar" />}
      {drillCount > 0 && (
        <Link to={`/learn/${number}/drills?concept=${encodeURIComponent(conceptId)}`} className={buttons.secondary}>
          Drill the forms
        </Link>
      )}
      <p className={styles.grammarPracticeNote}>
        {quizAvailable && (
          <>
            <span className={styles.num}>{Math.min(count, REVIEW_SIZE)}</span> questions on just this grammar
          </>
        )}
        {quizAvailable && drillCount > 0 && ' · '}
        {drillCount > 0 && (
          <>
            <span className={styles.num}>{drillCount}</span> form drills
          </>
        )}
        {count > 0 && pending && (
          <>
            {drillCount > 0 && ' · '}
            Finish your unfinished practice to quiz this grammar. <Link to={`/quiz/${pending.id}`}>Resume it</Link> or{' '}
            <DiscardQuizButton session={pending} />
          </>
        )}
      </p>
      <TutorLink conceptId={conceptId} className={`${links.go} ${links.small}`} />
    </div>
  )
}
