import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router'
import { MIN_PASSWORD_LENGTH } from './authMessages'
import { CreateAccount } from './CreateAccount'
import { DeleteAccount } from './DeleteAccount'
import { useCloud } from './cloudContext'
import buttons from '../components/buttons.module.css'
import styles from '../features/settings/SettingsPage.module.css'

export function SyncSettings() {
  const cloud = useCloud()
  const sectionRef = useRef<HTMLElement>(null)
  // The page an emailed link opens. Sync is below the backup, so bring the result of the link into view.
  const landedFromLink = useLocation().key === 'default' && cloud.openedFromLink
  useEffect(() => {
    if (landedFromLink) sectionRef.current?.scrollIntoView({ block: 'start' })
  }, [landedFromLink])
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
  const [creating, setCreating] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  async function run(action: () => Promise<void>, success?: string) {
    if (busy) return
    setBusy(true); setError(''); setMessage('')
    try { await action(); if (success !== undefined) setMessage(success) }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Please try again.') }
    finally { setBusy(false) }
  }
  // Pressing a button here can replace or disable it, which drops keyboard focus to the top of the page.
  // When that happened, continue from the message that says what the press did.
  const messageRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (!busy && (message || error) && document.activeElement === document.body) messageRef.current?.focus()
  }, [busy, message, error, cloud.email])
  const newPasswordRef = useRef<HTMLInputElement>(null)
  const openPasswordRef = useRef<HTMLButtonElement>(null)
  const passwordWasOpen = useRef(false)
  useEffect(() => {
    if (settingPassword) newPasswordRef.current?.focus()
    else if (passwordWasOpen.current) openPasswordRef.current?.focus()
    passwordWasOpen.current = settingPassword
  }, [settingPassword])
  const openCreateRef = useRef<HTMLButtonElement>(null)
  const createWasOpen = useRef(false)
  useEffect(() => {
    // Back to the button that opened the form, unless a message about the new account is what to read next.
    if (!creating && createWasOpen.current && !message) openCreateRef.current?.focus()
    createWasOpen.current = creating
  }, [creating, message])
  const codeRef = useRef<HTMLInputElement>(null)
  const codeWasOpen = useRef(false)
  useEffect(() => {
    if (sentTo) codeRef.current?.focus()
    else if (codeWasOpen.current) emailField.current?.focus()
    codeWasOpen.current = sentTo !== null
  }, [sentTo])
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
  function createAccount(address: string, chosen: string) {
    void run(async () => {
      if (await cloud.createAccount(address, chosen) === 'signed-in') setMessage('Account created. Syncing your progress.')
      else {
        // Worded for both cases on purpose: it must not reveal whether the address already has an account.
        setMessage(`Check ${address}. If it’s new to Kongbu, we emailed a ${cloud.emailCodes ? 'code' : 'link'} to confirm it. If you already have an account, sign in instead.`)
        if (cloud.emailCodes) setSentTo(address)
      }
      setEmail(address)
      setCreating(false)
    })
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
  return <section ref={sectionRef} className={styles.panel} aria-labelledby={`${id}-heading`}>
    <h2 id={`${id}-heading`} className={styles.panelTitle}>Sync across devices</h2>
    {!cloud.configured ? <p className={styles.meta}>Cloud sync is not set up yet.</p>
      : cloud.email ? <>
        <p className={styles.meta}>Signed in as {cloud.email}</p>
        <p role="status" className={styles.meta}>{cloud.status.state === 'synced' ? 'Chapter quizzes, answers, visits, and your own flashcards synced.'
          : cloud.status.message ?? `${cloud.status.pending} records waiting to sync.`}</p>
        <div className={styles.row}>
          <button className={buttons.primary} disabled={busy || cloud.status.state === 'syncing'} onClick={() => void run(cloud.sync, '')}>Sync now</button>
          <button className={buttons.secondary} disabled={busy} onClick={() => void run(cloud.signOut, 'Signed out. Progress stays on this device.')}>Sign out</button>
        </div>
        {settingPassword ? <form onSubmit={savePassword} className={styles.form}>
          {/* Tells password managers which account the new password belongs to. */}
          <input type="email" autoComplete="username" value={cloud.email} readOnly hidden />
          <div className={styles.field}>
            <label htmlFor={`${id}-new`} className={styles.label}>New password</label>
            <input id={`${id}-new`} ref={newPasswordRef} className={styles.email} type="password" autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} required
              aria-describedby={`${id}-new-hint`} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} />
            <p id={`${id}-new-hint`} className={styles.meta}>At least {MIN_PASSWORD_LENGTH} characters. Don’t reuse one from another site.</p>
          </div>
          <div className={styles.field}>
            <label htmlFor={`${id}-repeat`} className={styles.label}>New password again</label>
            <input id={`${id}-repeat`} className={styles.email} type="password" autoComplete="new-password" required
              value={repeated} onChange={(event) => setRepeated(event.target.value)} />
          </div>
          <div className={styles.row}>
            <button type="submit" className={buttons.primary} disabled={busy}>{busy ? 'Saving…' : 'Save password'}</button>
            <button type="button" className={buttons.secondary} disabled={busy} onClick={() => { closePassword(); setError('') }}>Cancel</button>
          </div>
        </form> : <>
          <p className={styles.meta}>To sign in on another device, such as your iPhone, set a password here first. Then use it there with the same email.</p>
          <button ref={openPasswordRef} type="button" className={buttons.secondary} disabled={busy} onClick={() => { setMessage(''); setError(''); setSettingPassword(true) }}>Set or change password</button>
        </>}
        <p className={styles.meta}>This browser keeps your progress after sign-out. To clear it, sign out, then choose “Forget this device’s progress” in Settings.</p>
        <DeleteAccount busy={busy} onDelete={() => run(cloud.deleteAccount, 'Account deleted, with everything synced to it. Your progress is still on this device.')} />
      </> : sentTo ? <form onSubmit={verify} className={styles.form}>
        <p className={styles.meta}>Enter the code from the email sent to {sentTo}. Type it here, in the app you want to sync.</p>
        <div className={styles.field}>
          <label htmlFor={`${id}-code`} className={styles.label}>Sign-in code</label>
          <input id={`${id}-code`} ref={codeRef} className={styles.email} type="text" inputMode="numeric" autoComplete="one-time-code"
            pattern="[0-9 ]{6,12}" required value={code} onChange={(event) => setCode(event.target.value)} />
        </div>
        <div className={styles.row}>
          <button type="submit" className={buttons.primary} disabled={busy}>{busy ? 'Checking…' : 'Sign in'}</button>
          <button type="button" className={buttons.secondary} disabled={busy} onClick={() => { setSentTo(null); setMessage(''); setError('') }}>Use a different email</button>
        </div>
      </form> : creating ? <CreateAccount busy={busy} initialEmail={email} onCreate={createAccount} onCancel={() => { setMessage(''); setError(''); setCreating(false) }} />
      : <form onSubmit={signIn} className={styles.form}>
        <dl className={styles.scope}>
          <div>
            <dt className={styles.label}>Syncs</dt>
            <dd>Completed chapter quizzes, answers, chapter visits, and the flashcards you imported</dd>
          </div>
          <div>
            <dt className={styles.label}>Stays on this device</dt>
            <dd>Unfinished quizzes, mock results, flashcard and drill reviews, AI chats, and saved corrections. Use a backup to move these.</dd>
          </div>
        </dl>
        {cloud.google && <button type="button" className={buttons.secondary} disabled={busy} onClick={() => void run(cloud.signInWithGoogle)}>Continue with Google</button>}
        {cloud.signUp ? <>
          <p className={styles.body}><strong>First time here?</strong> Create an account with your email{cloud.google ? ', or continue with Google' : ''}.</p>
          <button ref={openCreateRef} type="button" className={buttons.secondary} disabled={busy} onClick={() => { setMessage(''); setError(''); setCreating(true) }}>Create an account</button>
        </> : <p className={styles.body}><strong>First time here?</strong> Enter your email, then choose “Email me a sign-in {cloud.emailCodes ? 'code' : 'link'}”. You can set a password after you sign in.</p>}
        <div className={styles.field}>
          <label htmlFor={`${id}-email`} className={styles.label}>Email address</label>
          <input id={`${id}-email`} ref={emailField} className={styles.email} type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <div className={styles.field}>
          <label htmlFor={`${id}-password`} className={styles.label}>Password</label>
          <input id={`${id}-password`} className={styles.email} type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
        </div>
        <button type="submit" className={buttons.primary} disabled={busy}>{busy ? 'Please wait…' : 'Sign in'}</button>
        <p className={styles.meta}>
          No password yet, or forgot it? Get a sign-in {cloud.emailCodes ? 'code' : 'link'} by email instead.
          {!cloud.emailCodes && ' On an iPhone the link opens in Safari, not the Home Screen app, so use a computer for this step.'}
        </p>
        <button type="button" className={buttons.secondary} disabled={busy} onClick={sendEmail}>Email me a sign-in {cloud.emailCodes ? 'code' : 'link'}</button>
      </form>}
    {cloud.linkProblem && !cloud.email && !error && !message && <p role="alert" className={styles.error}>{cloud.linkProblem}</p>}
    {error && <p ref={messageRef} tabIndex={-1} role="alert" className={styles.error}>{error}</p>}
    {message && <p ref={messageRef} tabIndex={-1} role="status" className={styles.success}>{message}</p>}
  </section>
}
