import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { MemoryRouter } from 'react-router'
import { expect, it, vi } from 'vitest'
import { CloudContext, useCloud, type CloudContextValue } from './cloudContext'
import { ForgetDevice, type DeviceProgress } from './ForgetDevice'
import { SyncSettings } from './SyncSettings'

function show(overrides: Partial<CloudContextValue> = {}, progress: DeviceProgress = { records: 0, unsynced: 0 }) {
  const signIn = vi.fn(async () => {})
  render(<MemoryRouter><CloudContext.Provider value={{
    configured: true, emailCodes: true, linkProblem: null, openedFromLink: false, email: null, status: { state: 'signed-out', pending: 0 },
    signInWithPassword: async () => {}, setPassword: async () => {}, signIn, verifyCode: async () => {}, signOut: async () => {}, sync: async () => {}, forgetDevice: async () => {}, ...overrides,
  }}><SyncSettings /><ForgetDevice progress={progress} /></CloudContext.Provider></MemoryRouter>)
  return signIn
}
it('sends a code only after an explicit email submission, then asks for the code', async () => {
  const signIn = show()
  expect(signIn).not.toHaveBeenCalled()
  await userEvent.type(screen.getByLabelText('Email address'), 'learner@example.test')
  await userEvent.click(screen.getByRole('button', { name: 'Email me a sign-in code' }))
  expect(signIn).toHaveBeenCalledWith('learner@example.test')
  expect(await screen.findByRole('status')).toHaveTextContent('We emailed a sign-in code to learner@example.test')
  expect(screen.getByLabelText('Sign-in code')).toHaveAttribute('autocomplete', 'one-time-code')
  expect(screen.getByLabelText('Sign-in code')).toHaveFocus()
})
it('signs in with the typed code, ignoring spaces, in this app rather than through a link', async () => {
  const verifyCode = vi.fn(async () => {})
  show({ verifyCode })
  await userEvent.type(screen.getByLabelText('Email address'), 'learner@example.test')
  await userEvent.click(screen.getByRole('button', { name: 'Email me a sign-in code' }))
  await userEvent.type(await screen.findByLabelText('Sign-in code'), '123 456')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
  expect(verifyCode).toHaveBeenCalledWith('learner@example.test', '123456')
})
it('keeps the code form open with an explanation when the code is wrong', async () => {
  show({ verifyCode: async () => { throw new Error('That code didn’t work.') } })
  await userEvent.type(screen.getByLabelText('Email address'), 'learner@example.test')
  await userEvent.click(screen.getByRole('button', { name: 'Email me a sign-in code' }))
  await userEvent.type(await screen.findByLabelText('Sign-in code'), '000000')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('That code didn’t work')
  expect(screen.getByLabelText('Sign-in code')).toBeEnabled()
  await userEvent.click(screen.getByRole('button', { name: 'Use a different email' }))
  expect(screen.getByLabelText('Email address')).toHaveValue('learner@example.test')
})
it('shows authentication errors and permits retry', async () => {
  show({ signIn: async () => { throw new Error('Could not send a sign-in code.') } })
  await userEvent.type(screen.getByLabelText('Email address'), 'learner@example.test')
  await userEvent.click(screen.getByRole('button', { name: 'Email me a sign-in code' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not send')
  expect(screen.getByRole('button', { name: 'Email me a sign-in code' })).toBeEnabled()
})
it('explains the local fallback when cloud configuration is absent', () => {
  show({ configured: false })
  expect(screen.getByText(/Cloud sync is not set up yet/)).toBeVisible()
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
})
it('forgets this device only after a confirm step that warns about records not synced yet', async () => {
  const forgetDevice = vi.fn(async () => {})
  show({ forgetDevice }, { records: 12, unsynced: 3 })
  await userEvent.click(screen.getByRole('button', { name: 'Forget this device’s progress' }))
  expect(forgetDevice).not.toHaveBeenCalled()
  expect(screen.getByText(/removes 12 saved records/)).toBeVisible()
  expect(screen.getByText(/3 records haven’t synced yet and will be lost/)).toBeVisible()
  expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  expect(forgetDevice).not.toHaveBeenCalled()
  expect(screen.getByRole('button', { name: 'Forget this device’s progress' })).toHaveFocus()
  await userEvent.click(screen.getByRole('button', { name: 'Forget this device’s progress' }))
  await userEvent.click(screen.getByRole('button', { name: 'Forget progress' }))
  expect(forgetDevice).toHaveBeenCalledOnce()
  expect(await screen.findByText(/progress was forgotten/)).toHaveFocus()
})
it('offers to forget the device only when signed out and something is saved', () => {
  show({ email: 'learner@example.test', status: { state: 'synced', pending: 0 } }, { records: 5, unsynced: 0 })
  expect(screen.queryByRole('button', { name: /Forget/ })).not.toBeInTheDocument()
})
it('does not offer to forget an empty device', () => {
  show({}, { records: 0, unsynced: 0 })
  expect(screen.queryByRole('button', { name: /Forget/ })).not.toBeInTheDocument()
})

it('warns that local-only study data needs a backup before forgetting it', async () => {
  show({}, { records: 2, unsynced: 0, localOnly: 2 })
  await userEvent.click(screen.getByRole('button', { name: 'Forget this device’s progress' }))
  expect(screen.getByText(/2 study records are stored only on this device/)).toBeInTheDocument()
})

const signedIn = { email: 'learner@example.test', status: { state: 'synced', pending: 0 } } as const

it('signs in with an email and password, then clears the password', async () => {
  const signInWithPassword = vi.fn(async () => {})
  show({ emailCodes: false, signInWithPassword })
  await userEvent.type(screen.getByLabelText('Email address'), ' learner@example.test ')
  await userEvent.type(screen.getByLabelText('Password'), 'made up words')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
  expect(signInWithPassword).toHaveBeenCalledWith('learner@example.test', 'made up words')
  expect(await screen.findByRole('status')).toHaveTextContent('Signed in')
  expect(screen.getByLabelText('Password')).toHaveValue('')
})
it('keeps what was typed and explains when the password is wrong', async () => {
  show({ emailCodes: false, signInWithPassword: async () => { throw new Error('That email and password didn’t match.') } })
  await userEvent.type(screen.getByLabelText('Email address'), 'learner@example.test')
  await userEvent.type(screen.getByLabelText('Password'), 'wrong words{Enter}')
  expect(await screen.findByRole('alert')).toHaveTextContent('didn’t match')
  expect(screen.getByLabelText('Email address')).toHaveValue('learner@example.test')
})
it('emails a link without needing a password, and never asks for a code the email won’t contain', async () => {
  const signIn = show({ emailCodes: false })
  const send = screen.getByRole('button', { name: 'Email me a sign-in link' })
  await userEvent.click(send)
  expect(signIn).not.toHaveBeenCalled()
  await userEvent.type(screen.getByLabelText('Email address'), 'learner@example.test')
  await userEvent.click(send)
  expect(signIn).toHaveBeenCalledWith('learner@example.test')
  expect(await screen.findByRole('status')).toHaveTextContent('Open it in this browser')
  expect(screen.queryByLabelText('Sign-in code')).not.toBeInTheDocument()
})
it('still confirms after forgetting, when nothing is left to forget', async () => {
  function Device() {
    const [records, setRecords] = useState(2)
    return <CloudContext.Provider value={{ ...useCloud(), configured: true, forgetDevice: async () => setRecords(0) }}>
      <ForgetDevice progress={{ records, unsynced: 0 }} />
    </CloudContext.Provider>
  }
  render(<Device />)
  await userEvent.click(screen.getByRole('button', { name: 'Forget this device’s progress' }))
  await userEvent.click(screen.getByRole('button', { name: 'Forget progress' }))
  expect(await screen.findByText(/progress was forgotten/)).toHaveFocus()
  expect(screen.queryByRole('button')).not.toBeInTheDocument()
})
it('explains an emailed link that failed', () => {
  show({ emailCodes: false, linkProblem: 'That sign-in email has expired or was already used.' })
  expect(screen.getByRole('alert')).toHaveTextContent('expired')
})
it('saves a new password only when both entries match', async () => {
  const setPassword = vi.fn(async () => {})
  show({ ...signedIn, setPassword })
  await userEvent.click(screen.getByRole('button', { name: 'Set or change password' }))
  expect(screen.getByLabelText('New password')).toHaveFocus()
  await userEvent.type(screen.getByLabelText('New password'), 'made up words')
  await userEvent.type(screen.getByLabelText('New password again'), 'made up wards')
  await userEvent.click(screen.getByRole('button', { name: 'Save password' }))
  expect(screen.getByRole('alert')).toHaveTextContent('don’t match')
  expect(setPassword).not.toHaveBeenCalled()
  await userEvent.clear(screen.getByLabelText('New password again'))
  await userEvent.type(screen.getByLabelText('New password again'), 'made up words')
  await userEvent.click(screen.getByRole('button', { name: 'Save password' }))
  expect(setPassword).toHaveBeenCalledWith('made up words')
  expect(await screen.findByText(/Password saved/)).toBeVisible()
  expect(screen.queryByLabelText('New password')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Set or change password' })).toHaveFocus()
})
it('keeps the password form open when saving fails', async () => {
  show({ ...signedIn, setPassword: async () => { throw new Error('Choose a stronger password') } })
  await userEvent.click(screen.getByRole('button', { name: 'Set or change password' }))
  await userEvent.type(screen.getByLabelText('New password'), 'password1')
  await userEvent.type(screen.getByLabelText('New password again'), 'password1{Enter}')
  expect(await screen.findByRole('alert')).toHaveTextContent('stronger')
  expect(screen.getByLabelText('New password')).toBeVisible()
})
