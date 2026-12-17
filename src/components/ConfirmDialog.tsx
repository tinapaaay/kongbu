import { useEffect, useId, useRef, type ReactNode } from 'react'
import buttons from './buttons.module.css'
import styles from './ConfirmDialog.module.css'

interface ConfirmDialogProps {
  open: boolean
  title: string
  children: ReactNode
  confirmLabel: string
  cancelLabel: string
  onConfirm(): void
  onCancel(): void
  /** Disables the confirm button while the action runs, so it can't be pressed twice. */
  busy?: boolean
  /** The confirm button throws something away, so it gets the destructive style instead of primary. */
  destructive?: boolean
  /** A third, destructive choice after confirm, such as "Discard quiz" beside "Save and leave". */
  destructiveAction?: { label: string; onClick(): void }
}

/**
 * A yes/no question in the browser's built-in modal <dialog>.
 * The browser keeps keyboard focus inside it, dims the page, and closes it on Escape.
 * The safe choice (cancel) gets focus first.
 */
export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  busy,
  destructive,
  destructiveAction,
}: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Escape key: let React state decide, so the dialog and state never disagree.
        event.preventDefault()
        onCancel()
      }}
    >
      {open && (
        <div className={styles.body}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <div className={styles.content}>{children}</div>
          <div className={destructiveAction ? `${styles.actions} ${styles.stacked}` : styles.actions}>
            <button type="button" className={buttons.secondary} onClick={onCancel} autoFocus>
              {cancelLabel}
            </button>
            <button type="button" className={destructive ? buttons.danger : buttons.primary} onClick={onConfirm} disabled={busy}>
              {confirmLabel}
            </button>
            {destructiveAction && (
              <button type="button" className={buttons.danger} onClick={destructiveAction.onClick} disabled={busy}>
                {destructiveAction.label}
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
