import { useEffect, useId, useRef, useState } from 'react'
import { useCloud } from './cloudContext'
import buttons from '../components/buttons.module.css'
import styles from '../features/settings/SettingsPage.module.css'

/** What is saved in this browser, so the forget step can say exactly what will be removed. */
export interface DeviceProgress {
  /** Everything saved here: quizzes, answers, chapter visits, own flashcards and other study data. */
  records: number
  /** Of those, how many no account has received yet. Forgetting loses them for good. */
  localOnly?: number
  unsynced: number
}

/** Clears a shared computer for the next learner. Offered only when signed out and something is saved. */
export function ForgetDevice({ progress }: { progress: DeviceProgress }) {
  const cloud = useCloud()
  const id = useId()
  const [step, setStep] = useState<'closed' | 'confirming' | 'cancelled' | 'done'>('closed')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const openRef = useRef<HTMLButtonElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const doneRef = useRef<HTMLParagraphElement>(null)

  // Each step replaces the button that was just pressed, so move keyboard focus along with it.
  useEffect(() => {
    if (step === 'confirming') cancelRef.current?.focus()
    if (step === 'cancelled') openRef.current?.focus()
    if (step === 'done') doneRef.current?.focus()
  }, [step])

  async function forget() {
    setBusy(true); setError('')
    try { await cloud.forgetDevice(); setStep('done') }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Please try again.') }
    finally { setBusy(false) }
  }

  if (!cloud.configured || cloud.email || (progress.records === 0 && step !== 'done')) return null
  return <section className={`${styles.panel} ${styles.section}`} aria-labelledby={`${id}-heading`}>
    <h2 id={`${id}-heading`} className={styles.panelTitle}>Using a shared computer?</h2>
    {step === 'confirming' ? (
      <div role="group" aria-labelledby={`${id}-question`} aria-describedby={`${id}-details`} className={styles.confirm}>
        <p id={`${id}-question`} className={styles.strong}>Forget all progress on this device?</p>
        <div id={`${id}-details`} className={styles.details}>
          <p className={styles.body}>
            This removes {progress.records} saved {progress.records === 1 ? 'record' : 'records'} (quizzes, answers, visits, flashcards, and other study data) from this browser.
            Progress already synced stays in your account and comes back when you sign in again.
          </p>
          {progress.unsynced > 0 && <p className={styles.reminder}>
            {progress.unsynced} {progress.unsynced === 1 ? 'record hasn’t' : 'records haven’t'} synced yet and will be lost.
            Sign in and sync first, or download a backup.
          </p>}
          {(progress.localOnly ?? 0) > 0 && <p className={styles.reminder}>
            {progress.localOnly} study records are stored only on this device. Download a backup before forgetting them.
          </p>}
        </div>
        <div className={styles.row}>
          <button ref={cancelRef} type="button" className={buttons.secondary} disabled={busy} onClick={() => { setError(''); setStep('cancelled') }}>Cancel</button>
          <button type="button" className={buttons.danger} disabled={busy} onClick={() => void forget()}>Forget progress</button>
        </div>
      </div>
    ) : progress.records > 0 && <>
      <p className={styles.body}>Remove this browser’s progress so the next person starts fresh.</p>
      <button ref={openRef} type="button" className={buttons.secondary} onClick={() => setStep('confirming')}>Forget this device’s progress</button>
    </>}
    {error && <p role="alert" className={styles.error}>{error}</p>}
    {step === 'done' && <p ref={doneRef} tabIndex={-1} role="status" className={styles.success}>This device’s progress was forgotten. The next learner starts fresh.</p>}
  </section>
}
