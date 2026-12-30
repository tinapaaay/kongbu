import { createContext, useContext } from 'react'
import type { SyncStatus } from './syncRepository'

export interface CloudContextValue {
  configured: boolean
  email: string | null
  status: SyncStatus
  /** True when the emails carry a typed code. Supabase's built-in email can only send a link. */
  emailCodes: boolean
  /** Why an emailed link that was just opened didn't work, if it didn't. */
  linkProblem: string | null
  /** True when an emailed link, working or not, opened the app. */
  openedFromLink: boolean
  /** Signs in inside this app, so it also works in an iPhone Home Screen app. */
  signInWithPassword(email: string, password: string): Promise<void>
  /** Sets or changes the signed-in learner's password. */
  setPassword(password: string): Promise<void>
  /** Emails a one-time sign-in link, or a code when `emailCodes` is on. */
  signIn(email: string): Promise<void>
  /**
   * Signs in with the code from that email. A code, not a link, so sign-in happens in the app you
   * are using: on iPhone a Home Screen app and Safari keep separate storage, and a link opens Safari.
   */
  verifyCode(email: string, code: string): Promise<void>
  signOut(): Promise<void>
  sync(): Promise<void>
  /** After sign-out: deletes this device's saved progress and its link to the last account. */
  forgetDevice(): Promise<void>
}
const unavailable = async () => {}
export const CloudContext = createContext<CloudContextValue>({
  configured: false, email: null, emailCodes: false, linkProblem: null, openedFromLink: false, status: { state: 'signed-out', pending: 0 },
  signInWithPassword: unavailable, setPassword: unavailable, signIn: unavailable, verifyCode: unavailable, signOut: unavailable, sync: unavailable, forgetDevice: unavailable,
})
export const useCloud = () => useContext(CloudContext)
