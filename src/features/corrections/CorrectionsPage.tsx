import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { Notice } from '../../components/Notice'
import { PageHeader } from '../../components/PageHeader'
import { getChapter } from '../../content'
import { useLearnerData } from '../../data/learnerDataContext'
import type { SavedCorrection } from '../../domain/savedCorrections'
import { CorrectionCard } from './CorrectionCard'
import links from '../../components/links.module.css'
import styles from './CorrectionsPage.module.css'

/**
 * AI corrections the learner chose to keep (issue #22). Works entirely from saved text: no AI request, no score.
 * Nothing done here is an exam answer, so mistakes and chapter mastery never change.
 */
export function CorrectionsPage() {
  const { data, removeSavedCorrection } = useLearnerData()
  const [chapterId, setChapterId] = useState('')
  const [removing, setRemoving] = useState<SavedCorrection | null>(null)
  /** How many were removed in this visit. Each removal moves focus to the count, because the card it was on is gone. */
  const [removals, setRemovals] = useState(0)
  const countRef = useRef<HTMLParagraphElement>(null)
  const selectId = useId()

  useEffect(() => {
    if (removals > 0) countRef.current?.focus()
  }, [removals])

  const chapters = [...new Set(data.savedCorrections.map((c) => c.chapterId))]
    .map((id) => ({ id, chapter: getChapter(id) }))
    .sort((a, b) => (a.chapter?.number ?? 0) - (b.chapter?.number ?? 0))
  // Removing a chapter's last correction clears its filter.
  const filter = chapters.some((c) => c.id === chapterId) ? chapterId : ''
  // Newest first.
  const items = data.savedCorrections.filter((c) => !filter || c.chapterId === filter).reverse()

  async function confirmRemove() {
    if (!removing) return
    await removeSavedCorrection(removing.id)
    setRemoving(null)
    setRemovals((n) => n + 1)
  }

  return (
    <>
      <PageHeader title="저장한 교정" lang="ko" gloss="Saved corrections" eyebrow="Practice" />
      <p className={styles.intro}>
        Corrections you saved from AI practice. They are AI suggestions and can be wrong. Try each one again, then compare.
        Kongbu doesn’t mark your answer, and nothing here changes your mistakes or chapter mastery.
      </p>
      <p className={styles.meta}>
        Saved in this browser only and included in your backups. Practicing here sends nothing to the AI tutor, and what you
        type to practice isn’t saved.
      </p>

      {(items.length > 0 || removals > 0) && (
        <p ref={countRef} tabIndex={-1} role="status" className={styles.count}>
          {removals > 0 && 'Correction removed. '}
          {items.length === 0 ? 'None left.' : `${items.length} saved ${items.length === 1 ? 'correction' : 'corrections'}`}
        </p>
      )}

      {data.savedCorrections.length === 0 && (
        <Notice>
          <p>No saved corrections.</p>
          <p>
            When the AI tutor suggests a better sentence, choose <strong>Save for practice</strong> under it. Nothing is saved
            automatically.
          </p>
          <p>
            <Link to="/learn" className={links.go}>Choose a chapter</Link>
          </p>
        </Notice>
      )}

      {chapters.length > 1 && (
        <div className={styles.filter}>
          <label htmlFor={selectId}>Chapter</label>
          <select id={selectId} value={filter} onChange={(e) => setChapterId(e.target.value)}>
            <option value="">All chapters</option>
            {chapters.map(({ id, chapter }) => (
              <option key={id} value={id}>
                {chapter ? `${chapter.number} ${chapter.titleKo}` : id}
              </option>
            ))}
          </select>
        </div>
      )}

      {items.length > 0 && (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id}>
              <CorrectionCard item={item} onRemove={() => setRemoving(item)} />
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={removing !== null}
        title="Remove this correction?"
        cancelLabel="Keep it"
        confirmLabel="Remove"
        destructive
        onCancel={() => setRemoving(null)}
        onConfirm={() => void confirmRemove()}
      >
        <p lang="ko">{removing?.original}</p>
        <p>
          It is deleted from this list{removing?.edit ? ', with your edits' : ''}. The AI conversation and your scores don’t
          change.
        </p>
      </ConfirmDialog>
    </>
  )
}
