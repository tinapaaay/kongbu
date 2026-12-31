import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import buttons from '../components/buttons.module.css'
import styles from './HowItWorks.module.css'

/** Screens that explain themselves once. */
export type GuideId = 'quiz' | 'tutor' | 'flashcards' | 'drills' | 'ai-tutor' | 'listening' | 'smart-review'

export interface GuideStep {
  text: ReactNode
  /** Keys for this step, shown as key caps (hidden on touch screens). */
  keys?: string[]
}

/*
  Which guides this device has already shown. A per-device convenience, so it lives outside learner data and
  backups. If storage is blocked, the guide simply shows again next time, which is harmless.
*/
const SEEN_KEY = 'kongbu:seen-guides'

function readSeen(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]')
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []
  } catch {
    return []
  }
}

function markSeen(id: GuideId) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...new Set([...readSeen(), id])]))
  } catch {
    // Storage blocked: nothing to remember, nothing breaks.
  }
}

interface HowItWorksProps {
  id: GuideId
  title: string
  steps: GuideStep[]
  /** Turns true once the learner has moved on, so a first-time guide closes by itself. One they reopened stays. */
  done?: boolean
}

/**
 * DESIGN.md "How it works": shown the first time a screen opens, then only when asked.
 * Replaces the "Keys:" line that used to sit under every question.
 */
export function HowItWorks({ id, title, steps, done = false }: HowItWorksProps) {
  const [firstTime] = useState(() => !readSeen().includes(id))
  const [open, setOpen] = useState(firstTime)
  const boxRef = useRef<HTMLElement>(null)
  const headingId = useId()

  // Reopened by the learner: move focus to the guide so a screen reader reads it.
  const [reopened, setReopened] = useState(false)
  useEffect(() => {
    if (open && reopened) boxRef.current?.focus()
  }, [open, reopened])

  // Closed while rendering, so the next question never appears lower down and then jumps up.
  if (done && open && !reopened) setOpen(false)
  useEffect(() => {
    if (done) markSeen(id)
  }, [done, id])

  function close() {
    markSeen(id)
    setOpen(false)
  }

  if (!open) {
    return (
      <div className={styles.reopenRow}>
        <button
          type="button"
          className={styles.reopen}
          onClick={() => {
            setReopened(true)
            setOpen(true)
          }}
        >
          How it works
        </button>
      </div>
    )
  }

  return (
    <section ref={boxRef} tabIndex={-1} className={styles.box} aria-labelledby={headingId}>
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
        <button type="button" className={buttons.secondary} onClick={close}>
          Close
        </button>
      </div>
    </section>
  )
}
