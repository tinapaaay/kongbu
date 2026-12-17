import { useState } from 'react'
import { PillToggle } from '../../practice/PillToggle'
import { stopSpeaking, type ListeningSpeed } from '../../practice/speech'

/*
  The chosen speed is a per-device convenience, like which guides you've seen: it lives outside learner data and
  backups. If storage is blocked, it simply starts at Normal next time.
*/
const SPEED_KEY = 'kongbu:listening-speed'

function readSpeed(): ListeningSpeed {
  try {
    return localStorage.getItem(SPEED_KEY) === 'slow' ? 'slow' : 'normal'
  } catch {
    return 'normal'
  }
}

/** The listening speed, remembered on this device. */
export function useListeningSpeed(): [ListeningSpeed, (speed: ListeningSpeed) => void] {
  const [speed, setSpeed] = useState(readSpeed)
  function choose(next: ListeningSpeed) {
    // A clip already playing stops, so the new speed is what you hear next.
    stopSpeaking()
    setSpeed(next)
    try {
      localStorage.setItem(SPEED_KEY, next)
    } catch {
      // Storage blocked: the choice lasts for this visit only.
    }
  }
  return [speed, choose]
}

/** DESIGN.md "Speed toggle": two small buttons beside Play. Slow is for learning; Normal is closer to the exam. */
export function SpeedToggle({ speed, onChange }: { speed: ListeningSpeed; onChange: (speed: ListeningSpeed) => void }) {
  return (
    <PillToggle
      label="Speed"
      options={[
        { value: 'slow', label: 'Slow' },
        { value: 'normal', label: 'Normal' },
      ]}
      value={speed}
      onChange={onChange}
    />
  )
}
