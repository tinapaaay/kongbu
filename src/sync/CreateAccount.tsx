import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { MIN_PASSWORD_LENGTH } from './authMessages'
import buttons from '../components/buttons.module.css'
import styles from '../features/settings/SettingsPage.module.css'

/** Email and a new password. Shown only when the build allows sign-up. */
export function CreateAccount({ busy, initialEmail, onCreate, onCancel }: {
  busy: boolean; initialEmail: string; onCreate: (email: string, password: string) => void; onCancel: () => void
}) {
  const id = useId()
  const [email, setEmail] = useState(initialEmail)
  const [password, setPassword] = useState('')
  const emailRef = useRef<HTMLInputElement>(null)
  useEffect(() => { emailRef.current?.focus() }, [])
  function submit(event: FormEvent) {
    event.preventDefault()
    onCreate(email.trim(), password)
  }
  return <form onSubmit={submit} className={styles.form} aria-labelledby={`${id}-title`}>
    <h3 id={`${id}-title`} className={styles.strong}>Create an account</h3>
    <div className={styles.field}>
      <label htmlFor={`${id}-email`} className={styles.label}>Email address</label>
      <input id={`${id}-email`} ref={emailRef} className={styles.email} type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
    </div>
    <div className={styles.field}>
      <label htmlFor={`${id}-password`} className={styles.label}>New password</label>
      <input id={`${id}-password`} className={styles.email} type="password" autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} required
        aria-describedby={`${id}-hint`} value={password} onChange={(event) => setPassword(event.target.value)} />
      <p id={`${id}-hint`} className={styles.meta}>At least {MIN_PASSWORD_LENGTH} characters. Don’t reuse one from another site.</p>
    </div>
    <p className={styles.meta}>Your account stores your email address and the progress that syncs. You can delete it here at any time.</p>
    <div className={styles.row}>
      <button type="submit" className={buttons.primary} disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
      <button type="button" className={buttons.secondary} disabled={busy} onClick={onCancel}>I already have an account</button>
    </div>
  </form>
}
