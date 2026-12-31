import { useEffect, useId, useRef, useState } from 'react'
import buttons from '../components/buttons.module.css'
import styles from '../features/settings/SettingsPage.module.css'

/** Asks first, with Cancel focused, because this can't be undone. */
export function DeleteAccount({ busy, onDelete }: { busy: boolean; onDelete: () => Promise<void> }) {
  const id = useId()
  const [confirming, setConfirming] = useState(false)
  const openRef = useRef<HTMLButtonElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  useEffect(() => {
    if (confirming) cancelRef.current?.focus()
    else if (wasOpen.current) openRef.current?.focus()
    wasOpen.current = confirming
  }, [confirming])
  if (!confirming) return <button ref={openRef} type="button" className={buttons.secondary} disabled={busy} onClick={() => setConfirming(true)}>Delete account</button>
  return <div role="group" aria-labelledby={`${id}-question`} aria-describedby={`${id}-details`} className={styles.confirm}>
    <p id={`${id}-question`} className={styles.strong}>Delete your account?</p>
    <p id={`${id}-details`} className={styles.body}>
      This permanently deletes your sign-in and everything synced to it. It can’t be undone. Progress saved on this device stays here, and so does progress on your other devices.
    </p>
    <div className={styles.row}>
      <button ref={cancelRef} type="button" className={buttons.secondary} disabled={busy} onClick={() => setConfirming(false)}>Cancel</button>
      <button type="button" className={buttons.danger} disabled={busy} onClick={() => void onDelete()}>{busy ? 'Deleting…' : 'Delete account for good'}</button>
    </div>
  </div>
}
