import { describe, expect, it, vi } from 'vitest'
import { emptyLearnerData, type LearnerData } from '../domain/learnerData'
import { ownCards } from '../domain/words/ownCards'
import { makeAttempt, makeSession } from '../domain/testFixtures'
import { createLocalStorageRepository } from '../data/localStorageRepository'
import { MemoryStorage } from '../data/storage'
import { mergeLearnerData } from '../data/mergeLearnerData'
import { createSyncRepository, OWNER_KEY, syncCursor, type SyncTransport } from './syncRepository'

function server() {
  const users = new Map<string, LearnerData>()
  let offline = false
  const exchange = vi.fn<SyncTransport['exchange']>(async (user, pending) => {
    if (offline) throw new Error('Network unavailable')
    const stamp = <T,>(r: T) => ({ ...r, serverReceivedAt: new Date().toISOString() })
    const remote = mergeLearnerData(users.get(user) ?? emptyLearnerData(), {
      ...pending, activeSession: null,
      attempts: pending.attempts.map(stamp), sessions: pending.sessions.map(stamp), visitRecords: pending.visitRecords.map(stamp),
      cardRecords: pending.cardRecords.map(stamp), wordReviews: pending.wordReviews.map(stamp), drillReviews: pending.drillReviews.map(stamp),
      listeningAnswers: pending.listeningAnswers.map(stamp),
    })
    users.set(user, remote)
    return remote
  })
  return { exchange, users, offline(value: boolean) { offline = value } }
}
function device(transport: SyncTransport, storage = new MemoryStorage()) {
  return { storage, ...createSyncRepository(createLocalStorageRepository(storage), transport, storage) }
}
const session = (id: string) => makeSession({ id, correctCount: 1, totalCount: 1 })
const attempt = (id: string) => makeAttempt({ id: `a-${id}`, sessionId: id, questionId: 'ch11-q001', isCorrect: true })
const active = (id: string) => ({ ...session(id), answers: {}, durationsMs: {}, currentIndex: 0 })

