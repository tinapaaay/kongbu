import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import fileInput from '../../components/fileInput.module.css'
import { PageHeader } from '../../components/PageHeader'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { downloadTextFile } from '../../data/download'
import { useLearnerData } from '../../data/learnerDataContext'
import { CARD_FILE_EXAMPLE, decodeCardFile, MAX_CARD_FILE_BYTES, readCardFile, type LeftOut } from '../../domain/words/importCards'
import { ownCards, ownWordCards, type OwnCard } from '../../domain/words/ownCards'
import { NEW_WORDS_PER_SESSION, reviewStats, wordHistory } from '../../domain/words/spacedReview'
import { ProgressMeter } from '../../practice/ProgressMeter'
import styles from './MyCardsPage.module.css'
import { WordStudy } from './WordsPage'

type ImportState =
  | { step: 'choose'; message?: { kind: 'error' | 'done'; text: string }; leftOut?: LeftOut[] }
  | { step: 'confirm'; fileName: string; cards: { ko: string; en: string }[]; leftOut: LeftOut[] }

const cardCount = (n: number) => `${n} ${n === 1 ? 'card' : 'cards'}`

/** The learner's own flashcards (issue #51): import from a file, study, remove. */
export function MyCardsPage({ now = () => new Date() }: { now?: () => Date }) {
  const { data, removeOwnCard } = useLearnerData()
  const [today] = useState(now)
  const [removing, setRemoving] = useState<OwnCard | null>(null)
  /** How many were removed in this visit. Each removal moves focus to the heading, because the button it was on is gone. */
  const [removals, setRemovals] = useState(0)
  const listRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (removals > 0) listRef.current?.focus()
  }, [removals])

  const cards = ownCards(data)
  const stats = reviewStats(cards, wordHistory(data), today)
  const toStudy = stats.due + Math.min(stats.fresh, NEW_WORDS_PER_SESSION)

  async function confirmRemove() {
    if (!removing) return
    await removeOwnCard(removing.id)
    setRemoving(null)
    setRemovals((n) => n + 1)
  }

  return (
    <>
      <PageHeader title="My flashcards" eyebrow="Practice" />
      <p className={styles.intro}>
        Words of your own, studied on the same schedule as chapter words. They are saved in this browser and in your
        backups. If you sign in to sync, the cards are copied to your other devices, but each device keeps its own review
        progress.
      </p>

      {cards.length > 0 && (
        <section className={styles.panel} aria-labelledby="study-heading">
          <h2 id="study-heading" className={styles.panelTitle}>
            Study
          </h2>
          <ProgressMeter unit="card" total={stats.total} learned={stats.learned} practicing={stats.practicing} />
          {toStudy > 0 ? (
            <Link to="/practice/cards/study" className={buttons.primary}>
              Study {cardCount(toStudy)}
            </Link>
          ) : (
            <p className={styles.meta}>All caught up. Cards come back when it’s time.</p>
          )}
        </section>
      )}

      <ImportPanel now={now} />

      {cards.length > 0 && (
        <section aria-labelledby="cards-heading">
          <h2 id="cards-heading" ref={listRef} tabIndex={-1} className={styles.panelTitle}>
            {cardCount(cards.length)}
          </h2>
          <ul className={styles.list}>
            {cards.map((card) => (
              <li key={card.id} className={styles.card}>
                <span className={styles.words}>
                  <span lang="ko" className={styles.ko}>
                    {card.ko}
                  </span>{' '}
                  <span className={styles.en}>{card.en}</span>
                </span>
                <button type="button" className={buttons.textButton} aria-label={`Remove ${card.ko}`} onClick={() => setRemoving(card)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ConfirmDialog
        open={removing !== null}
        title="Remove this card?"
        cancelLabel="Keep it"
        confirmLabel="Remove"
        destructive
        onCancel={() => setRemoving(null)}
        onConfirm={() => void confirmRemove()}
      >
        <p>
          <span lang="ko">{removing?.ko}</span> · {removing?.en}
        </p>
        <p>
          If you sync, it is removed from your other devices too. Its past reviews stay saved, so if you import the word again,
          it continues where you left off.
        </p>
      </ConfirmDialog>
    </>
  )
}

/** Choose a file, see exactly what would be added and what wouldn't, then decide. Nothing is saved before that. */
function ImportPanel({ now }: { now: () => Date }) {
  const { data, addOwnCards } = useLearnerData()
  const [state, setState] = useState<ImportState>({ step: 'choose' })
  const [saving, setSaving] = useState(false)
  const inputId = useId()
  const hintId = useId()
  const confirmRef = useRef<HTMLParagraphElement>(null)

  const fail = (text: string, leftOut?: LeftOut[]) => setState({ step: 'choose', message: { kind: 'error', text: `${text} Nothing was added.` }, leftOut })

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return
    const bytes = file.size > MAX_CARD_FILE_BYTES ? null : await file.arrayBuffer()
    // Clear the input so choosing the same file again, once fixed, still triggers a change.
    input.value = ''
    if (!bytes) return fail('This file is too large. A flashcard file can be up to 1 MB.')
    const text = decodeCardFile(bytes)
    if (text === null) return fail('This file isn’t saved as UTF-8 text, so its Korean can’t be read. In Excel, choose “CSV UTF-8” when saving.')
    const result = readCardFile(text, ownCards(data))
    if (!result.ok) return fail(result.message)
    if (result.cards.length === 0) return fail('No line in this file can be added.', result.leftOut)
    setState({ step: 'confirm', fileName: file.name, cards: result.cards, leftOut: result.leftOut })
  }

  async function add() {
    if (state.step !== 'confirm' || saving) return
    setSaving(true)
    const addedAt = now().toISOString()
    const saved = await addOwnCards(state.cards.map(({ ko, en }) => ({ ko, en, addedAt })))
    setSaving(false)
    setState({
      step: 'choose',
      message: saved
        ? { kind: 'done', text: `Added ${cardCount(state.cards.length)}.` }
        : { kind: 'error', text: 'These cards couldn’t be saved in this browser. They will be gone when you close this page.' },
      leftOut: state.leftOut,
    })
  }

  const asking = state.step === 'confirm'
  useEffect(() => {
    if (asking) confirmRef.current?.focus()
  }, [asking])

  return (
    <section className={styles.panel} aria-labelledby="import-heading">
      <h2 id="import-heading" className={styles.panelTitle}>
        Import flashcards
      </h2>

      {state.step === 'confirm' ? (
        <div className={styles.confirm}>
          <p ref={confirmRef} tabIndex={-1} className={styles.strong}>
            Add {cardCount(state.cards.length)} from {state.fileName}?
          </p>
          <p className={styles.meta}>
            {state.leftOut.length > 0
              ? `${state.leftOut.length} ${state.leftOut.length === 1 ? 'line' : 'lines'} can’t be added. To add everything, cancel, fix the file and choose it again.`
              : 'Every line in the file can be added.'}{' '}
            Cards and reviews you already have are kept.
          </p>
          <div className={styles.row}>
            <button type="button" className={buttons.secondary} onClick={() => setState({ step: 'choose' })}>
              Cancel
            </button>
            <button type="button" className={buttons.primary} disabled={saving} onClick={() => void add()}>
              Add {cardCount(state.cards.length)}
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className={styles.meta}>
            Make a spreadsheet with two columns and save it as CSV. The first line must be <code>korean,english</code>, then
            one word per line. Put a meaning that contains a comma in quotation marks.
          </p>
          <pre className={styles.example} lang="ko">
            {CARD_FILE_EXAMPLE.trim()}
          </pre>
          <button type="button" className={buttons.secondary} onClick={() => downloadTextFile('kongbu-flashcards-example.csv', `\ufeff${CARD_FILE_EXAMPLE}`, 'text/csv;charset=utf-8')}>
            Download this example
          </button>
          <div className={styles.field}>
            <label htmlFor={inputId} className={styles.strong}>
              Flashcard file
            </label>
            <input
              id={inputId}
              type="file"
              accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain"
              aria-describedby={hintId}
              aria-invalid={state.message?.kind === 'error' ? true : undefined}
              onChange={(event) => void handleFile(event)}
              className={fileInput.file}
            />
            <p id={hintId} className={styles.meta}>
              The file is checked on this device before anything is added.
            </p>
          </div>
        </>
      )}

      {state.step === 'choose' && state.message && (
        <p role={state.message.kind === 'error' ? 'alert' : 'status'} className={state.message.kind === 'error' ? styles.error : styles.success}>
          {state.message.text}
        </p>
      )}
      {state.leftOut && state.leftOut.length > 0 && <LeftOutList items={state.leftOut} />}
    </section>
  )
}

/** Every line that isn't a new card, with its line number and why. Never shortened. */
function LeftOutList({ items }: { items: LeftOut[] }) {
  return (
    <div className={styles.leftOut}>
      <h3 className={styles.strong}>
        Not added: {items.length} {items.length === 1 ? 'line' : 'lines'}
      </h3>
      <ul className={styles.problems}>
        {items.map((item) => (
          <li key={item.line}>
            <strong>Line {item.line}</strong>
            {item.text.trim() && (
              <>
                {' '}
                <span lang="ko">{item.text}</span>
              </>
            )}
            <br />
            {item.reason}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Flashcards from the learner's own cards, in the same screen as a chapter's words. */
export function MyCardsStudyPage({ now = () => new Date() }: { now?: () => Date }) {
  const { data } = useLearnerData()
  const visit = useLocation().key
  useDocumentTitle('My flashcards · Study')
  const cards = ownCards(data)
  if (cards.length === 0) return <Navigate to="/practice/cards" replace />
  return <WordStudy key={visit} title="My flashcards" exitTo="/practice/cards" exitLabel="Back to my flashcards" cards={ownWordCards(cards)} now={now} />
}
