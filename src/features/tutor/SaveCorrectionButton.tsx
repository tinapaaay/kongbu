import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { useLearnerData } from '../../data/learnerDataContext'
import { correctionFromTurn, correctionId } from '../../domain/savedCorrections'
import type { TutorSession } from '../../domain/tutor'
import links from '../../components/links.module.css'
import styles from './TutorPage.module.css'

/**
 * Keeps one correction for practice. Nothing is kept until it is pressed.
 * Under a message and in the summary it saves the same item, so pressing both still saves it once.
 */
export function SaveCorrectionButton({ session, turnIndex }: { session: TutorSession; turnIndex: number }) {
  const { data, saveCorrection } = useLearnerData()
  const correction = session.turns[turnIndex]?.reply.correction
  if (!correction) return null
  const saved = data.savedCorrections.some((c) => c.id === correctionId(session.id, turnIndex))

  function save() {
    const item = correctionFromTurn(session, turnIndex, new Date())
    if (!saved && item) void saveCorrection(item)
  }

  return (
    <div className={styles.save}>
      {/* Stays a focusable button after saving (aria-disabled, not disabled), so keyboard focus is never lost. */}
      <button type="button" className={saved ? styles.savedButton : buttons.secondary} aria-disabled={saved || undefined} onClick={save}>
        {saved ? '✓ Saved for practice' : 'Save for practice'}
        <span className={styles.visuallyHidden}>
          : <span lang="ko">{correction.corrected}</span>
        </span>
      </button>
      <span role="status">{saved && <Link to="/practice/corrections" className={links.go}>See saved corrections</Link>}</span>
    </div>
  )
}
