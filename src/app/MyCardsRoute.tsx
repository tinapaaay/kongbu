import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadMyCards = screenLoader(() => import('../features/words/MyCardsPage'))

/** Imported flashcards download separately, so the first visit stays small. Saved for offline use like every other file. */
export function MyCardsRoute() {
  const { MyCardsPage } = use(loadMyCards())
  return <MyCardsPage />
}

export function MyCardsStudyRoute() {
  const { MyCardsStudyPage } = use(loadMyCards())
  return <MyCardsStudyPage />
}
