import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadAccount = screenLoader(() => import('../sync/AccountPage'))

/** The account page downloads separately, so the first visit stays small. Saved for offline use like every other file. */
export function AccountRoute() {
  const { AccountPage } = use(loadAccount())
  return <AccountPage />
}
