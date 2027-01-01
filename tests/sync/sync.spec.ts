import { expect, test, type BrowserContext } from '@playwright/test'
import { submitQuiz } from '../e2e/helpers.ts'

const USER = '00000000-0000-0000-0000-000000000001'
const user = { id: USER, aud: 'authenticated', role: 'authenticated', email: 'learner@example.test', created_at: '2026-11-21T00:00:00Z' }

test('two devices converge after offline work, reload and a lost upload response', async ({ browser }, testInfo) => {
  test.setTimeout(60_000)
  const disconnected = new Set<BrowserContext>()
  const rows = new Map<string, Map<string, object>>()
  let loseResponse = false
  let duplicateUploads = 0
  async function mock(context: BrowserContext) {
    await context.addInitScript(({ user }) => {
      localStorage.setItem('sb-kongbu-test-auth-token', JSON.stringify({
        access_token: 'test-access-token', refresh_token: 'test-refresh-token', token_type: 'bearer',
        expires_at: Math.floor(Date.now() / 1000) + 3600, expires_in: 3600, user,
      }))
    }, { user })
    await context.route('https://kongbu-test.supabase.co/**', async (route) => {
      if (disconnected.has(context)) { await route.abort(); return }
      const request = route.request()
      const url = new URL(request.url())
      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': '*', 'content-type': 'application/json' }
      if (request.method() === 'OPTIONS') { await route.fulfill({ status: 200, headers }); return }
      if (url.pathname.startsWith('/auth/')) { await route.fulfill({ json: user, headers }); return }
      const table = url.pathname.split('/').pop()!
      const records = rows.get(table) ?? new Map<string, object>()
      rows.set(table, records)
      if (request.method() === 'POST') {
        for (const row of request.postDataJSON()) {
          if (records.has(row.id)) duplicateUploads++
          else records.set(row.id, { ...row, received_at: new Date().toISOString().replace('Z', '+00:00') })
        }
        if (loseResponse) { loseResponse = false; await route.abort(); return }
        await route.fulfill({ status: 201, body: '', headers }); return
      }
      const range = request.headers().range ?? `${url.searchParams.get('offset') ?? 0}-${Number(url.searchParams.get('offset') ?? 0) + Number(url.searchParams.get('limit') ?? 500) - 1}`
      const [from, to] = range.split('-').map(Number)
      const data = [...records.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(from, to + 1).map(([, row]) => row)
      await route.fulfill({ json: data, headers })
    })
  }
  const laptop = await browser.newContext()
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 } })
  await mock(laptop); await mock(phone)
  const a = await laptop.newPage(); const b = await phone.newPage()
  try {
    await a.goto('/settings'); await b.goto('/settings')
    for (const page of [a, b]) await expect(page.getByText('Chapter quizzes, answers, visits, flashcards, reviews, and listening synced.')).toBeVisible()
    for (const page of [a, b]) {
      await page.getByRole('link', { name: /^(Dashboard|Home)$/ }).click()
      await page.waitForLoadState('networkidle')
    }
    disconnected.add(laptop); disconnected.add(phone)
    await laptop.setOffline(true); await phone.setOffline(true)
    for (const page of [a, b]) {
      await page.getByRole('link', { name: 'Open Chapter 1', exact: true }).click()
      await page.getByRole('button', { name: /Start practice exam|Take another practice exam/ }).first().click()
      await submitQuiz(page)
    }
    for (const page of [a, b]) {
      await page.getByRole('link', { name: 'Back to chapter' }).click()
      await page.getByRole('button', { name: /Start practice exam|Take another practice exam/ }).first().click()
    }
    const activeA = await a.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!).activeSession.id)
    const activeB = await b.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!).activeSession.id)
    for (const page of [a, b]) {
      await page.getByRole('button', { name: 'Exit quiz' }).click()
      await page.getByRole('dialog').getByRole('button', { name: 'Save and leave' }).click()
      await page.getByRole('link', { name: 'Settings', exact: true }).click()
    }
    await expect(a.getByRole('status').filter({ hasText: 'Offline' }).first()).toBeVisible()
    // An upload reaches the server, but its response is lost. The next pass must be idempotent.
    loseResponse = true
    disconnected.delete(laptop)
    await laptop.setOffline(false)
    await expect(a.getByRole('status').filter({ hasText: 'Could not send progress' })).toBeVisible({ timeout: 20_000 })
    await a.reload()
    await expect(a.getByText('Chapter quizzes, answers, visits, flashcards, reviews, and listening synced.')).toBeVisible()
    disconnected.delete(phone)
    await phone.setOffline(false)
    await expect(b.getByText('Chapter quizzes, answers, visits, flashcards, reviews, and listening synced.')).toBeVisible()
    await a.getByRole('button', { name: 'Sync now', exact: true }).click()
    await expect(a.getByText('Chapter quizzes, answers, visits, flashcards, reviews, and listening synced.')).toBeVisible()
    for (const [page, active] of [[a, activeA], [b, activeB]] as const) {
      await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!).sessions.length)).toBe(2)
      const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!))
      expect(saved.attempts).toHaveLength(20)
      expect(saved.activeSession.id).toBe(active)
    }
    expect(rows.get('learner_quizzes')?.size).toBe(2)
    expect(rows.get('learner_attempts')?.size).toBe(20)
    expect(duplicateUploads).toBeGreaterThan(0)
    // Own flashcards: added on the laptop, seen on the phone, removed there, and gone from the laptop.
    await a.goto('/practice/cards'); await b.goto('/practice/cards')
    await a.getByLabel('Flashcard file').setInputFiles({ name: 'work.csv', mimeType: 'text/csv', buffer: Buffer.from('korean,english\n연장,tool\n망치,hammer\n') })
    await a.getByRole('button', { name: 'Add 2 cards' }).click()
    await expect.poll(() => rows.get('learner_cards')?.size).toBe(2)
    const refresh = (page: typeof a) => page.evaluate(() => window.dispatchEvent(new Event('focus')))
    await refresh(b)
    await b.getByRole('button', { name: 'Remove 연장' }).click()
    await b.getByRole('dialog').getByRole('button', { name: 'Remove', exact: true }).click()
    await expect.poll(() => rows.get('learner_cards')?.size).toBe(3)
    await refresh(a)
    for (const page of [a, b]) {
      await expect(page.getByRole('heading', { name: '1 card', exact: true })).toBeVisible()
      await expect(page.getByRole('button', { name: 'Remove 망치' })).toBeVisible()
    }
    // Listening: answered on the laptop, then on the phone too.
    await a.goto('/learn/16/listening')
    await a.getByRole('button', { name: 'Read the script instead' }).click()
    await a.locator('fieldset label').first().click()
    await a.getByRole('button', { name: 'Submit answer' }).click()
    await expect.poll(() => rows.get('learner_listening')?.size).toBe(1)
    await refresh(b)
    await expect.poll(() => b.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!).listeningAnswers.length)).toBe(1)
    await a.goto('/settings'); await b.goto('/settings')
    await a.screenshot({ path: testInfo.outputPath('sync-desktop.png'), fullPage: true })
    await b.screenshot({ path: testInfo.outputPath('sync-mobile.png'), fullPage: true })
  } finally { await laptop.close(); await phone.close() }
})

