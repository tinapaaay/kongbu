import { useId, useRef, useState, type FormEvent } from 'react'
import { MIN_PASSWORD_LENGTH } from './authMessages'
import { useCloud } from './cloudContext'
import buttons from '../components/buttons.module.css'
import styles from '../features/settings/SettingsPage.module.css'

/** What is saved in this browser, so the forget step can say exactly what will be removed. */
export interface DeviceProgress {
  /** Quizzes, answers, and chapter visits saved here. */
  records: number
  /** Of those, how many no account has received yet. Forgetting loses them for good. */
  localOnly?: number
  unsynced: number
}

export function SyncSettings({ progress = { records: 0, unsynced: 0 } }: { progress?: DeviceProgress }) {
  const cloud = useCloud()
  const id = useId()
  const [email, setEmail] = useState('')
  const emailField = useRef<HTMLInputElement>(null)
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [repeated, setRepeated] = useState('')
  const [settingPassword, setSettingPassword] = useState(false)
  const [code, setCode] = useState('')
  /** The address a code was sent to. Set means the form asks for the code next. */
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [confirmingForget, setConfirmingForget] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  async function run(action: () => Promise<void>, success: string) {
    if (busy) return
    setBusy(true); setError(''); setMessage('')
    try { await action(); setMessage(success) }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Please try again.') }
    finally { setBusy(false) }
  }
  function signIn(event: FormEvent) {
    event.preventDefault()
    void run(async () => {
      await cloud.signInWithPassword(email.trim(), password)
      setPassword('')
    }, 'Signed in. Syncing your progress.')
  }
  function sendEmail() {
    // The password isn't needed for this, so check only the address instead of the whole form.
    if (!emailField.current?.reportValidity()) return
    const address = email.trim()
    void run(async () => {
      await cloud.signIn(address)
      if (cloud.emailCodes) setSentTo(address)
      setCode('')
    }, cloud.emailCodes ? `We emailed a sign-in code to ${address}. Enter it below.`
      : `We emailed a sign-in link to ${address}. Open it in this browser, then set a password here for your other devices.`)
  }
  function closePassword() { setSettingPassword(false); setNewPassword(''); setRepeated('') }
  function savePassword(event: FormEvent) {
    event.preventDefault()
    if (newPassword !== repeated) { setMessage(''); setError('The two passwords don’t match. Type them again.'); return }
    void run(async () => {
      await cloud.setPassword(newPassword)
      closePassword()
    }, 'Password saved. Use it with your email to sign in on your other devices.')
  }
  function verify(event: FormEvent) {
    event.preventDefault()
    if (!sentTo) return
    void run(async () => {
      await cloud.verifyCode(sentTo, code.replace(/\s/g, ''))
      setSentTo(null)
    }, 'Signed in. Syncing your progress.')
  }
  return <section className={styles.panel} aria-labelledby={`${id}-heading`}>
    <h2 id={`${id}-heading`} className={styles.panelTitle}>Sync across devices</h2>
    {!cloud.configured ? <p className={styles.meta}>Cloud sync is not set up yet. Your progress is saved in this browser. Use a backup to move it to another device.</p>
      : cloud.email ? <>
        <p className={styles.meta}>Signed in as {cloud.email}</p>
        <p role="status" className={styles.meta}>{cloud.status.state === 'synced' ? 'Chapter quizzes, answers, and visits synced.'
          : cloud.status.message ?? `${cloud.status.pending} records waiting to sync.`}</p>
        <div className={styles.row}>
          <button className={buttons.primary} disabled={busy || cloud.status.state === 'syncing'} onClick={() => void run(cloud.sync, '')}>Sync now</button>
          <button className={buttons.secondary} disabled={busy} onClick={() => void run(cloud.signOut, 'Signed out. Progress stays on this device.')}>Sign out</button>
        </div>
        {settingPassword ? <form onSubmit={savePassword} className={styles.field}>
          {/* Tells password managers which account the new password belongs to. */}
          <input type="email" autoComplete="username" value={cloud.email} readOnly hidden />
          <label htmlFor={`${id}-new`} className={styles.label}>New password</label>
          <input id={`${id}-new`} className={styles.email} type="password" autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} required
            aria-describedby={`${id}-new-hint`} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
          <p id={`${id}-new-hint`} className={styles.meta}>At least {MIN_PASSWORD_LENGTH} characters. Don’t reuse one from another site.</p>
          <label htmlFor={`${id}-repeat`} className={styles.label}>New password again</label>
          <input id={`${id}-repeat`} className={styles.email} type="password" autoComplete="new-password" required
            value={repeated} onChange={(event) => setRepeated(event.target.value)} />
          <div className={styles.row}>
            <button type="submit" className={buttons.primary} disabled={busy}>{busy ? 'Saving…' : 'Save password'}</button>
            <button type="button" className={buttons.secondary} disabled={busy} onClick={() => { closePassword(); setError('') }}>Cancel</button>
          </div>
        </form> : <>
          <p className={styles.meta}>To sign in on another device, such as your iPhone, set a password here first. Then use it there with the same email.</p>
          <button type="button" className={buttons.secondary} disabled={busy} onClick={() => { setMessage(''); setError(''); setSettingPassword(true) }}>Set or change password</button>
        </>}
        <p className={styles.meta}>This browser keeps your progress after sign-out. To clear it, sign out, then choose “Forget this device’s progress”.</p>
      </> : sentTo ? <form onSubmit={verify} className={styles.field}>
        <p className={styles.meta}>Enter the code from the email sent to {sentTo}. Type it here, in the app you want to sync.</p>
        <label htmlFor={`${id}-code`} className={styles.label}>Sign-in code</label>
        <input id={`${id}-code`} className={styles.email} type="text" inputMode="numeric" autoComplete="one-time-code"
          pattern="[0-9 ]{6,12}" required value={code} onChange={(event) => setCode(event.target.value)} />
        <div className={styles.row}>
          <button type="submit" className={buttons.primary} disabled={busy}>{busy ? 'Checking…' : 'Sign in'}</button>
          <button type="button" className={buttons.secondary} disabled={busy} onClick={() => { setSentTo(null); setMessage(''); setError('') }}>Use a different email</button>
        </div>
      </form> : <form onSubmit={signIn} className={styles.field}>
        <p className={styles.meta}>Sign in to sync completed chapter quizzes, answers, and chapter visits. Unfinished quizzes, mock results, flashcard and drill reviews, AI chats, and saved corrections stay on this device. Use a backup to move those.</p>
        <label htmlFor={`${id}-email`} className={styles.label}>Email address</label>
        <input id={`${id}-email`} ref={emailField} className={styles.email} type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor={`${id}-password`} className={styles.label}>Password</label>
        <input id={`${id}-password`} className={styles.email} type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
        <button type="submit" className={buttons.primary} disabled={busy}>{busy ? 'Please wait…' : 'Sign in'}</button>
        <p className={styles.meta}>
          First time, or forgot your password? Get a sign-in {cloud.emailCodes ? 'code' : 'link'} by email instead.
          {!cloud.emailCodes && ' On an iPhone the link opens in Safari, not the Home Screen app, so use a computer for this step.'}
        </p>
        <button type="button" className={buttons.secondary} disabled={busy} onClick={sendEmail}>Email me a sign-in {cloud.emailCodes ? 'code' : 'link'}</button>
      </form>}
    {cloud.configured && !cloud.email && progress.records > 0 && (confirmingForget ? (
      <div className={styles.confirm}>
        <p className={styles.strong}>Forget all progress on this device?</p>
        <p className={styles.meta}>
          This removes {progress.records} saved {progress.records === 1 ? 'record' : 'records'} (quizzes, answers, visits, and other study data) from this browser.
          Progress already synced stays in your account and comes back when you sign in again.
        </p>
        {progress.unsynced > 0 && <p className={styles.reminder}>
          {progress.unsynced} {progress.unsynced === 1 ? 'record hasn’t' : 'records haven’t'} synced yet and will be lost.
          Sign in and sync first, or download a backup.
        </p>}
        {(progress.localOnly ?? 0) > 0 && <p className={styles.reminder}>
          {progress.localOnly} study records are stored only on this device. Download a backup before forgetting them.
        </p>}
        <div className={styles.row}>
          <button type="button" className={buttons.secondary} onClick={() => setConfirmingForget(false)}>Cancel</button>
          <button type="button" className={buttons.primary} disabled={busy} onClick={() => void run(async () => {
            await cloud.forgetDevice()
            setConfirmingForget(false)
          }, 'This device’s progress was forgotten. The next learner starts fresh.')}>Forget progress</button>
        </div>
      </div>
    ) : <>
      <p className={styles.meta}>Using a shared computer? Remove this browser’s progress so the next person starts fresh.</p>
      <button type="button" className={buttons.secondary} onClick={() => { setMessage(''); setConfirmingForget(true) }}>Forget this device’s progress</button>
    </>)}
    {cloud.linkProblem && !cloud.email && !error && !message && <p role="alert" className={styles.error}>{cloud.linkProblem}</p>}
    {error && <p role="alert" className={styles.error}>{error}</p>}
    {message && <p role="status" className={styles.success}>{message}</p>}
  </section>
}
