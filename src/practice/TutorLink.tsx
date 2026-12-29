import { Link } from 'react-router'
import { getChapter, getConcept } from '../content'

/**
 * Opens AI practice set up for one grammar point (issue #53). Nothing is sent until the learner presses Start there.
 * Renders nothing for words and culture: the tutor's focus is always a grammar point of the chapter.
 */
export function TutorLink({ conceptId, className }: { conceptId: string; className?: string }) {
  const concept = getConcept(conceptId)
  const chapter = concept && getChapter(concept.chapterId)
  if (concept?.kind !== 'grammar' || !chapter) return null
  return (
    <Link
      to={`/learn/${chapter.number}/tutor?focus=${encodeURIComponent(conceptId)}`}
      className={className}
      // Starts with the visible text, so voice control still works; the meaning keeps repeated links distinct.
      aria-label={`Practice with the AI tutor: ${concept.labelEn}`}
    >
      Practice with the AI tutor
    </Link>
  )
}
