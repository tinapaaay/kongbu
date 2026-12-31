import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadMistakes = screenLoader(() => import('../features/mistakes/MistakesPage'))

/** The Mistakes page downloads separately, so the first visit stays small. Saved for offline use like every other file. */
export function MistakesRoute() {
  const { MistakesPage } = use(loadMistakes())
  return <MistakesPage />
}