test('a password set after an emailed link signs in on a second device', async ({ browser }) => {
  let saved: string | null = null
  const session = { access_token: 'e30.eyJzdWIiOiJ4In0.x', refresh_token: 'refresh', token_type: 'bearer', expires_in: 3600, user }
  async function open(context: BrowserContext, address: string) {
    await context.route('https://kongbu-test.supabase.co/**', async (route) => {
      const request = route.request()
      const url = new URL(request.url())
      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'content-type': 'application/json' }
      if (request.method() === 'OPTIONS') return route.fulfill({ status: 200, headers })
      if (url.pathname.endsWith('/token')) {
        if (request.postDataJSON().password !== saved) return route.fulfill({ status: 400, json: { code: 'invalid_credentials', error_code: 'invalid_credentials', msg: 'Invalid login credentials' }, headers })
        return route.fulfill({ json: session, headers })
      }
      if (url.pathname.endsWith('/user')) {
        if (request.method() === 'PUT') saved = request.postDataJSON().password
        return route.fulfill({ json: user, headers })
      }
      return request.method() === 'POST' ? route.fulfill({ status: 201, body: '', headers }) : route.fulfill({ json: [], headers })
    })
    const page = await context.newPage()
    await page.goto(address)
    return page
  }
  const laptop = await browser.newContext()
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 } })
  try {
    const expired = await open(laptop, '/settings#error=access_denied&error_code=otp_expired')
    await expect(expired.getByRole('alert')).toContainText('expired or was already used')
    await expect(expired).toHaveURL(/\/settings$/)
    await expired.close()
    const expires = Math.floor(Date.now() / 1000) + 3600
    const a = await open(laptop, `/settings#access_token=${session.access_token}&refresh_token=refresh&expires_in=3600&expires_at=${expires}&token_type=bearer&type=magiclink`)
    await expect(a.getByText('Signed in as learner@example.test')).toBeVisible()
    await a.getByRole('button', { name: 'Set or change password' }).click()
    await a.getByLabel('New password', { exact: true }).fill('made up words')
    await a.getByLabel('New password again').fill('made up words')
    await a.getByRole('button', { name: 'Save password' }).click()
    await expect(a.getByText(/Password saved/)).toBeVisible()

    const b = await open(phone, '/settings')
    await b.getByLabel('Email address').fill('learner@example.test')
    await b.getByLabel('Password', { exact: true }).fill('wrong words')
    await b.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(b.getByRole('alert')).toContainText('didn’t match')
    await b.getByLabel('Password', { exact: true }).fill('made up words')
    await b.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(b.getByText('Signed in as learner@example.test')).toBeVisible()
  } finally { await laptop.close(); await phone.close() }
})

