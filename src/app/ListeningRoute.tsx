import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadListening = screenLoader(() => import('../features/listening/ListeningPage'))

/** Listening downloads separately, so the first visit stays small. It is saved for offline use like every other file. */
export function ListeningRoute() {
  const { ListeningPage } = use(loadListening())
  return <ListeningPage />
}
