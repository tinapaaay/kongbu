import buttons from '../../components/buttons.module.css'
import { getChapter } from '../../content'
import type { ActiveSession } from '../../domain/learnerData'
import type { ChapterProgress } from '../../domain/progress/chapterProgress'
import { useStartPractice } from '../../practice/useStartPractice'

interface StartPracticeButtonProps {
  chapterId: string
  progress: ChapterProgress
  mode?: 'chapter-practice' | 'guided-study'
  /** primary and secondary on light backgrounds. On the blue chapter banner: secondary (white) for the main action, onBlue (outlined) beside it. */
  variant?: 'primary' | 'secondary' | 'onBlue'
}

const answered = (s: ActiveSession) => `${Object.keys(s.answers).length}/${s.questionIds.length} answered`
const checked = (s: ActiveSession) => `${s.checkedQuestionIds?.length ?? 0}/${s.questionIds.length} checked`

/**
 * The chapter's practice exam button, or its Study with tutor button. Used at the top of the chapter
 * (so the main action is visible without scrolling) and again in the card at the end.
 * Each button always stays in its place and always names its own kind (exam or study with tutor).
 * If a quiz of its kind is unfinished somewhere else, it says so and opens that one, since only one
 * of each kind is kept at a time. An exam and a study session are saved separately.
 */
export function StartPracticeButton({ chapterId, progress, variant = 'primary', mode = 'chapter-practice' }: StartPracticeButtonProps) {
  const { start, starting, resumable, otherActive } = useStartPractice(chapterId, mode)
  const label = mode === 'guided-study' ? studyLabel(resumable, otherActive) : examLabel(progress, resumable, otherActive)

  return (
    <button type="button" className={buttons[variant]} onClick={start} disabled={starting}>
      {label}
    </button>
  )
}

function examLabel(progress: ChapterProgress, here: ActiveSession | null, elsewhere: ActiveSession | null) {
  if (here) return `Resume practice exam (${answered(here)})`
  if (elsewhere) return `Resume Chapter ${getChapter(elsewhere.chapterId)?.number} exam (${answered(elsewhere)})`
  return progress.latestScore ? 'Take another practice exam' : 'Start practice exam'
}

function studyLabel(here: ActiveSession | null, elsewhere: ActiveSession | null) {
  if (here) return `Resume study with tutor (${checked(here)})`
  if (elsewhere?.type === 'guided-study') return `Resume Chapter ${getChapter(elsewhere.chapterId)?.number} study with tutor (${checked(elsewhere)})`
  if (elsewhere) return `Resume grammar quiz (${answered(elsewhere)})`
  return 'Study with tutor'
}
