import { lazy, Suspense, useEffect, useId, useRef, useState, type ChangeEvent } from 'react'
import buttons from '../../components/buttons.module.css'
import { PageHeader } from '../../components/PageHeader'
import { formatDate } from '../../components/formatDate'
import { MAX_BACKUP_BYTES, parseBackup, type BackupSummary } from '../../data/backup'
import { downloadTextFile } from '../../data/download'
import { useLearnerData } from '../../data/learnerDataContext'
import { isAppleMobileBrowserTab, isStoragePersisted } from '../../data/storageSafety'
import { formatBytes, savedSizeBytes, STORAGE_BUDGET_BYTES, storageLevel } from '../../data/storageSize'
import { backupReminder, backupReminderText } from '../../domain/backupReminder'
import type { LearnerData } from '../../domain/learnerData'
import fileInput from '../../components/fileInput.module.css'
import { isSmartReview } from '../../domain/review/smartReviewId'
import styles from './SettingsPage.module.css'

type RestoreState =
  | { step: 'idle' }
  | { step: 'error'; message: string }
  | { step: 'confirm'; fileName: string; data: LearnerData; summary: BackupSummary }
  | { step: 'done'; summary: BackupSummary }

interface SettingsPageProps {
  /** Replaced in tests so no real file download happens. */
  download?: (fileName: string, text: string) => void
  /** The current time. Tests pass a fixed clock so "N days ago" doesn't depend on the day they run. */
  now?: () => Date
}

const SyncSettings = lazy(() => import('../../sync/SyncSettings').then((module) => ({ default: module.SyncSettings })))

const ForgetDevice = lazy(() => import('../../sync/ForgetDevice').then((module) => ({ default: module.ForgetDevice })))

const ReportedProblems = lazy(() => import('./ReportedProblems').then((module) => ({ default: module.ReportedProblems })))

const systemNow = () => new Date()

