import { Link } from 'react-router'
import { PageHeader } from '../components/PageHeader'
import { SyncSettings } from './SyncSettings'
import styles from '../features/settings/SettingsPage.module.css'

/** Signing in, creating and deleting an account. The same box as Settings, on a page of its own so it is easy to find. */
export function AccountPage() {
  return <>
    <PageHeader title="Account" />
    <p className={styles.explainer}>You don’t need an account to study. Signing in keeps the same progress on all your devices.</p>
    <SyncSettings />
    <p className={`${styles.meta} ${styles.section}`}><Link to="/settings">Backups and other settings</Link></p>
  </>
}