test('a new learner creates an account, signs in and deletes it, keeping progress on the device', async ({ page }, testInfo) => {
  const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'content-type': 'application/json' }
  let password: string | null = null
  let deleted = 0
  const session = { access_token: 'e30.eyJzdWIiOiJ4In0.x', refresh_token: 'refresh', token_type: 'bearer', expires_in: 3600, user }
  await page.route('https://kongbu-test.supabase.co/**', async (route) => {
    const request = route.request()
    const { pathname } = new URL(request.url())
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 200, headers })
    if (pathname.endsWith('/signup')) {
      password = request.postDataJSON().password
      return route.fulfill({ json: { ...user, identities: [] }, headers })
    }
    if (pathname.endsWith('/token')) {
      if (request.postDataJSON().password !== password) return route.fulfill({ status: 400, json: { code: 'invalid_credentials' }, headers })
      return route.fulfill({ json: session, headers })
    }
    if (pathname.endsWith('/rpc/delete_my_account')) { deleted++; return route.fulfill({ status: 204, headers }) }
    if (pathname.startsWith('/auth/')) return route.fulfill({ json: user, headers })
    return request.method() === 'POST' ? route.fulfill({ status: 201, body: '', headers }) : route.fulfill({ json: [], headers })
  })
  await page.goto('/learn/11')
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data') ?? 'null')?.visitRecords.length)).toBe(1)
  await page.getByRole('link', { name: 'Sign in', exact: true }).click()
  await expect(page).toHaveURL(/\/account$/)
  await expect(page.getByRole('button', { name: 'Continue with Google' })).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('account-signed-out.png'), fullPage: true })
  await page.getByRole('button', { name: 'Create an account' }).click()
  await page.getByLabel('Email address').fill('learner@example.test')
  await page.getByLabel('New password').fill('made up words')
  await page.screenshot({ path: testInfo.outputPath('account-create.png'), fullPage: true })
  await page.getByRole('button', { name: 'Create account' }).click()
  await expect(page.getByText(/If you already have an account, sign in instead/)).toBeVisible()
  await page.getByLabel('Password', { exact: true }).fill('made up words')
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await expect(page.getByText('Signed in as learner@example.test')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Account', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Delete account' }).click()
  await page.screenshot({ path: testInfo.outputPath('account-delete.png'), fullPage: true })
  expect(deleted).toBe(0)
  await page.getByRole('button', { name: 'Delete account for good' }).click()
  await expect(page.getByText(/Account deleted, with everything synced to it/)).toBeVisible()
  expect(deleted).toBe(1)
  await expect(page.getByRole('link', { name: 'Sign in', exact: true })).toBeVisible()
  const left = await page.evaluate(() => ({
    owner: localStorage.getItem('kongbu:sync-owner'), token: localStorage.getItem('sb-kongbu-test-auth-token'),
    visits: JSON.parse(localStorage.getItem('hangul-lab:learner-data')!).visitRecords,
  }))
  expect(left).toMatchObject({ owner: null, token: null })
  expect(left.visits).toHaveLength(1)
  expect(left.visits[0].serverReceivedAt).toBeUndefined()
})
