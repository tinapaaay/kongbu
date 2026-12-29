import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadProgress = screenLoader(() => import('../features/progress/ProgressPage'))

/** Progress over time downloads separately, so the first visit stays small. Saved for offline use like every other file. */
export function ProgressRoute() {
  const { ProgressPage } = use(loadProgress())
  return <ProgressPage />
}
