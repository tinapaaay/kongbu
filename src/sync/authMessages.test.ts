import { expect, it } from 'vitest'
import { authMessage, linkProblem } from './authMessages'

it('gives advice for known errors and the fallback for others', () => {
  expect(authMessage({ code: 'over_email_send_rate_limit' }, 'Fallback')).toMatch(/Wait an hour/)
  expect(authMessage({ code: 'something_new', message: 'internal detail' }, 'Fallback')).toBe('Fallback')
  expect(authMessage({}, 'Fallback')).toBe('Fallback')
})
it('explains a failed emailed link, and ignores ordinary or successful addresses', () => {
  expect(linkProblem('#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid')).toMatch(/expired or was already used/)
  expect(linkProblem('#error=server_error')).toMatch(/sign-in didn’t work/)
  expect(linkProblem('')).toBeNull()
  expect(linkProblem('#access_token=abc&type=magiclink')).toBeNull()
})
