import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

// Self-hosted fonts, so text looks right even without internet access.
// Korean uses system fonts: Apple SD Gothic Neo (Mac, iPhone), Malgun Gothic (Windows), Noto Sans CJK (Android).
import '@fontsource/titillium-web/700.css'
import '@fontsource/titillium-web/900.css'

import './styles/tokens.css'
import './styles/global.css'
import { AppRoutes } from './app/AppRoutes'
import { ServiceWorkerUpdates } from './app/ServiceWorkerUpdates'
import { LearnerDataProvider } from './data/LearnerDataProvider'
import { createLocalStorageRepository } from './data/localStorageRepository'
import { getBrowserStorage } from './data/storage'

const storage = getBrowserStorage()
const local = createLocalStorageRepository(storage)
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
async function start() {
  const cloud = url && key ? await import('./sync/bootstrap') : null
  const configured = cloud?.configureCloud(url, key, local, storage, {
    emailCodes: import.meta.env.VITE_SUPABASE_EMAIL_CODES === 'true',
    signUp: import.meta.env.VITE_SUPABASE_SIGN_UP === 'true',
    google: import.meta.env.VITE_SUPABASE_GOOGLE === 'true',
  })
  const app = (
    <LearnerDataProvider repository={configured?.repository ?? local}>
      <ServiceWorkerUpdates />
      <AppRoutes />
    </LearnerDataProvider>
  )
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'}>
        {configured ? configured.wrap(app) : app}
      </BrowserRouter>
    </StrictMode>,
  )
}
void start()