export function SettingsPage({ download = downloadTextFile, now = systemNow }: SettingsPageProps) {
  const { data, exportBackup, restoreBackup } = useLearnerData()
  const [appleBrowserTab] = useState(() => isAppleMobileBrowserTab())
  const [persisted, setPersisted] = useState(false)
  useEffect(() => {
    let cancelled = false
    void isStoragePersisted().then((kept) => !cancelled && setPersisted(kept))
    return () => {
      cancelled = true
    }
  }, [])
  const [restore, setRestore] = useState<RestoreState>({ step: 'idle' })
  const fileRef = useRef<HTMLInputElement>(null)
  const cancelRestoreRef = useRef<HTMLButtonElement>(null)
  const restoredRef = useRef<HTMLParagraphElement>(null)
  const previousStep = useRef<RestoreState['step']>('idle')
  // The confirm step replaces the file picker and the other way round, so keyboard focus moves along with it.
  useEffect(() => {
    if (restore.step === 'confirm') cancelRestoreRef.current?.focus()
    else if (restore.step === 'done') restoredRef.current?.focus()
    else if (previousStep.current === 'confirm') fileRef.current?.focus()
    previousStep.current = restore.step
  }, [restore.step])
  const [downloaded, setDownloaded] = useState(false)
  const fileInputId = useId()

  // Read the clock once when the page opens, not on every render.
  const [openedAt] = useState(now)
  const [hadReports] = useState(data.problemReports.length > 0)

  // The same rule as the Dashboard's reminder; Settings shows it even while the Dashboard's is snoozed.
  const reminder = backupReminder(data, openedAt)
  const syncRecords = [...data.sessions, ...data.attempts, ...data.visitRecords, ...data.cardRecords, ...data.wordReviews, ...data.drillReviews]
  const localOnly = data.tutorSessions.length + data.savedCorrections.length + data.problemReports.length + data.listeningAnswers.length + data.mockResults.length + Object.keys(data.wordSummaries).length + Object.keys(data.drillSummaries).length + [data.activeSession, data.practiceSession, data.mockSession].filter(Boolean).length
  const deviceProgress = { records: syncRecords.length + localOnly, unsynced: syncRecords.filter((r) => !r.serverReceivedAt).length, localOnly }

  async function handleDownload() {
    const { fileName, text } = await exportBackup()
    download(fileName, text)
    setDownloaded(true)
  }

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    // Clear the input so choosing the same file again still triggers a change.
    input.value = ''
    if (!file) return

    if (file.size > MAX_BACKUP_BYTES) {
      setRestore({ step: 'error', message: 'This file is too large to be a Kongbu backup.' })
      return
    }
    const result = parseBackup(await file.text())
    setRestore(
      result.ok
        ? { step: 'confirm', fileName: file.name, data: result.data, summary: result.summary }
        : { step: 'error', message: `${result.message} Your current progress was not changed.` },
    )
  }

  async function confirmRestore() {
    if (restore.step !== 'confirm') return
    if (!await restoreBackup(restore.data)) return
    setRestore({ step: 'done', summary: restore.summary })
  }

  return (
    <>
      <PageHeader title="설정" lang="ko" gloss="Settings" />
      <div className={styles.explainer}>
        {appleBrowserTab ? (
          <p>
            <strong>Add Kongbu to your Home Screen</strong> (Share → Add to Home Screen) so Safari doesn't clear your
            progress. Download a backup here first, then restore it there.
          </p>
        ) : persisted ? (
          <p>Your progress is saved in this browser.</p>
        ) : (
          <p>Your progress is saved in this browser. Safari may clear it after about 7 days without a visit, so keep a backup.</p>
        )}
        <StorageUse bytes={savedSizeBytes(data)} />
      </div>

      <div className={styles.grid}>
        <section className={styles.panel} aria-labelledby="backup-heading">
          <h2 id="backup-heading" className={styles.panelTitle}>
            Download backup
          </h2>
          <p className={styles.meta}>
            <strong>{count(data.sessions.filter((s) => !isSmartReview(s)).length, 'quiz', 'quizzes')}</strong> ·{' '}
            <strong>{count(data.attempts.length, 'answer', 'answers')}</strong>
          </p>
          <p className={styles.meta}>
            {!reminder && `Last backup: ${data.lastBackupAt ? formatDate(data.lastBackupAt) : 'never'}. `}Includes AI chats, so keep the file private.
          </p>
          {reminder && <p className={styles.reminder}>{backupReminderText(reminder)}</p>}
          <button type="button" className={buttons.primary} onClick={handleDownload}>
            Download backup
          </button>
          {downloaded && (
            <p role="status" className={styles.success}>
              Backup downloaded. Check your Downloads folder.
            </p>
          )}
        </section>

        <section className={styles.panel} aria-labelledby="restore-heading">
          <h2 id="restore-heading" className={styles.panelTitle}>
            Restore from backup
          </h2>
          <p className={styles.body}>Adds what’s missing. Nothing here is replaced.</p>

          {restore.step === 'confirm' ? (
            <div role="group" aria-labelledby={`${fileInputId}-question`} aria-describedby={`${fileInputId}-details`} className={styles.confirm}>
              <p id={`${fileInputId}-question`} className={styles.strong}>Add progress from this backup?</p>
              <p id={`${fileInputId}-details`} className={styles.body}>
                {restore.fileName} was made {restore.summary.exportedAt ? formatDate(restore.summary.exportedAt) : 'on an unknown date'}{' '}
                and contains {count(restore.summary.quizzes, 'quiz', 'quizzes')},{' '}
                {count(restore.summary.answers, 'answer', 'answers')}, and{' '}
                {count(restore.summary.chaptersVisited, 'visited chapter', 'visited chapters')}
                {restore.summary.savedCorrections > 0 && `, plus ${count(restore.summary.savedCorrections, 'saved AI correction', 'saved AI corrections')}`}
                {restore.summary.ownCards > 0 && `, plus ${count(restore.summary.ownCards, 'flashcard of your own', 'flashcards of your own')}`}.
              </p>
              <p className={styles.meta}>
                This browser's current {count(data.attempts.length, 'answer', 'answers')}
                {data.savedCorrections.length > 0 && ` and ${count(data.savedCorrections.length, 'saved AI correction', 'saved AI corrections')}`} will be kept.
              </p>
              <div className={styles.row}>
                <button ref={cancelRestoreRef} type="button" className={buttons.secondary} onClick={() => setRestore({ step: 'idle' })}>
                  Cancel
                </button>
                <button type="button" className={buttons.primary} onClick={confirmRestore}>
                  Add progress
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.field}>
              <label htmlFor={fileInputId} className={styles.label}>
                Backup file
              </label>
              <input
                id={fileInputId}
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                aria-invalid={restore.step === 'error' ? true : undefined}
                onChange={handleFile}
                className={fileInput.file}
              />
            </div>
          )}

          {restore.step === 'error' && (
            <p role="alert" className={styles.error}>
              {restore.message}
            </p>
          )}
          {restore.step === 'done' && (
            <p ref={restoredRef} tabIndex={-1} role="status" className={styles.success}>
              Progress restored: {count(restore.summary.quizzes, 'quiz', 'quizzes')} and{' '}
              {count(restore.summary.answers, 'answer', 'answers')}.
            </p>
          )}
        </section>
      </div>

      {/* Asked for only when there is something to list. Once shown, it stays, so removing the last one isn't a jump. */}
      {hadReports && <Suspense fallback={null}><ReportedProblems /></Suspense>}

      {/* The id sits outside the lazy part, so the footer's "Sync settings" link always finds it. */}
      <div id="sync" tabIndex={-1} className={styles.section}>
        <Suspense fallback={<div className={styles.syncPlaceholder} />}><SyncSettings /></Suspense>
      </div>
      <Suspense fallback={null}><ForgetDevice progress={deviceProgress} /></Suspense>

      <section className={styles.about} aria-labelledby="about-heading">
        <h2 id="about-heading" className={styles.panelTitle}>
          About Kongbu
        </h2>
        <p className={styles.body}>
          An unofficial review app for the EPS-TOPIK, based on the Standard Korean Language Textbook. Not affiliated with
          HRD Korea. The practice questions are original, not real exam questions. AI practice sends the chosen chapter
          and your messages to Google Gemini.
        </p>
      </section>
    </>
  )
}

function count(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`
}

/** DESIGN.md "Storage use": how much of the browser's room progress takes, with a warning in time to act. */
function StorageUse({ bytes }: { bytes: number }) {
  const level = storageLevel(bytes)
  const used = (
    <>
      Saved progress uses <span className={styles.num}>{formatBytes(bytes)}</span> of the about{' '}
      <span className={styles.num}>{formatBytes(STORAGE_BUDGET_BYTES)}</span> this browser allows.
    </>
  )
  if (level === 'ok') return null
  return (
    <p className={styles.storageWarning} role={level === 'nearly-full' ? 'alert' : undefined}>
      <strong>{level === 'nearly-full' ? 'Storage is nearly full.' : 'Storage is filling up.'}</strong> {used} Download a
      backup now, so nothing is lost if new answers can&apos;t be saved.
    </p>
  )
}
