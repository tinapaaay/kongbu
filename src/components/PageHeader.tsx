import type { ReactNode } from 'react'
import { useDocumentTitle } from './useDocumentTitle'
import styles from './PageHeader.module.css'

interface PageHeaderProps {
  /** Main heading: Korean on every page, English only for messages such as "Page not found". */
  title: string
  /** Set to "ko" when the title is Korean. */
  lang?: 'ko' | 'en'
  /** Small label above the title, such as "Book 1 · p.150". */
  eyebrow?: string
  /** English gloss under a Korean title. It is part of the heading, so screen readers and the browser tab say both. */
  gloss?: string
  children?: ReactNode
}

/** Consistent heading block at the top of each screen. */
export function PageHeader({ title, lang, eyebrow, gloss, children }: PageHeaderProps) {
  useDocumentTitle(gloss ? `${title} ${gloss}` : title)
  return (
    <header className={styles.header}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 className={styles.title}>
        <span lang={lang}>{title}</span>
        {gloss && (
          <>
            {' '}
            <span className={styles.gloss}>{gloss}</span>
          </>
        )}
      </h1>
      {children}
    </header>
  )
}
