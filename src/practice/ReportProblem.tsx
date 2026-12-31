import { useEffect, useRef, useState, type ComponentType } from 'react'
import buttons from '../components/buttons.module.css'
import { useLearnerData } from '../data/learnerDataContext'
import type { ReportItem } from '../domain/problemReports'
import type { ReportFormProps } from './ReportForm'

/**
 * DESIGN.md "Report a problem": a quiet button under a marked answer. The form downloads on the first press, so the
 * main download stays small. Give it the item's id as its key, so moving on closes the form.
 */
export function ReportProblem({ item }: { item: ReportItem }) {
  const { data } = useLearnerData()
  const reported = data.problemReports.some((r) => r.id === item.id)
  const [Form, setForm] = useState<ComponentType<ReportFormProps> | null>(null)
  const [failed, setFailed] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  // The form replaces the button, so keyboard focus comes back to it when the form closes.
  useEffect(() => {
    if (!Form && wasOpen.current) buttonRef.current?.focus()
    wasOpen.current = Form !== null
  }, [Form])

  async function open() {
    setFailed(false)
    try {
      const { ReportForm } = await import('./ReportForm')
      setForm(() => ReportForm)
    } catch {
      setFailed(true)
    }
  }

  if (Form) return <Form item={item} onClose={() => setForm(null)} />
  return (
    <div style={{ marginLeft: 'calc(-1 * var(--spacing-sm))' }}>
      <button ref={buttonRef} type="button" className={buttons.quiet} onClick={() => void open()}>
        {reported ? '✓ Problem reported' : 'Report a problem'}
      </button>
      {failed && <span role="alert"> Couldn’t open. Check your connection and try again.</span>}
    </div>
  )
}
