import { SyncIndicator } from '../sync/SyncIndicator'
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation, useNavigationType } from 'react-router'
import { ContentBoundary } from '../components/ContentBoundary'
import { useCloud } from '../sync/cloudContext'
import { isInSection, navItems } from './navItems'
import { StorageNotice } from './StorageNotice'
import styles from './AppLayout.module.css'

/**
 * The frame around most screens: skip link, top navigation (desktop),
 * page content, and bottom tab bar (phone). CSS decides which nav is visible.
 */
export function AppLayout() {
  const cloud = useCloud()
  const mainRef = useRef<HTMLElement>(null)
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  /** null until the first page has been shown. */
  const previousPath = useRef<string | null>(null)
  const previousKey = useRef<string | null>(null)

  // After moving to a different page, start at the top and move keyboard and
  // screen reader focus to the new content, like a full page load would.
  // A link with #section (like /learn/11#study-grammar-eul-geyo) goes to that section instead,
  // including when the page is first opened from such a link.
  // On the same page, only a pressed link to a #section scrolls; Back keeps the browser's own position.
  // Comparing visits (not counting renders) also works when React runs effects twice in development.
  useEffect(() => {
    if (previousKey.current === key && previousPath.current === pathname) return
    previousKey.current = key
    const samePage = previousPath.current === pathname
    if (samePage && (!hash || navigationType === 'POP')) return
    const firstPage = previousPath.current === null
    previousPath.current = pathname
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      target.scrollIntoView({ block: 'start' })
      target.focus({ preventScroll: true })
      return
    }
    if (firstPage || samePage) return
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash, key, navigationType])

  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>

      <header className={styles.topBar}>
        <Link to="/" className={styles.brand} aria-label="Kongbu EPS-TOPIK Review home">
          {/* A real space between the two parts, so screen readers don't hear one long word. */}
          <span className={styles.brandAccent}>KONGBU</span>{' '}
          <span className={styles.brandTagline}>EPS-TOPIK Review</span>
        </Link>
        <nav aria-label="Main" className={styles.topNav}>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isInSection(item, pathname) ? 'page' : undefined}
              className={isInSection(item, pathname) ? `${styles.topLink} ${styles.active}` : styles.topLink}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {cloud.configured && <Link to="/account" className={`${styles.topLink} ${styles.account}`}>{cloud.email ? 'Account' : 'Sign in'}</Link>}
      </header>

      <main id="main" ref={mainRef} tabIndex={-1} className={styles.main}>
        <StorageNotice />
        <ContentBoundary resetKey={pathname}>
          <Outlet />
        </ContentBoundary>
      </main>

      {/* Always visible, so nobody mistakes Kongbu for an official HRD Korea or textbook product. */}
      <footer className={styles.footer}>
        <SyncIndicator />
        <p>
          Unofficial study app, not affiliated with HRD Korea. Progress is saved in this browser, with optional account sync. AI practice sends the chosen chapter and conversation to Google Gemini. <Link to="/settings#about-heading">About Kongbu</Link>
        </p>
      </footer>

      <nav aria-label="Main" className={styles.tabBar}>
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            aria-current={isInSection(item, pathname) ? 'page' : undefined}
            className={isInSection(item, pathname) ? `${styles.tab} ${styles.tabActive}` : styles.tab}
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
