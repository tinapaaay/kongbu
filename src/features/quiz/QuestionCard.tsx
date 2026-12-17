import type { Ref } from 'react'
import type { ChoiceId } from '../../content/schemas'
import { CHOICE_MARKERS, keepBlanksTogether, type PlayableQuestion } from '../../domain/quiz/playableQuestion'
import styles from './QuizPlayer.module.css'

interface QuestionCardProps {
  playable: PlayableQuestion
  /** 0-based position in the quiz. */
  index: number
  selected: ChoiceId | undefined
  /** Guided study only: show which choice was right. */
  revealed?: boolean
  correctChoiceId?: ChoiceId
  onSelect(choiceId: ChoiceId): void
  questionRef?: Ref<HTMLFieldSetElement>
}

/** One question and its four choices, shared by chapter quizzes and mock tests. */
export function QuestionCard({ playable, index, selected, revealed = false, correctChoiceId, onSelect, questionRef }: QuestionCardProps) {
  return (
    <fieldset ref={questionRef} tabIndex={-1} className={styles.question}>
      <legend className={styles.prompt}>
        <span className={styles.num}>{index + 1}.</span> <span lang="ko">{playable.prompt}</span>
      </legend>
      {playable.reviewStatus === 'draft' && <p className={styles.draft}>Draft question · not yet reviewed</p>}
      {playable.reviewStatus === 'ai-reviewed' && <p className={styles.draft}>Reviewed by AI · not teacher-checked</p>}

      {playable.context && (
        <div className={styles.context} lang="ko">
          {keepBlanksTogether(playable.context.text)}
        </div>
      )}

      <div className={styles.choices}>
        {playable.choices.map((choice, i) => {
          const checked = selected === choice.id
          const correct = revealed && correctChoiceId === choice.id
          const wrong = revealed && checked && !correct
          return (
            <label key={choice.id} className={`${styles.choice} ${checked ? styles.choiceSelected : ''} ${correct ? styles.choiceCorrect : wrong ? styles.choiceWrong : ''}`}>
              <input
                type="radio"
                name={`answer-${playable.id}`}
                value={choice.id}
                checked={checked}
                disabled={revealed}
                onChange={() => onSelect(choice.id)}
                className={styles.radio}
              />
              <span className={styles.marker} aria-hidden="true">
                {CHOICE_MARKERS[i]}
              </span>
              <span lang="ko" className={styles.choiceText}>
                {choice.text}
              </span>
              {(checked || correct) && <span className={styles.tag}>{correct ? (checked ? 'Your answer · Correct' : 'Correct answer') : wrong ? 'Your answer' : 'Selected'}</span>}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
