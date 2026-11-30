import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { requestTutor } from '../../tutor/client'
import { renderApp } from '../../test/renderApp'
import { readSaved } from '../../test/seed'
import { MemoryStorage } from '../../data/storage'

vi.mock('../../tutor/client', () => ({ requestTutor: vi.fn() }))
beforeEach(() => vi.mocked(requestTutor).mockReset())
// Release settled mock promises after each rendered conversation.
afterEach(() => { vi.mocked(requestTutor).mockReset(); vi.unstubAllEnvs(); sessionStorage.clear() })
const opening = { replyKo: '어서 오세요. 어떤 집을 찾으세요?', explanationEn: null, correction: null }

describe('AI grammar and role-play', () => {
  it('grounds role-play in Chapter 16, stops at eight learner replies, and restores real correction counts', async () => {
    const storage = new MemoryStorage()
    const user = userEvent.setup()
    const view = renderApp('/learn/16/tutor', { storage })
    vi.mocked(requestTutor).mockResolvedValue(opening)
    await screen.findByRole('heading', { name: 'AI grammar & role-play' })
    await user.selectOptions(screen.getByLabelText('Practice mode'), 'roleplay')
    expect(screen.getByLabelText('Tutor’s role')).toHaveValue('부동산 직원')
    await user.click(screen.getByRole('button', { name: 'Start AI practice' }))
    await screen.findByText(opening.replyKo)
    expect(vi.mocked(requestTutor).mock.calls[0][0]).toMatchObject({ settings: { mode: 'roleplay' }, context: { chapterNumber: 16 } })
    for (let i = 0; i < 8; i++) {
      vi.mocked(requestTutor).mockResolvedValue({ ...opening, replyKo: i === 7 ? '수고하셨어요!' : '보증금은 얼마까지 괜찮으세요?', correction: i < 2 ? { original: '회사 가까워요', corrected: '회사에서 가까워요.', explanationEn: 'Use the reference-location particle.', conceptId: 'other', pattern: 'Location particle' } : null })
      await user.click(screen.getByLabelText('Your reply in Korean'))
      await user.paste('회사 가까워요.')
      await user.click(screen.getByRole('button', { name: 'Send reply' }))
      await screen.findByText(`${i + 1} of 8 learner replies`, { exact: false })
    }
    expect(screen.queryByLabelText('Your reply in Korean')).not.toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Session summary' })).toHaveTextContent('Location particle · 2 times')
    expect(requestTutor).toHaveBeenCalledTimes(9)
    expect(readSaved(storage).sessions).toEqual([])
    expect(readSaved(storage).attempts).toEqual([])
    view.unmount()
    renderApp('/learn/16/tutor', { storage })
    expect(await screen.findByRole('region', { name: 'Session summary' })).toHaveTextContent('Location particle · 2 times')
  }, 15_000)

  it('keeps an unsent reply and does not add a turn when the backend fails', async () => {
    const user = userEvent.setup()
    const storage = new MemoryStorage()
    renderApp('/learn/16/tutor', { storage })
    vi.mocked(requestTutor).mockResolvedValue(opening)
    await user.click(await screen.findByRole('button', { name: 'Start AI practice' }))
    await screen.findByText(opening.replyKo)
    vi.mocked(requestTutor).mockImplementation(async () => { throw new Error('The local backend is unavailable.') })
    await user.type(screen.getByLabelText('Your reply in Korean'), '저렴한 원룸을 찾고 있어요.')
    await user.click(screen.getByRole('button', { name: 'Send reply' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('backend is unavailable')
    expect(screen.getByLabelText('Your reply in Korean')).toHaveValue('저렴한 원룸을 찾고 있어요.')
    expect(readSaved(storage).tutorSessions[0].turns).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Send reply' })).toBeEnabled()
  })

  it('asks for a private code on the hosted site and keeps it out of saved progress', async () => {
    vi.stubEnv('VITE_TUTOR_API_URL', 'https://tutor.example/api/tutor')
    const storage = new MemoryStorage()
    const user = userEvent.setup()
    renderApp('/learn/16/tutor', { storage })
    vi.mocked(requestTutor).mockResolvedValue(opening)
    const start = await screen.findByRole('button', { name: 'Start AI practice' })
    expect(start).toBeDisabled()
    await user.type(screen.getByLabelText('Private tutor code'), 'personal-test-code')
    await user.click(start)
    await screen.findByText(opening.replyKo)
    expect(vi.mocked(requestTutor).mock.calls[0][2]).toBe('personal-test-code')
    expect(JSON.stringify(readSaved(storage))).not.toContain('personal-test-code')
    expect(sessionStorage.getItem('kongbu:tutor-access-code')).toBe('personal-test-code')
  })

})
