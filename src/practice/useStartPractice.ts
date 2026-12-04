import { useState } from 'react'
import { useNavigate } from 'react-router'
import { forgetFailedChapters, getConcept, loadChapterContent } from '../content'
import { useChapterContent } from '../content/useChapterContent'
import { useLearnerData } from '../data/learnerDataContext'
import { slotFor, type ActiveSession } from '../domain/learnerData'
import { buildChapterSession, buildConceptReview } from '../domain/quiz/buildSession'

/**
 * Starting a chapter practice exam or guided study ("Study with tutor").
 * They use different slots, so an unfinished exam never blocks study and study never touches the exam.
 * If a quiz of the same kind is already unfinished, the learner resumes it instead,
 * so a half-done quiz is never thrown away by accident.
 */
export function useStartPractice(chapterId: string, mode: 'chapter-practice' | 'guided-study' = 'chapter-practice') {
  const { data, saveActiveSession } = useLearnerData()
  const navigate = useNavigate()
  const [starting, setStarting] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)

  const pending: ActiveSession | null = data[slotFor(mode)]
  const { questions } = useChapterContent(chapterId)
  const questionCount = questions.length
  const isResumable = pending?.chapterId === chapterId && pending.type === mode

  async function start() {
    if (pending) {
      navigate(`/quiz/${pending.id}`)
      return
    }
    setStarting(true)
    const result = buildChapterSession({
      chapterId,
      mode,
      questions,
      attempts: data.attempts,
      now: new Date(),
    })
    if (!result.ok) {
      setProblem(`This chapter needs ${result.needed} questions for a practice exam and has ${result.available}.`)
      setStarting(false)
      return
    }
    const saved = await saveActiveSession(result.session)
    // If another tab started a quiz of this kind first, open that one rather than a quiz that wasn't saved.
    navigate(`/quiz/${saved[slotFor(mode)]?.id ?? result.session.id}`)
  }

  return {
    start,
    starting,
    problem,
    questionCount,
    /** An unfinished quiz of this kind in this chapter. */
    resumable: isResumable ? pending : null,
    /** An unfinished quiz of this kind elsewhere (another chapter, or a concept review), to finish first. */
    otherActive: pending && !isResumable ? pending : null,
  }
}

/**
 * Starting a short quiz on one concept, from Mistakes, Results or a grammar box. It shares the practice
 * slot with guided study, never the exam slot. An unfinished practice quiz is resumed instead of being replaced.
 */
export function useStartConceptReview() {
  const { data, saveActiveSession } = useLearnerData()
  const navigate = useNavigate()
  const [starting, setStarting] = useState<string | null>(null)
  const [problem, setProblem] = useState<string | null>(null)
  const pending = data.practiceSession

  async function start(conceptId: string) {
    if (pending) {
      navigate(`/quiz/${pending.id}`)
      return
    }
    setStarting(conceptId)
    setProblem(null)
    const chapterId = getConcept(conceptId)?.chapterId ?? ''
    let questions
    try {
      // Usually already downloaded (you are looking at that chapter's mistakes); fetched if not.
      questions = (await loadChapterContent(chapterId)).questions
    } catch {
      forgetFailedChapters()
      setProblem("This chapter couldn't be loaded. Check your internet connection, then try again.")
      setStarting(null)
      return
    }
    const result = buildConceptReview({ conceptId, questions, attempts: data.attempts, now: new Date() })
    if (!result.ok) {
      setStarting(null)
      return
    }
    const saved = await saveActiveSession(result.session)
    navigate(`/quiz/${saved.practiceSession?.id ?? result.session.id}`)
  }

  return { start, starting, problem, pendingPractice: pending }
}
