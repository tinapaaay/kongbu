import { useState } from 'react'
import { createPortal } from 'react-dom'
import buttons from '../components/buttons.module.css'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { getChapter } from '../content'
import { useLearnerData } from '../data/learnerDataContext'
import type { ActiveSession } from '../domain/learnerData'
import { quizKindLabel } from './quizKindLabel'

/**
 * "Discard it": throws away one unfinished quiz after asking, so another of its kind can start.
 * Sits beside "Resume it" wherever an unfinished quiz holds back a new one. The exam and practice
 * slots can each hold a quiz, so the caller names which one; the dialog repeats it.
 * Nothing from a discarded quiz is scored or counted as a mistake.
 */
export function DiscardQuizButton({ session }: { session: ActiveSession }) {
  const { discardSession } = useLearnerData()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const chapter = getChapter(session.chapterId)

  async function discard() {
    setBusy(true)
    await discardSession(session.id)
    setBusy(false)
    setOpen(false)
  }

  return (
    <>
      <button type="button" className={buttons.textButton} onClick={() => setOpen(true)}>
        Discard it
      </button>
      {/* Portaled, because the button sits inside a sentence and a <dialog> can't live in a <p>. */}
      {createPortal(
        <ConfirmDialog
          open={open}
          title="Discard this quiz?"
          confirmLabel="Discard quiz"
          cancelLabel="Keep it"
          destructive
          busy={busy}
          onCancel={() => setOpen(false)}
          onConfirm={() => void discard()}
        >
          <p>
            Chapter {chapter?.number} · {quizKindLabel(session)}. Your answers won't be saved or scored, and you can't
            get them back.
          </p>
        </ConfirmDialog>,
        document.body,
      )}
    </>
  )
}
