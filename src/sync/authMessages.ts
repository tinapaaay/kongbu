/** The part of a Supabase sign-in error the app reads. `code` is stable; `message` can be reworded by Supabase. */
export interface AuthProblem { code?: string; status?: number; message?: string }

/** Matches the check in Settings. Supabase may ask for more, which `weak_password` covers. */
export const MIN_PASSWORD_LENGTH = 8

const BY_CODE: Record<string, string> = {
  invalid_credentials: 'That email and password didn’t match. If you haven’t set a password yet, or forgot it, ask for a sign-in email instead.',
  email_not_confirmed: 'Confirm your email first: ask for a sign-in email, then open it.',
  over_email_send_rate_limit: 'Too many sign-in emails were sent. Wait an hour, then try again, or sign in with your password.',
  over_request_rate_limit: 'Too many tries. Wait a few minutes, then try again.',
  email_address_not_authorized: 'Kongbu can’t send email to that address yet. Use the address that owns this Kongbu setup.',
  otp_expired: 'That sign-in email has expired or was already used. Ask for a new one.',
  weak_password: 'Choose a stronger password: make it longer, or add numbers and symbols.',
  signup_disabled: 'New accounts are closed right now. You can keep studying without one.',
  same_password: 'That’s already your password. You can use it on your other devices.',
  reauthentication_needed: 'To change your password, sign out, sign in again with a new sign-in email, then set it.',
}

/** A plain sentence for the learner. Falls back to `fallback` for errors with no special advice. */
export function authMessage(problem: AuthProblem, fallback: string): string {
  return (problem.code && BY_CODE[problem.code]) || fallback
}

/** An emailed link or Google sign-in that failed comes back with the reason after the `#`. Returns what to tell the learner, or null. */
export function linkProblem(hash: string): string | null {
  const values = new URLSearchParams(hash.replace(/^#/, ''))
  if (!values.has('error') && !values.has('error_code')) return null
  return authMessage({ code: values.get('error_code') ?? undefined }, 'That sign-in didn’t work. Try again, or ask for a new sign-in email.')
}