describe('durable sync queue', () => {
  it('combines two devices after offline quizzes, survives restart, and keeps unfinished quizzes local', async () => {
    const cloud = server()
    const laptop = device(cloud)
    const phone = device(cloud)
    laptop.setUser('learner'); phone.setUser('learner')
    await laptop.sync(); await phone.sync()
    cloud.offline(true)
    await laptop.repository.submitSession(session('laptop'), [attempt('laptop')])
    await phone.repository.submitSession(session('phone'), [attempt('phone')])
    await laptop.repository.saveActiveSession(active('unfinished-laptop'))
    await phone.repository.saveActiveSession(active('unfinished-phone'))
    await laptop.sync(); await phone.sync()
    expect(laptop.getStatus().state).toBe('error')
    cloud.offline(false)
    const restarted = device(cloud, laptop.storage)
    restarted.setUser('learner')
    await restarted.sync(); await phone.sync(); await restarted.sync()
    for (const d of [restarted, phone]) {
      const { data } = await d.repository.load()
      expect(data.sessions.map((s) => s.id).sort()).toEqual(['laptop', 'phone'])
      expect(data.attempts).toHaveLength(2)
      expect(d.getStatus()).toMatchObject({ state: 'synced', pending: 0 })
    }
    expect((await restarted.repository.load()).data.activeSession?.id).toBe('unfinished-laptop')
    expect((await phone.repository.load()).data.activeSession?.id).toBe('unfinished-phone')
    expect(cloud.users.get('learner')?.activeSession).toBeNull()
  })

  it('retries the same record safely after an upload succeeds but its response is lost', async () => {
    const cloud = server()
    let loseResponse = true
    const d = device({ async exchange(user, pending) {
      const result = await cloud.exchange(user, pending)
      if (loseResponse) { loseResponse = false; throw new Error('Response lost') }
      return result
    } })
    await d.repository.submitSession(session('one'), [attempt('one')])
    d.setUser('learner')
    await vi.waitFor(() => expect(d.getStatus().state).toBe('error'))
    await d.sync()
    expect(cloud.users.get('learner')?.attempts).toHaveLength(1)
    expect(d.getStatus().pending).toBe(0)
  })

  it('finishes syncing and says how many unreadable cloud records were skipped', async () => {
    const cloud = server()
    const d = device({ async exchange(user, pending) { return { ...(await cloud.exchange(user, pending)), skipped: 2 } } })
    await d.repository.submitSession(session('one'), [attempt('one')])
    d.setUser('learner'); await d.sync()
    expect(d.getStatus()).toMatchObject({ state: 'synced', pending: 0 })
    expect(d.getStatus().message).toMatch(/2 saved records .* skipped/)
  })

  it('never sends one learner’s records to a different account', async () => {
    const cloud = server()
    const d = device(cloud)
    d.setUser('learner-a'); await d.sync()
    await d.repository.submitSession(session('private'), [attempt('private')]); await d.sync()
    d.setUser(null); d.setUser('learner-b'); await d.sync()
    expect(d.getStatus()).toMatchObject({ state: 'error', message: expect.stringMatching(/another learner/) })
    expect(cloud.users.has('learner-b')).toBe(false)
  })

  it('ignores a response received after sign-out', async () => {
    let release!: (data: LearnerData) => void
    const d = device({ exchange: () => new Promise((resolve) => { release = resolve }) })
    d.setUser('learner')
    await vi.waitFor(() => expect(release).toBeDefined())
    d.setUser(null)
    release({ ...emptyLearnerData(), sessions: [session('late')] })
    await d.sync()
    expect((await d.repository.load()).data.sessions).toEqual([])
    expect(d.getStatus().state).toBe('signed-out')
  })

  it('does not spin when a server fails to acknowledge an uploaded record', async () => {
    const exchange = vi.fn(async () => emptyLearnerData())
    const d = device({ exchange })
    await d.repository.submitSession(session('one'), [attempt('one')])
    d.setUser('learner'); await d.sync()
    expect(d.getStatus().state).toBe('error')
    expect(exchange).toHaveBeenCalledTimes(1)
  })

  it('keeps one visit record per chapter per day, and never changes one the server already has', async () => {
    const cloud = server()
    const d = device(cloud)
    const morning = new Date('2026-11-21T01:00:00.000Z')
    await d.repository.recordChapterVisit('ch11', morning)
    await d.repository.recordChapterVisit('ch11', new Date('2026-11-21T02:00:00.000Z'))
    let { data } = await d.repository.load()
    expect(data.visitRecords).toEqual([{ id: 'visit:ch11:2026-11-21', chapterId: 'ch11', firstAt: morning.toISOString(), lastAt: '2026-11-21T02:00:00.000Z' }])
    d.setUser('learner'); await d.sync()
    await d.repository.recordChapterVisit('ch11', new Date('2026-11-21T03:00:00.000Z'))
    data = (await d.repository.load()).data
    expect(data.visitRecords).toHaveLength(1)
    expect(data.visitRecords[0].lastAt).toBe('2026-11-21T02:00:00.000Z')
    // The chapter's own "last visited" time still moves on this device.
    expect(data.chapterVisits.ch11.lastAt).toBe('2026-11-21T03:00:00.000Z')
    await d.repository.recordChapterVisit('ch11', new Date('2026-11-22T01:00:00.000Z'))
    expect((await d.repository.load()).data.visitRecords.map((v) => v.id)).toEqual(['visit:ch11:2026-11-21', 'visit:ch11:2026-11-22'])
  })

  it('asks only for records received since the newest one on this device, minus an overlap', async () => {
    const cloud = server()
    const d = device(cloud)
    d.setUser('learner'); await d.sync()
    expect(cloud.exchange.mock.lastCall?.[2]).toEqual({})
    await d.repository.submitSession(session('one'), [attempt('one')]); await d.sync()
    const { data } = await d.repository.load()
    const received = Date.parse(data.attempts[0].serverReceivedAt!)
    await d.sync()
    const since = cloud.exchange.mock.lastCall?.[2]
    expect(Date.parse(since!.attempts!)).toBe(received - 10 * 60_000)
    expect(since?.visitRecords).toBeUndefined()
  })

  it('downloads everything again when this device has nothing from the server', () => {
    expect(syncCursor({ ...emptyLearnerData(), attempts: [attempt('local-only')] })).toEqual({})
  })

  it('forgets this device after sign-out, so the next learner can use their own account', async () => {
    const cloud = server()
    const d = device(cloud)
    d.setUser('learner-a'); await d.sync()
    await d.repository.submitSession(session('private'), [attempt('private')]); await d.sync()
    await d.repository.saveActiveSession(active('unfinished'))
    await expect(d.forgetDevice()).rejects.toThrow(/Sign out/)
    d.setUser(null)
    await d.forgetDevice()
    expect((await d.repository.load()).data).toEqual(emptyLearnerData())
    expect(d.storage.getItem(OWNER_KEY)).toBeNull()
    d.setUser('learner-b'); await d.sync()
    expect(d.getStatus().state).toBe('synced')
    expect(cloud.users.get('learner-b')?.sessions).toEqual([])
    // learner-a's progress is still in their account.
    expect(cloud.users.get('learner-a')?.sessions.map((s) => s.id)).toEqual(['private'])
  })

  it('releases a deleted account: progress stays here, and the next account receives all of it', async () => {
    const cloud = server()
    const d = device(cloud)
    d.setUser('deleted'); await d.sync()
    await d.repository.submitSession(session('kept'), [attempt('kept')])
    await d.repository.recordChapterVisit('ch11', new Date('2026-12-31T01:00:00Z'))
    await d.repository.addOwnCards([{ ko: '망치', en: 'hammer', addedAt: '2026-12-31T01:00:00Z' }])
    await d.sync()
    await expect(d.releaseAccount()).rejects.toThrow(/Sign out/)
    d.setUser(null)
    await d.releaseAccount()
    const { data } = await d.repository.load()
    expect([data.sessions.length, data.attempts.length, data.visitRecords.length, data.cardRecords.length]).toEqual([1, 1, 1, 1])
    expect(d.storage.getItem(OWNER_KEY)).toBeNull()
    d.setUser('new'); await d.sync()
    expect(d.getStatus()).toMatchObject({ state: 'synced', pending: 0 })
    const stored = cloud.users.get('new')!
    expect([stored.sessions.length, stored.attempts.length, stored.visitRecords.length, stored.cardRecords.length]).toEqual([1, 1, 1, 1])
  })

  it('keeps edits made during an exchange queued for the next pass', async () => {
    const cloud = server()
    let release!: () => void
    let hold = true
    const d = device({ async exchange(user, data) {
      if (hold) { hold = false; await new Promise<void>((resolve) => { release = resolve }) }
      return cloud.exchange(user, data)
    } })
    d.setUser('learner')
    await vi.waitFor(() => expect(release).toBeDefined())
    await d.repository.submitSession(session('new'), [attempt('new')])
    release(); await d.sync()
    expect(cloud.users.get('learner')?.sessions[0].id).toBe('new')
    expect(d.getStatus().pending).toBe(0)
  })
})

