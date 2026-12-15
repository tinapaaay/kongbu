import { describe, expect, it } from 'vitest'
import { createBackup, parseBackup } from '../data/backup'
import { createLocalStorageRepository, STORAGE_KEY } from '../data/localStorageRepository'
import { CURRENT_SCHEMA_VERSION } from '../data/migrations'
import { MemoryStorage } from '../data/storage'
import { emptyLearnerData } from './learnerData'
import { correctionFromTurn, savedCorrectionSchema, sourceIsSaved, withEdit } from './savedCorrections'
import { makeTutorSession } from './testFixtures'

const NOW = new Date('2026-12-02T09:00:00.000Z')
const LATER = new Date('2026-12-03T09:00:00.000Z')
const session = makeTutorSession()
const item = correctionFromTurn(session, 1, NOW)!
const WORDING = { corrected: '회사에서 가까운 곳이에요.', explanationEn: 'My note.' }

async function openTab(storage: MemoryStorage) {
  const repository = createLocalStorageRepository(storage)
  await repository.load()
  return repository
}

describe('a saved correction', () => {
  it('copies the wording, the explanation and where it came from', () => {
    expect(item).toEqual({
      id: 'tutor-1:1',
      chapterId: 'ch16',
      savedAt: NOW.toISOString(),
      source: { sessionId: 'tutor-1', turnIndex: 1, startedAt: session.startedAt, mode: 'roleplay' },
      ...session.turns[1].reply.correction,
    })
    expect(savedCorrectionSchema.parse(item)).toEqual(item)
  })

  it('is nothing for the opening, a turn without a correction, or a turn that does not exist', () => {
    expect(correctionFromTurn(session, 0, NOW)).toBeNull()
    expect(correctionFromTurn(session, 9, NOW)).toBeNull()
  })

  it('keeps the AI wording beside an edit, and drops the edit when the wording matches the AI again', () => {
    const edited = withEdit(item, { corrected: ' 회사 근처예요. ', explanationEn: '' }, LATER)
    expect(edited).toEqual({ ...item, edit: { corrected: '회사 근처예요.', explanationEn: '', editedAt: LATER.toISOString() } })
    expect(withEdit(edited, item, LATER)).toEqual(item)
  })
})

describe('saving corrections', () => {
  it('saves once across repeated clicks, a reload and a second tab, and keeps the first edit', async () => {
    const storage = new MemoryStorage()
    const tabA = await openTab(storage)
    const tabB = await openTab(storage)
    await Promise.all([tabA.saveCorrection(item), tabA.saveCorrection(item)])
    await tabA.editSavedCorrection(item.id, WORDING, NOW)
    // A delayed save of the same correction from a tab opened earlier, then one after a reload.
    await tabB.saveCorrection({ ...item, savedAt: LATER.toISOString() })
    const data = await (await openTab(storage)).saveCorrection(item)
    expect(data.savedCorrections).toEqual([{ ...item, edit: { ...WORDING, editedAt: NOW.toISOString() } }])
  })

  it('a late edit from another tab never brings back a removed correction', async () => {
    const storage = new MemoryStorage()
    const tabA = await openTab(storage)
    await tabA.saveCorrection(item)
    const tabB = await openTab(storage)
    await tabA.removeSavedCorrection(item.id)
    expect((await tabB.editSavedCorrection(item.id, WORDING, LATER)).savedCorrections).toEqual([])
    expect((await tabB.removeSavedCorrection(item.id)).savedCorrections).toEqual([])
  })

  it('a delayed conversation save from another tab keeps the list, and saving a conversation never adds to it', async () => {
    const storage = new MemoryStorage()
    const oldTab = await openTab(storage)
    const tab = await openTab(storage)
    expect((await tab.saveTutorSession(session)).savedCorrections).toEqual([])
    await tab.saveCorrection(item)
    const data = await oldTab.saveTutorSession({ ...session, turns: session.turns.slice(0, 2) })
    expect(data.savedCorrections).toEqual([item])
    expect(data.tutorSessions[0].turns).toHaveLength(3)
  })

  it('changes no answers, quizzes or mistakes', async () => {
    const repository = await openTab(new MemoryStorage())
    await repository.saveCorrection(item)
    const data = await repository.editSavedCorrection(item.id, WORDING, NOW)
    expect({ ...data, savedCorrections: [] }).toEqual(emptyLearnerData())
  })

  it('stays usable without its conversation', async () => {
    const storage = new MemoryStorage()
    storage.setItem(STORAGE_KEY, JSON.stringify({ ...emptyLearnerData(), savedCorrections: [item] }))
    const { data, problem } = await createLocalStorageRepository(storage).load()
    expect(problem).toBeNull()
    expect(data.savedCorrections).toEqual([item])
    expect(sourceIsSaved(item, data.tutorSessions)).toBe(false)
    expect(sourceIsSaved(item, [session])).toBe(true)
  })

  it('is in backups, with edits, and restores exactly', async () => {
    const repository = await openTab(new MemoryStorage())
    await repository.saveCorrection(item)
    const data = await repository.editSavedCorrection(item.id, WORDING, NOW)
    const backup = parseBackup(createBackup(data, NOW))
    expect(backup).toMatchObject({ ok: true, summary: { savedCorrections: 1 } })
    const restored = await (await openTab(new MemoryStorage())).replaceAll(backup.ok ? backup.data : emptyLearnerData())
    expect(restored).toEqual(data)
    expect(restored.schemaVersion).toBe(CURRENT_SCHEMA_VERSION)
  })
})
