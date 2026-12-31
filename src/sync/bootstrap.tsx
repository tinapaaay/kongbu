import type { ReactNode } from 'react'
import { createClient } from '@supabase/supabase-js'
import type { LearnerRepository } from '../data/LearnerRepository'
import type { StorageLike } from '../data/storage'
import { linkProblem } from './authMessages'
import { CloudProvider } from './CloudProvider'
import { createSyncRepository } from './syncRepository'
import { createSupabaseTransport } from './supabaseTransport'

export function configureCloud(url: string, key: string, local: LearnerRepository, storage: StorageLike | null, options: { emailCodes?: boolean; signUp?: boolean; google?: boolean } = {}) {
  // Read before createClient, which looks for sign-in details in the address itself.
  const problem = linkProblem(window.location.hash)
  const openedFromLink = problem !== null || window.location.hash.includes('access_token=')
  if (problem) window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
  const client = createClient(url, key)
  const controller = createSyncRepository(local, createSupabaseTransport(client), storage)
  return { repository: controller.repository, wrap: (children: ReactNode) => <CloudProvider client={client} controller={controller} {...options} linkProblem={problem} openedFromLink={openedFromLink}>{children}</CloudProvider> }
}
