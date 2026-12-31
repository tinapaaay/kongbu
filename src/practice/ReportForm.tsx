import { useId, useState, type FormEvent } from 'react'
import buttons from '../components/buttons.module.css'
import { useLearnerData } from '../data/learnerDataContext'
import { REPORT_REASONS, wordingOf, type ReportItem, type ReportReason } from '../domain/problemReports'
import styles from './ReportForm.module.css'

export interface ReportFormProps {
  item: ReportItem
  onClose(): void
}

/** A reason and an optional note. A list instead of radio buttons, because number keys choose answers on these screens. */
export function ReportForm({ item, onClose }: ReportFormProps) {
  const { data, saveProblemReport } = useLearnerData()
  const saved = data.problemReports.find((r) => r.id === item.id)
  const [reason, setReason] = useState<ReportReason>(saved?.reason ?? 'wrong-answer')
  const [note, setNote] = useState(saved?.note ?? '')
  const id = useId()

  async function save(event: FormEvent) {
    event.preventDefault()
    await saveProblemReport({
      id: item.id,
      chapterId: item.chapterId as `ch${number}`,
      reason,
      note: note.trim(),
      wording: wordingOf(item),
      reportedAt: new Date().toISOString(),
    })
    onClose()
  }

  return (
    <form className={styles.form} onSubmit={(event) => void save(event)} aria-label="Report a problem">
      <label htmlFor={`${id}-reason`}>What’s wrong?</label>
      <select id={`${id}-reason`} autoFocus value={reason} onChange={(e) => setReason(e.target.value as ReportReason)}>
        {Object.entries(REPORT_REASONS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <label htmlFor={`${id}-note`}>Note (optional)</label>
      <textarea id={`${id}-note`} rows={2} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
      <div className={styles.row}>
        <button type="submit" className={buttons.secondary}>
          Save report
        </button>
        <button type="button" className={buttons.quiet} onClick={onClose}>
          Cancel
        </button>
      </div>
      <p className={styles.meta}>Saved on this device. Find it in Settings.</p>
    </form>
  )
}
