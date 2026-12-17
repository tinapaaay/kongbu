// Separate tab-only credential, never part of learner data or progress backups.
const KEY = 'kongbu:tutor-access-code'
export function loadTutorCode(): string {
  try { return sessionStorage.getItem(KEY) ?? '' } catch { return '' }
}
export function rememberTutorCode(code: string): void {
  try { sessionStorage.setItem(KEY, code) } catch { /* The current page still works if storage is blocked. */ }
}
