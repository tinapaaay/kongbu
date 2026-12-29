import { useRef, useState, type KeyboardEvent } from 'react'
import styles from './ColumnChart.module.css'

export interface Column {
  id: string
  value: number
  /** The value as written: "8/10 (80%)" or "3 days". */
  valueText: string
  /** What the column is: "Chapter 11, 5 Dec 2026" or "Week of 7 Dec". */
  name: string
  /** Under the axis. Leave empty where labels would collide. */
  tick?: string
}

interface ColumnChartProps {
  /** Names the chart for screen readers and heads the table's first column. */
  label: string
  nameHeading: string
  valueHeading: string
  columns: Column[]
  max: number
  /** Axis marks, top first. */
  marks: { value: number; text: string }[]
  line?: { value: number; text: string }
}

/**
 * DESIGN.md "Trend chart": one blue for every column. The line above the plot always spells out one column (the latest at
 * first; then the one pointed at, tapped or reached with the arrow keys), and the same numbers are in a table below.
 */
export function ColumnChart({ label, nameHeading, valueHeading, columns, max, marks, line }: ColumnChartProps) {
  const [picked, setPicked] = useState<number | null>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const active = Math.min(picked ?? columns.length - 1, columns.length - 1)
  const height = (value: number) => `${(Math.min(value, max) / max) * 100}%`

  function onKeyDown(event: KeyboardEvent) {
    const next = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: columns.length - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const index = Math.max(0, Math.min(columns.length - 1, next))
    setPicked(index)
    buttonsRef.current?.querySelectorAll('button')[index]?.focus()
  }

  return (
    <div className={styles.chart}>
      <p className={styles.readout} aria-hidden="true">
        <strong>{columns[active].valueText}</strong> {columns[active].name}
      </p>
      <div className={styles.frame}>
        <div className={styles.marks} aria-hidden="true">
          {marks.map((mark) => (
            <span key={mark.value} style={{ bottom: height(mark.value) }}>
              {mark.text}
            </span>
          ))}
        </div>
        <div className={styles.plot}>
          {marks.map((mark) => (
            <span key={mark.value} className={styles.grid} style={{ bottom: height(mark.value) }} aria-hidden="true" />
          ))}
          {/* One Tab stop for the whole chart; the arrow keys move between columns. */}
          <div ref={buttonsRef} role="group" aria-label={`${label}. Use the arrow keys to move between columns.`} className={styles.columns} onKeyDown={onKeyDown}>
            {columns.map((column, i) => (
              <button
                key={column.id}
                type="button"
                tabIndex={i === active ? 0 : -1}
                aria-label={`${column.name}: ${column.valueText}`}
                className={i === active ? styles.active : styles.column}
                onFocus={() => setPicked(i)}
                onClick={() => setPicked(i)}
                onPointerEnter={() => setPicked(i)}
              >
                <span className={styles.bar} style={{ height: height(column.value) }} />
              </button>
            ))}
          </div>
          {line && (
            <span className={styles.line} style={{ bottom: height(line.value) }} aria-hidden="true">
              <span>{line.text}</span>
            </span>
          )}
        </div>
      </div>
      <div className={styles.ticks} aria-hidden="true">
        {columns.map((column) => (
          <span key={column.id} className={(column.tick?.length ?? 0) > 2 ? styles.wide : undefined}>
            <span>{column.tick}</span>
          </span>
        ))}
      </div>
      <details className={styles.details}>
        <summary>Show as a table</summary>
        <table className={styles.table}>
          <caption className={styles.hidden}>{label}</caption>
          <thead>
            <tr>
              <th scope="col">{nameHeading}</th>
              <th scope="col">{valueHeading}</th>
            </tr>
          </thead>
          <tbody>
            {columns.map((column) => (
              <tr key={column.id}>
                <th scope="row">{column.name}</th>
                <td>{column.valueText}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  )
}
