import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadCorrections = screenLoader(() => import('../features/corrections/CorrectionsPage'))

/** Saved corrections download separately, so the first visit stays small. Saved for offline use like every other file. */
export function CorrectionsRoute() {
  const { CorrectionsPage } = use(loadCorrections())
  return <CorrectionsPage />
}
