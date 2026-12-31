import { cleanup, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { makeAttempt } from '../../domain/testFixtures'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'

const download = vi.hoisted(() => vi.fn())
vi.mock('../../data/download', () => ({ downloadTextFile: download }))

const answered = { attempts: [makeAttempt({ questionId: 'ch11-q001', isCorrect: true })] }

async function renderDashboard(storage = storageWith({})) {
  renderApp('/', { storage })
  await screen.findByRole('heading', { level: 1, name: "오늘의 공부 Today's study" })
  return storage
}

describe('Dashboard backup reminder (issue #25)', () => {
  afterEach(() => download.mockClear())

  it('is not shown to a new learner with nothing to lose', async () => {
    await renderDashboard()
    expect(screen.queryByRole('region', { name: 'Back up your progress' })).not.toBeInTheDocument()
  })

  it('is not shown right after a recent backup', async () => {
    await renderDashboard(storageWith({ ...answered, lastBackupAt: new Date().toISOString() }))
    expect(screen.queryByRole('region', { name: 'Back up your progress' })).not.toBeInTheDocument()
  })

  it('appears with real progress and no backup, and downloads one in a tap', async () => {
    const storage = await renderDashboard(storageWith(answered))
    const box = screen.getByRole('region', { name: 'Back up your progress' })
    expect(box).toHaveTextContent("You haven't downloaded a backup yet.")
    await userEvent.click(within(box).getByRole('button', { name: 'Download backup' }))
    expect(download).toHaveBeenCalledOnce()
    expect(download.mock.calls[0][0]).toMatch(/^kongbu-backup-\d{4}-\d{2}-\d{2}\.json$/)
    expect(readSaved(storage).lastBackupAt).not.toBeNull()
    expect(await screen.findByRole('status')).toHaveTextContent('Backup downloaded')
    expect(screen.queryByRole('region', { name: 'Back up your progress' })).not.toBeInTheDocument()
  })

  it('says how old the last backup is', async () => {
    const tenDaysAgo = new Date(Date.now() - 10 * 86_400_000).toISOString()
    await renderDashboard(storageWith({ ...answered, lastBackupAt: tenDaysAgo }))
    expect(screen.getByRole('region', { name: 'Back up your progress' })).toHaveTextContent('Your last backup was 10 days ago.')
  })

  it('"Remind me later" hides it for 3 days, saved, without making a backup', async () => {
    const storage = await renderDashboard(storageWith(answered))
    await userEvent.click(screen.getByRole('button', { name: 'Remind me later' }))
    expect(await screen.findByRole('status')).toHaveTextContent('I’ll remind you in 3 days')
    const saved = readSaved(storage)
    expect(saved.lastBackupAt).toBeNull()
    const days = (new Date(saved.backupReminderSnoozedUntil!).getTime() - Date.now()) / 86_400_000
    expect(days).toBeGreaterThan(2.9)
    expect(days).toBeLessThanOrEqual(3)
    expect(saved.schemaVersion).toBe(14)

    cleanup()
    await renderDashboard(storage)
    expect(screen.queryByRole('region', { name: 'Back up your progress' })).not.toBeInTheDocument()
    expect(download).not.toHaveBeenCalled()
  })
})
