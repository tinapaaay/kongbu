import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadDrills = screenLoader(() => import('../features/drills/DrillsPage'))

/** Form drills download separately, so the first visit stays small. Saved for offline use like every other file. */
export function DrillsRoute() {
  const { DrillsPage } = use(loadDrills())
  return <DrillsPage />
}
