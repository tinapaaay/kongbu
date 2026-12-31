import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { authMessage, type AuthProblem } from './authMessages'
import { CloudContext } from './cloudContext'
import type { SyncController } from './syncRepository'

/** Keeps the original error in the console for debugging, and shows the learner a plain sentence. */
function fail(cause: AuthProblem, fallback: string): never {
  console.error('Sign-in problem', cause.code ?? cause.status, cause.message)
  throw new Error(authMessage(cause, fallback))
}

export function CloudProvider({ client, controller, emailCodes = false, signUp = false, google = false, linkProblem = null, openedFromLink = false, children }: {
  client: SupabaseClient; controller: SyncController; emailCodes?: boolean; signUp?: boolean; google?: boolean; linkProblem?: string | null; openedFromLink?: boolean; children: ReactNode
}) {
  const [email, setEmail] = useState<string | null>(null)
  const status = useSyncExternalStore(controller.subscribe, controller.getStatus)
  useEffect(() => {
    // Supabase emits INITIAL_SESSION too; no competing getSession() race.
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null)
      // Do not call Supabase methods synchronously inside its auth lock.
      queueMicrotask(() => controller.setUser(session?.user.id ?? null))
    })
    const retry = () => { void controller.sync() }
    window.addEventListener('online', retry)
    window.addEventListener('focus', retry)
    const timer = window.setInterval(retry, 30_000)
    return () => {
      data.subscription.unsubscribe()
      controller.setUser(null)
      window.removeEventListener('online', retry)
      window.removeEventListener('focus', retry)
      window.clearInterval(timer)
    }
  }, [client, controller])

  /** Emailed links and Google both come back here. It must be in the Supabase project's redirect allow list. */
  const returnTo = () => new URL(`${import.meta.env.BASE_URL}settings`, window.location.origin).href
  return <CloudContext.Provider value={{
    configured: true, emailCodes, signUp, google, linkProblem, openedFromLink, email, status, sync: controller.sync, forgetDevice: controller.forgetDevice,
    async signInWithPassword(address, password) {
      const { error } = await client.auth.signInWithPassword({ email: address, password })
      if (error) fail(error, 'Could not sign in. Check your connection, then try again.')
    },
    async setPassword(password) {
      const { error } = await client.auth.updateUser({ password })
      if (error) fail(error, 'Could not save the password. Check your connection, then try again.')
    },
    async createAccount(address, password) {
      const { data, error } = await client.auth.signUp({ email: address, password, options: { emailRedirectTo: returnTo() } })
      if (error && error.code !== 'user_already_exists' && error.code !== 'email_exists') {
        fail(error, 'Could not create the account. Check your email address and connection, then try again.')
      }
      return data.session ? 'signed-in' : 'check-email'
    },
    async signInWithGoogle() {
      const { error } = await client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: returnTo() } })
      if (error) fail(error, 'Could not open Google sign-in. Check your connection, then try again.')
    },
    async deleteAccount() {
      const { error } = await client.rpc('delete_my_account')
      if (error) {
        console.error('Account deletion failed', error.code, error.message)
        throw new Error('Could not delete the account. Nothing on this device changed. Check your connection, then try again.')
      }
      // The account is gone now, so finish here even if telling the server about the sign-out fails.
      controller.setUser(null)
      await client.auth.signOut({ scope: 'local' })
      await controller.releaseAccount()
      setEmail(null)
    },
    async signIn(address) {
      const { error } = await client.auth.signInWithOtp({ email: address, options: { emailRedirectTo: returnTo() } })
      if (error) fail(error, 'Could not send a sign-in email. Check your email address and connection, then try again.')
    },
    async verifyCode(address, code) {
      const { error } = await client.auth.verifyOtp({ email: address, token: code, type: 'email' })
      if (error) fail({ status: error.status, message: error.message }, 'That code didn’t work. It may be mistyped or expired. Check it, or send a new code.')
    },
    async signOut() {
      controller.setUser(null)
      const { error } = await client.auth.signOut({ scope: 'local' })
      if (error) throw new Error('Could not sign out. Try again when connected.')
      setEmail(null)
    },
  }}>{children}</CloudContext.Provider>
}
