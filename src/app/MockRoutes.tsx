import { use } from 'react'
import { screenLoader } from '../components/screenLoader'

const loadMockSetup = screenLoader(() => import('../features/mock/MockSetupPage'))
const loadMock = screenLoader(() => import('../features/quiz/MockPage'))
const loadMockResults = screenLoader(() => import('../features/results/MockResultsPage'))

/** The mock test screens download separately, so the first visit stays small. Saved for offline use like every other file. */
export function MockSetupRoute() {
  const { MockSetupPage } = use(loadMockSetup())
  return <MockSetupPage />
}

export function MockRoute() {
  const { MockPage } = use(loadMock())
  return <MockPage />
}

export function MockResultsRoute() {
  const { MockResultsPage } = use(loadMockResults())
  return <MockResultsPage />
}
