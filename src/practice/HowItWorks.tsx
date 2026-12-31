import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import buttons from '../components/buttons.module.css'
import styles from './HowItWorks.module.css'

export interface GuideStep {
  text: ReactNode
  /** Keys for this step, shown as key caps (hidden on touch screens). */
  keys?: string[]
}

interface HowItWorksProps {
  title: string
  steps: GuideStep[]
  /** In a study screen's top bar: the steps drop down over the page instead of pushing it down. */
  inBar?: boolean
}

/** DESIGN.md "How it works": the screen speaks for itself, so the guide stays closed until someone asks for it. */
export function HowItWorks({ title, steps, inBar = false }: HowItWorksProps) {
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLElement>(null)
  const openRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  const headingId = useId()

  // Each press replaces the button that was pressed, so keyboard focus moves along with it.
  useEffect(() => {
    if (open) boxRef.current?.focus()
    else if (wasOpen.current) openRef.current?.focus()
    wasOpen.current = open
  }, [open])

  if (!open) {
    return (
      <div className={inBar ? styles.barButton : styles.reopenRow}>
        <button
          ref={openRef}
          type="button"
          className={buttons.quiet}
          onClick={() => setOpen(true)}
        >
          How it works
        </button>
      </div>
    )
  }

  return (
    <section ref={boxRef} tabIndex={-1} className={inBar ? `${styles.box} ${styles.dropdown}` : styles.box} aria-labelledby={headingId} onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}>
      <h2 id={headingId} className={styles.title}>
        {title}
      </h2>
      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <li key={i}>
            <span>{step.text}</span>
            {step.keys && (
              <span className={styles.keys}>
                {step.keys.map((key) => (
                  <kbd key={key} className={styles.key}>
                    {key}
                  </kbd>
                ))}
              </span>
            )}
          </li>
        ))}
      </ol>
      <div>
        {/* Secondary: the screen's own action (Show meaning, Submit answer) stays the one primary button. */}
        <button type="button" className={buttons.secondary} onClick={() => setOpen(false)}>
          Close
        </button>
      </div>
    </section>
  )
}
