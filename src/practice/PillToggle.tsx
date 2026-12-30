import styles from './PillToggle.module.css'

/**
 * DESIGN.md "Speed toggle": a small pill of toggle buttons (`aria-pressed`), not links or tabs.
 * Used for Slow/Normal in Listening and Choose/Type in Form drills, and Open/Fixed/All in Mistakes.
 */
export function PillToggle<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div role="group" aria-label={label} className={styles.toggle}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          className={value === option.value ? styles.on : styles.off}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
