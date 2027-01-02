import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadMixed = screenLoader(() => import('../features/listening/MixedListeningPage'))

/** Both screens download separately, so the first visit stays small. Saved for offline use like every other file. */
export function MixedListeningSetupRoute() {
  const { MixedListeningSetupPage } = use(loadMixed())
  return <MixedListeningSetupPage />
}

export function MixedListeningRoute() {
  const { MixedListeningPage } = use(loadMixed())
  return <MixedListeningPage />
}
