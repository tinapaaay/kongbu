import { Link, Navigate, useParams } from 'react-router'
import { Notice } from '../../components/Notice'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { StorageNotice } from '../../app/StorageNotice'
import { useLearnerData } from '../../data/learnerDataContext'
import { MockPlayer } from './MockPlayer'
import styles from './QuizPage.module.css'

/**
 * Decides what /mock/:sessionId shows: the unfinished mock test with this id, its results once submitted,
 * or a "not found" message.
 */
export function MockPage() {
  const { sessionId } = useParams()
  const { data } = useLearnerData()
  if (data.mockSession && data.mockSession.id === sessionId) return <MockPlayer key={sessionId} initial={data.mockSession} />
  if (data.mockResults.some((r) => r.id === sessionId)) return <Navigate to={`/mock/${sessionId}/results`} replace />
  return <MockNotFound />
}

function MockNotFound() {
  useDocumentTitle('Mock test not found')
  return (
    <main id="main" className={styles.missing}>
      <StorageNotice />
      <h1 className={styles.missingTitle}>Mock test not found</h1>
      <Notice>
        <p>This mock test doesn't exist in this browser. It may have been discarded, or started in another browser.</p>
        <p>
          <Link to="/mock">Start a mock test</Link> · <Link to="/">Go to the dashboard</Link>
        </p>
      </Notice>
    </main>
  )
}
