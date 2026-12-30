import { Link } from 'react-router'
import { useCloud } from './cloudContext'
import styles from '../features/settings/SettingsPage.module.css'

export function SyncIndicator() {
  const { configured, email, status } = useCloud()
  if (!configured) return null
  const label = !email ? 'Saved on this device' : status.state === 'synced' ? 'Progress synced'
    : status.state === 'syncing' ? `Syncing · ${status.pending} records waiting`
      : status.state === 'offline' ? `Offline · ${status.pending} records waiting`
        : 'Sync needs attention'
  return <p role="status" className={styles.meta}>{label}. <Link to="/settings#sync">Sync settings</Link></p>
}
