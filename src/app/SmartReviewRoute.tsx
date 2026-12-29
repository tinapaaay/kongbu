import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadReview = screenLoader(() => import('../features/review/SmartReviewPage'))

/** Downloads separately, so the first visit stays small. It is saved for offline use like every other file. */
export function SmartReviewRoute() {
  const { SmartReviewPage } = use(loadReview())
  return <SmartReviewPage />
}
