import type { ReactNode } from 'react'
import { createClient } from '@supabase/supabase-js'
import type { LearnerRepository } from '../data/LearnerRepository'
import type { StorageLike } from '../data/storage'
import { CloudProvider } from './CloudProvider'
import { createSyncRepository } from './syncRepository'
import { createSupabaseTransport } from './supabaseTransport'

export function configureCloud(url: string, key: string, local: LearnerRepository, storage: StorageLike | null) {
  const client = createClient(url, key)
  const controller = createSyncRepository(local, createSupabaseTransport(client), storage)
  return { repository: controller.repository, wrap: (children: ReactNode) => <CloudProvider client={client} controller={controller}>{children}</CloudProvider> }
}