it('sends flashcard and drill reviews, and keeps unfinished practice and AI chats local during a cloud exchange', async () => {
  const cloud = server()
  const d = device(cloud)
  await d.repository.load()
  const study = { ...active('study-local'), type: 'guided-study' as const }
  await d.repository.saveActiveSession(study)
  await d.repository.recordWordReview({ id: 'word-local', chapterId: 'ch11', cardId: 'ch11:개다', result: 'got-it', reviewedAt: new Date().toISOString() })
  await d.repository.recordDrillReview({ id: 'drill-local', chapterId: 'ch11', conceptId: 'grammar.eul-geyo', drillId: 'ch11-d001', chosen: '할게요', correct: true, reviewedAt: new Date().toISOString() })
  d.setUser('learner')
  await d.sync()
  const pending = cloud.exchange.mock.calls[0][1]
  expect(pending.practiceSession).toBeNull()
  expect(pending.mockSession).toBeNull()
  expect(pending.wordReviews.map((r) => r.id)).toEqual(['word-local'])
  expect(pending.drillReviews.map((r) => r.id)).toEqual(['drill-local'])
  expect(pending.wordSummaries).toEqual({})
  expect(pending.tutorSessions).toEqual([])
  expect(pending.savedCorrections).toEqual([])
  const { data } = await d.repository.load()
  expect(data.practiceSession?.id).toBe('study-local')
  expect(data.wordReviews).toHaveLength(1)
  expect(data.drillReviews).toHaveLength(1)
  expect([data.wordReviews[0], data.drillReviews[0]].every((r) => r.serverReceivedAt)).toBe(true)
  expect(d.getStatus()).toMatchObject({ state: 'synced', pending: 0 })
})

