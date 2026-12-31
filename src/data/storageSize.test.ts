import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { emptyLearnerData } from '../domain/learnerData'
import { renderApp } from '../test/renderApp'
import { storageWith } from '../test/seed'
import { formatBytes, savedSizeBytes, STORAGE_BUDGET_BYTES, storageLevel } from './storageSize'

describe('storage size', () => {
  it('counts two bytes per character, as localStorage does', () => {
    const data = emptyLearnerData()
    expect(savedSizeBytes(data)).toBe(JSON.stringify(data).length * 2)
  })

  it('warns from 70% and calls it nearly full from 90%', () => {
    expect(storageLevel(0.69 * STORAGE_BUDGET_BYTES)).toBe('ok')
    expect(storageLevel(0.7 * STORAGE_BUDGET_BYTES)).toBe('high')
    expect(storageLevel(0.9 * STORAGE_BUDGET_BYTES)).toBe('nearly-full')
  })

  it('writes sizes short', () => {
    expect(formatBytes(300)).toBe('1 KB')
    expect(formatBytes(48 * 1024)).toBe('48 KB')
    expect(formatBytes(STORAGE_BUDGET_BYTES)).toBe('5.0 MB')
  })
})

describe('storage use in Settings', () => {
  it('says nothing while there is plenty of room', async () => {
    renderApp('/settings')
    await screen.findByRole('heading', { name: 'Download backup' })
    expect(screen.queryByText(/Saved progress uses/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Storage is/)).not.toBeInTheDocument()
  })

  it('asks for a backup when storage is nearly full', async () => {
    // About 4.6 MB of saved progress (one very long summary key stands in for years of answers).
    const filler = 'x'.repeat(2_400_000)
    const summary = { chapterId: 'ch11' as const, box: 1, reviewCount: 1, lastReviewedAt: '2026-11-20T03:00:00.000Z' }
    renderApp('/settings', { storage: storageWith({ wordSummaries: { [filler]: summary } }) })
    const warning = (await screen.findByText('Storage is nearly full.')).closest('p')!
    expect(warning).toHaveAttribute('role', 'alert')
    expect(warning).toHaveTextContent(/Storage is nearly full\..*Download a backup now/)
  })
})
