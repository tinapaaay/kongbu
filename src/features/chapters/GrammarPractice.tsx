import { Link } from 'react-router'
import { useChapterContent } from '../../content/useChapterContent'
import { useLearnerData } from '../../data/learnerDataContext'
import { REVIEW_SIZE } from '../../domain/quiz/buildSession'
import { PracticeConceptButton } from '../../practice/PracticeConceptButton'
import styles from './LessonContent.module.css'

/**
 * DESIGN.md "Grammar practice": a short quiz on just this grammar point, at the end of its box.
 * It is the same concept review that Mistakes offers, so it counts as practice but not toward mastery.
 */
export function GrammarPractice({ chapterId, conceptId }: { chapterId: string; conceptId: string }) {
  const { data } = useLearnerData()
  const { questions } = useChapterContent(chapterId)
  const count = questions.filter((q) => q.conceptId === conceptId).length
  if (count === 0) return null

  const active = data.activeSession
  return (
    <div className={styles.grammarPractice}>
      {active ? (
        <p className={styles.grammarPracticeNote}>
          Finish your unfinished quiz first. <Link to={`/quiz/${active.id}`}>Resume it</Link>
        </p>
      ) : (
        <>
          <PracticeConceptButton conceptId={conceptId} label="Practice this grammar" />
          <p className={styles.grammarPracticeNote}>
            <span className={styles.num}>{Math.min(count, REVIEW_SIZE)}</span> questions on just this grammar, from the{' '}
            <span className={styles.num}>{count}</span> for it in this chapter
          </p>
        </>
      )}
    </div>
  )
}
