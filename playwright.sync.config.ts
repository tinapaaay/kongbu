import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/sync', fullyParallel: false,
  // Same as playwright.config.ts: the service worker is off so it can't answer requests these tests mock.
  use: { baseURL: 'http://localhost:4175', trace: 'retain-on-failure', serviceWorkers: 'block' },
  webServer: {
    // The published app has sync turned on, which makes the first download bigger, so its size is checked here too.
    command: 'npm run build && npm run check:content-split && npx vite preview --port 4175 --strictPort',
    url: 'http://localhost:4175', timeout: 120_000,
    env: { VITE_SUPABASE_URL: 'https://kongbu-test.supabase.co', VITE_SUPABASE_ANON_KEY: 'sb_publishable_kongbu_test_public_key', VITE_SUPABASE_SIGN_UP: 'true', VITE_SUPABASE_GOOGLE: 'true' },
  },
  projects: [
    { name: 'chrome-desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'safari-desktop', use: { ...devices['Desktop Safari'] } },
    { name: 'safari-iphone', use: { ...devices['iPhone 13'] } },
  ],
})
