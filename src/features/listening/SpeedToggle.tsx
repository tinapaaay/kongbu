import { PillToggle } from '../../practice/PillToggle'
import type { ListeningSpeed } from '../../practice/speech'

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