it('copies listening answers both ways, sends each once, and sends restored ones to this account', async () => {
  const cloud = server()
  const [mac, phone] = [device(cloud), device(cloud)]
  const answer = (id: string, itemId: string) => ({ id, itemId, chapterId: 'ch16', correct: true, by: 'listening' as const, answeredAt: '2027-01-01T09:00:00.000Z' })
  const ids = async (d: typeof mac) => (await d.repository.load()).data.listeningAnswers.map((a) => a.id).sort()
  mac.setUser('learner'); phone.setUser('learner')
  await mac.repository.recordListeningAnswer(answer('l1', 'ch16-l001')); await mac.sync()
  await phone.repository.recordListeningAnswer(answer('l2', 'ch16-l002')); await phone.sync(); await mac.sync()
  expect([await ids(mac), await ids(phone)]).toEqual([['l1', 'l2'], ['l1', 'l2']])
  expect(mac.getStatus()).toMatchObject({ state: 'synced', pending: 0 })
  expect(cloud.exchange.mock.calls.at(-1)![1].listeningAnswers).toEqual([])

  // A receipt inside a backup file proves nothing about this account, so the answer is sent.
  await mac.repository.restoreBackup({ ...emptyLearnerData(), listeningAnswers: [{ ...answer('l3', 'ch16-l003'), serverReceivedAt: '2026-12-01T00:00:00.000Z' }] })
  await mac.sync(); await phone.sync()
  expect(await ids(phone)).toEqual(['l1', 'l2', 'l3'])
})

describe('own flashcards', () => {
  const added = (ko: string, en: string, addedAt = '2026-12-01T03:00:00.000Z') => ({ ko, en, addedAt })
  const words = async (d: ReturnType<typeof device>) => ownCards((await d.repository.load()).data).map((c) => `${c.ko}=${c.en}`)

  it('copies cards both ways, and a card removed on one device goes from the other and stays gone', async () => {
    const cloud = server()
    const mac = device(cloud); const phone = device(cloud)
    await mac.repository.addOwnCards([added('톱', 'saw'), added('못', 'nail')])
    await phone.repository.addOwnCards([added('망치', 'hammer', '2026-12-02T03:00:00.000Z')])
    mac.setUser('learner'); await mac.sync()
    phone.setUser('learner'); await phone.sync(); await mac.sync()
    expect(await words(mac)).toEqual(['톱=saw', '못=nail', '망치=hammer'])
    expect(await words(phone)).toEqual(await words(mac))

    await phone.repository.removeOwnCard('mine:톱'); await phone.sync(); await mac.sync(); await phone.sync()
    expect(await words(mac)).toEqual(['못=nail', '망치=hammer'])
    expect(await words(phone)).toEqual(await words(mac))
    expect(mac.getStatus()).toMatchObject({ state: 'synced', pending: 0 })

    await mac.repository.addOwnCards([added('톱', 'hand saw', '2026-12-03T03:00:00.000Z')]); await mac.sync(); await phone.sync()
    expect(await words(phone)).toEqual(['못=nail', '망치=hammer', '톱=hand saw'])
  })

  it('ends with the same cards on both devices after offline changes to the same word', async () => {
    const cloud = server()
    const mac = device(cloud); const phone = device(cloud)
    await mac.repository.addOwnCards([added('톱', 'saw')])
    mac.setUser('learner'); await mac.sync(); phone.setUser('learner'); await phone.sync()
    cloud.offline(true)
    await mac.repository.removeOwnCard('mine:톱')
    await phone.repository.removeOwnCard('mine:톱')
    await phone.repository.addOwnCards([added('톱', 'hand saw', '2026-12-03T03:00:00.000Z')])
    await mac.sync(); await phone.sync()
    cloud.offline(false)
    await mac.sync(); await phone.sync(); await mac.sync()
    expect(await words(mac)).toEqual(['톱=hand saw'])
    expect(await words(phone)).toEqual(['톱=hand saw'])
  })

  it('sends records restored from another account’s backup, which already carry that account’s receipts', async () => {
    const cloud = server()
    const old = device(cloud)
    await old.repository.addOwnCards([added('톱', 'saw')])
    await old.repository.submitSession(session('quiz'), [attempt('quiz')])
    old.setUser('learner-a'); await old.sync()
    const backup = (await old.repository.load()).data
    expect(backup.attempts[0].serverReceivedAt).toBeDefined()

    const fresh = device(cloud)
    fresh.setUser('learner-b'); await fresh.sync()
    await fresh.repository.restoreBackup(backup); await fresh.sync()
    expect(cloud.users.get('learner-b')?.attempts).toHaveLength(1)
    expect(cloud.users.get('learner-b')?.sessions).toHaveLength(1)
    expect(ownCards(cloud.users.get('learner-b')!)).toHaveLength(1)
    expect(fresh.getStatus()).toMatchObject({ state: 'synced', pending: 0 })
  })
})
