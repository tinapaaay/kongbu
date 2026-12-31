import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { formatDate } from '../../components/formatDate'
import { getChapter, getConcept, studyAnchorId } from '../../content'
import { useLearnerData } from '../../data/learnerDataContext'
import { sourceIsSaved, type SavedCorrection } from '../../domain/savedCorrections'
import { generalCategoryLabel } from '../../domain/tutor'
import links from '../../components/links.module.css'
import styles from './CorrectionsPage.module.css'

type View = 'try' | 'compare' | 'edit'

/**
 * One saved correction: what you wrote, a box to try again, then the suggestion.
 * Until you compare, nothing on the card gives the repair away: not the explanation, and not the pattern name either,
 * because a pattern can be named after the answer ("에서 for places").
 */
export function CorrectionCard({ item, onRemove }: { item: SavedCorrection; onRemove(): void }) {
  const { data } = useLearnerData()
  const [view, setView] = useState<View>('try')
  const [attempt, setAttempt] = useState('')
  const attemptRef = useRef<HTMLTextAreaElement>(null)
  const compareRef = useRef<HTMLDivElement>(null)
  const headingId = useId()
  const attemptId = useId()
  const shown = useRef<View>('try')

  // The button that changes the view disappears with it, so focus moves to what replaced it. (Editing focuses its own field.)
  useEffect(() => {
    if (shown.current === view) return
    shown.current = view
    if (view === 'compare') compareRef.current?.focus()
    if (view === 'try') attemptRef.current?.focus()
  }, [view])

  const chapter = getChapter(item.chapterId)
  const concept = getConcept(item.conceptId)
  const conceptChapter = concept && getChapter(concept.chapterId)
  const tried = attempt.trim()

  return (
    <article className={styles.card} aria-labelledby={headingId}>
      <div className={styles.pills}>
        <p className={styles.pill}>AI suggestion · not teacher-checked</p>
        {item.edit && <p className={styles.pill}>Edited by you</p>}
      </div>
      <div>
        <p className={styles.label}>You wrote</p>
        <h2 id={headingId} lang="ko" className={styles.korean}>
          {item.original}
        </h2>
      </div>

      {view === 'try' && (
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault()
            setView('compare')
          }}
        >
          <label htmlFor={attemptId}>Try it again in Korean</label>
          <textarea ref={attemptRef} id={attemptId} lang="ko" rows={2} maxLength={1000} value={attempt} onChange={(e) => setAttempt(e.target.value)} />
          <div>
            <button type="submit" className={buttons.secondary}>
              {tried ? 'Compare with the suggestion' : 'Show the suggestion'}
            </button>
          </div>
        </form>
      )}

      {view === 'compare' && (
        <div ref={compareRef} tabIndex={-1} role="group" aria-label="Suggestion" className={styles.compare}>
          {tried && (
            <div>
              <p className={styles.label}>Your new try · not marked</p>
              <p lang="ko" className={styles.korean}>
                {tried}
              </p>
            </div>
          )}
          <div className={styles.suggestion}>
            <p className={styles.label}>{item.edit ? 'Your edited version' : 'AI suggestion'}</p>
            <p lang="ko" className={styles.korean}>
              <strong>{(item.edit ?? item).corrected}</strong>
            </p>
            {(item.edit ?? item).explanationEn && <p>{(item.edit ?? item).explanationEn}</p>}
          </div>
          {item.edit && (
            <div>
              <p className={styles.label}>The AI suggested</p>
              <p lang="ko" className={styles.korean}>
                {item.corrected}
              </p>
              <p className={styles.meta}>{item.explanationEn}</p>
            </div>
          )}
          <p className={styles.meta}>
            {concept ? 'Grammar point' : (generalCategoryLabel(item.conceptId) ?? 'Other')}: {concept?.label ?? item.pattern}
          </p>
          {concept && conceptChapter && (
            <Link className={links.go} to={`/learn/${conceptChapter.number}#${studyAnchorId(concept.id)}`}>
              Study this in Chapter {conceptChapter.number}
            </Link>
          )}
          <div className={styles.actions}>
            <button
              type="button"
              className={buttons.secondary}
              onClick={() => {
                setAttempt('')
                setView('try')
              }}
            >
              Hide and try again
            </button>
            <button type="button" className={buttons.secondary} onClick={() => setView('edit')}>
              Edit suggestion
            </button>
          </div>
        </div>
      )}

      {view === 'edit' && <EditForm item={item} onDone={() => setView('compare')} />}

      <div className={styles.foot}>
        <p className={styles.meta}>
          {chapter ? `Chapter ${chapter.number}` : item.chapterId} · {item.source.mode === 'roleplay' ? 'Role-play' : 'Grammar practice'},{' '}
          {formatDate(item.source.startedAt)} · reply {item.source.turnIndex}
          <br />
          {chapter && sourceIsSaved(item, data.tutorSessions) ? (
            <Link to={`/learn/${chapter.number}/tutor?session=${encodeURIComponent(item.source.sessionId)}`}>See the conversation</Link>
          ) : (
            'The conversation is no longer saved. This copy still works.'
          )}
        </p>
        <button type="button" className={buttons.danger} onClick={onRemove}>
          Remove
        </button>
      </div>
    </article>
  )
}

function EditForm({ item, onDone }: { item: SavedCorrection; onDone(): void }) {
  const { editSavedCorrection } = useLearnerData()
  const [corrected, setCorrected] = useState((item.edit ?? item).corrected)
  const [explanationEn, setExplanationEn] = useState((item.edit ?? item).explanationEn)
  const correctedId = useId()
  const explanationId = useId()
  const hintId = useId()

  async function save(event: FormEvent) {
    event.preventDefault()
    if (!corrected.trim()) return
    await editSavedCorrection(item.id, { corrected, explanationEn })
    onDone()
  }

  return (
    <form className={styles.form} onSubmit={save}>
      <label htmlFor={correctedId}>Corrected Korean</label>
      <textarea id={correctedId} lang="ko" rows={2} maxLength={1000} required autoFocus aria-describedby={hintId} value={corrected} onChange={(e) => setCorrected(e.target.value)} />
      <label htmlFor={explanationId}>Explanation</label>
      <textarea id={explanationId} rows={3} maxLength={500} value={explanationEn} onChange={(e) => setExplanationEn(e.target.value)} />
      <p id={hintId} className={styles.meta}>
        Your version is shown first. The AI’s wording is kept beside it.
      </p>
      <div className={styles.actions}>
        <button type="submit" className={buttons.primary} disabled={!corrected.trim()}>
          Save changes
        </button>
        <button type="button" className={buttons.secondary} onClick={onDone}>
          Cancel
        </button>
      </div>
    </form>
  )
}
