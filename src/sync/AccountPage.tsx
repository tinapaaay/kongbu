import { Link } from 'react-router'
import { PageHeader } from '../components/PageHeader'
import { SyncSettings } from './SyncSettings'
import links from '../components/links.module.css'
import styles from '../features/settings/SettingsPage.module.css'

/** Signing in, creating and deleting an account. The same box as Settings, on a page of its own so it is easy to find. */
export function AccountPage() {
  return <>
    <PageHeader title="계정" lang="ko" gloss="Account" />
    <p className={styles.explainer}>You don’t need an account to study. Signing in keeps the same progress on all your devices.</p>
    <SyncSettings />
    <p className={styles.section}><Link to="/settings" className={links.go}>Backups and other settings</Link></p>
  </>
}
