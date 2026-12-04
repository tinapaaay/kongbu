import buttons from '../../components/buttons.module.css'
import type { ChapterProgress } from '../../domain/progress/chapterProgress'
import { useStartPractice } from '../../practice/useStartPractice'

interface StartPracticeButtonProps {
  chapterId: string
  progress: ChapterProgress
  mode?: 'chapter-practice' | 'guided-study'
  /** primary on light backgrounds; secondary (white) on the blue chapter banner. */
  variant?: 'primary' | 'secondary'
}

/**
 * Starts, resumes, or retakes the chapter's practice exam. Used at the top of the chapter
 * (so the main action is visible without scrolling) and again in the card at the end.
 * Shows nothing while a quiz of the same kind is unfinished elsewhere; the card at the end explains why.
 * An unfinished exam doesn't hide Study with tutor, or the other way round: they are saved separately.
 */
export function StartPracticeButton({ chapterId, progress, variant = 'primary', mode = 'chapter-practice' }: StartPracticeButtonProps) {
  const { start, starting, resumable, otherActive } = useStartPractice(chapterId, mode)
  if (otherActive) return null

  let label = mode === 'guided-study'
    ? 'Study with tutor'
    : progress.latestScore ? 'Take another practice exam' : 'Start practice exam'
  if (resumable) {
    label = mode === 'guided-study'
      ? `Resume study (${resumable.checkedQuestionIds?.length ?? 0}/${resumable.questionIds.length} checked)`
      : `Resume practice exam (${Object.keys(resumable.answers).length}/${resumable.questionIds.length} answered)`
  }

  return (
    <button type="button" className={buttons[variant]} onClick={start} disabled={starting}>
      {label}
    </button>
  )
}
