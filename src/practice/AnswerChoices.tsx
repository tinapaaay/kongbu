import { useEffect, useId } from 'react'
import buttons from '../components/buttons.module.css'
import { CHOICE_MARKERS } from '../domain/quiz/playableQuestion'
import styles from './practiceScreen.module.css'

interface AnswerChoicesProps {
  choices: readonly { value: string; text: string }[]
  /** The right choice's value. Shown only once an answer is submitted. */
  correct: string
  /** Chosen but not submitted yet, so it can still change. */
  selected: string | null
  /** The submitted answer. Set means the result shows and nothing can change. */
  submitted: string | null
  /** True while an answer is being saved. */
  busy?: boolean
  onSelect: (value: string) => void
  onSubmit: (value: string) => void
}

/**
 * Four answers and a Submit button, shared by form drills, listening and smart review.
 * Choosing only selects, so a slip or a change of mind costs nothing; the answer counts when it is submitted.
 * Keys: 1–4 choose, Enter submits.
 */
export function AnswerChoices({ choices, correct, selected, submitted, busy = false, onSelect, onSubmit }: AnswerChoicesProps) {
  const name = useId()
  const locked = submitted !== null || busy

  function submit() {
    if (selected !== null && !locked) onSubmit(selected)
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (locked || event.altKey || event.ctrlKey || event.metaKey) return
      const choice = choices[Number(event.key) - 1]
      if (choice) {
        event.preventDefault()
        onSelect(choice.value)
      } else if (event.key === 'Enter' && !event.repeat && !(event.target as HTMLElement | null)?.matches('a, button, input:not([type=radio])')) {
        // Enter on a button or link does that button's own job, such as Play.
        event.preventDefault()
        submit()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <>
      <div className={styles.choices}>
        {choices.map(({ value, text }, i) => {
          const checked = value === (submitted ?? selected)
          const state =
            submitted === null ? (checked ? 'selected' : 'open') : value === correct ? 'correct' : checked ? 'incorrect' : 'other'
          return (
            <label key={value} className={styles[state]}>
              <input type="radio" name={name} value={value} checked={checked} disabled={locked} onChange={() => onSelect(value)} className={styles.radio} />
              <span className={styles.marker} aria-hidden="true">
                {CHOICE_MARKERS[i]}
              </span>
              <span lang="ko" className={styles.form}>
                {text}
              </span>
              {/* The space keeps screen readers from running the answer and the tag together. */}
              {state === 'selected' && <span className={styles.tag}> Selected</span>}
              {state === 'correct' && <span className={styles.tag}> {checked ? 'Correct' : 'Correct answer'}</span>}
              {state === 'incorrect' && <span className={styles.tag}> Your answer</span>}
            </label>
          )
        })}
      </div>
      {submitted === null && (
        <div className={styles.controls}>
          <button type="button" className={buttons.primary} disabled={selected === null || busy} onClick={submit}>
            Submit answer
          </button>
        </div>
      )}
    </>
  )
}
