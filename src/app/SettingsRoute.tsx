import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadSettings = screenLoader(() => import('../features/settings/SettingsPage'))

/** Settings downloads separately, so the first visit stays small. Saved for offline use like every other file. */
export function SettingsRoute() {
  const { SettingsPage } = use(loadSettings())
  return <SettingsPage />
}
