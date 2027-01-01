import type { LearnerData } from './learnerData'
import { ownCards } from './words/ownCards'

/** A backup older than this many days gets a reminder. */
export const BACKUP_REMINDER_DAYS = 7
/** "Remind me later" on the Dashboard hides the reminder for this many days. */
export const BACKUP_SNOOZE_DAYS = 3

export type BackupReminder = { kind: 'never' } | { kind: 'stale'; days: number }

type ReminderData = Pick<
  LearnerData,
  'attempts' | 'wordReviews' | 'drillReviews' | 'listeningAnswers' | 'tutorSessions' | 'savedCorrections' | 'problemReports' | 'cardRecords' | 'lastBackupAt' | 'backupReminderSnoozedUntil'
>

/** True once there is study worth losing: a quiz answer, a flashcard or drill review, a listening answer, an AI reply you wrote, a correction you kept, a problem you reported, or a card you imported. */
export function hasProgressToKeep(data: ReminderData): boolean {
  return (
    data.attempts.length > 0 ||
    data.wordReviews.length > 0 ||
    data.drillReviews.length > 0 ||
    data.listeningAnswers.length > 0 ||
    data.savedCorrections.length > 0 ||
    data.problemReports.length > 0 ||
    ownCards(data).length > 0 ||
    data.tutorSessions.some((s) => s.turns.some((t) => t.user !== null))
  )
}

/**
 * Whether to remind the learner to back up, and why. One rule for Settings and the Dashboard.
 * null for a new learner with nothing to lose, or when the last backup is recent.
 */
export function backupReminder(data: ReminderData, now: Date): BackupReminder | null {
  if (!hasProgressToKeep(data)) return null
  if (data.lastBackupAt === null) return { kind: 'never' }
  const days = Math.floor((now.getTime() - new Date(data.lastBackupAt).getTime()) / 86_400_000)
  return days >= BACKUP_REMINDER_DAYS ? { kind: 'stale', days } : null
}

/** The Dashboard shows the same reminder, unless "Remind me later" is still in effect. */
export function dashboardBackupReminder(data: ReminderData, now: Date): BackupReminder | null {
  const snoozed = data.backupReminderSnoozedUntil && now < new Date(data.backupReminderSnoozedUntil)
  return snoozed ? null : backupReminder(data, now)
}

/** Says exactly what is true: "never" and "8 days ago" are different situations. */
export function backupReminderText(reminder: BackupReminder): string {
  return reminder.kind === 'never'
    ? "You haven't downloaded a backup yet. Download one to keep your progress safe."
    : `Your last backup was ${reminder.days} days ago. Download a new one.`
}
