import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadTutor = screenLoader(() => import('../features/tutor/TutorPage'))

/** The AI tutor needs an internet connection and many visits never open it, so it downloads separately. */
export function TutorRoute() {
  const { TutorPage } = use(loadTutor())
  return <TutorPage />
}
