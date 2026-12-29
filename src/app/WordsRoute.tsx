import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadWords = screenLoader(() => import('../features/words/WordsPage'))

/** Flashcards download separately, so the first visit stays small. Saved for offline use like every other file. */
export function WordsRoute() {
  const { WordsPage } = use(loadWords())
  return <WordsPage />
}
