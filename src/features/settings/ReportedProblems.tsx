import { useEffect, useRef, useState } from 'react'
import buttons from '../../components/buttons.module.css'
import { downloadTextFile } from '../../data/download'
import { useLearnerData } from '../../data/learnerDataContext'
import { REPORT_REASONS, reportsAsText } from '../../domain/problemReports'
import { getChapter } from '../../content'
import styles from './SettingsPage.module.css'

/** Problems reported while studying, to copy into a message. Shown only when there are some. */
export function ReportedProblems() {
  const { data, removeProblemReport } = useLearnerData()
  const reports = data.problemReports
  const [message, setMessage] = useState('')
  /** Each removal moves focus to the heading, because the button that had it is gone. */
  const [removals, setRemovals] = useState(0)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (removals > 0) headingRef.current?.focus()
  }, [removals])

  if (reports.length === 0 && removals === 0) return null

  async function copy() {
    const text = reportsAsText(reports)
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied.')
    } catch {
      downloadTextFile('kongbu-problems.txt', text, 'text/plain;charset=utf-8')
      setMessage('Downloaded as a text file.')
    }
  }

  return (
    <section className={`${styles.panel} ${styles.section}`} aria-labelledby="problems-heading">
      <h2 id="problems-heading" ref={headingRef} tabIndex={-1} className={styles.panelTitle}>
        Reported problems ({reports.length})
      </h2>
      {reports.length > 0 && (
        <>
          <ul className={styles.reports}>
            {[...reports].reverse().map((report) => {
              const chapter = getChapter(report.chapterId)
              const [title] = report.wording.split('\n')
              return (
                <li key={report.id}>
                  <div>
                    <p lang="ko" className={styles.strong}>{title}</p>
                    <p>{REPORT_REASONS[report.reason]}{report.note && `: ${report.note}`}</p>
                    <p className={styles.meta}>Chapter {chapter?.number} · {report.id}</p>
                  </div>
                  <button type="button" className={buttons.quiet} aria-label={`Remove report on ${title}`} onClick={() => { setMessage(''); void removeProblemReport(report.id).then(() => setRemovals((n) => n + 1)) }}>
                    Remove
                  </button>
                </li>
              )
            })}
          </ul>
          <div className={styles.row}>
            <button type="button" className={buttons.secondary} onClick={() => void copy()}>
              Copy all
            </button>
            <p role="status" className={styles.meta}>{message}</p>
          </div>
        </>
      )}
    </section>
  )
}
