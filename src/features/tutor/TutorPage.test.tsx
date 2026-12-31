import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { requestTutor } from '../../tutor/client'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'
import { makeTutorSession } from '../../domain/testFixtures'
import { loadChapterContent } from '../../content'
import { installFakeSpeech, removeFakeSpeech } from '../../test/fakeSpeech'
import { MemoryStorage } from '../../data/storage'

vi.mock('../../tutor/client', () => ({ requestTutor: vi.fn() }))
beforeEach(() => vi.mocked(requestTutor).mockReset())
// Release settled mock promises after each rendered conversation.
afterEach(() => { vi.mocked(requestTutor).mockReset(); vi.unstubAllEnvs(); sessionStorage.clear(); removeFakeSpeech() })
const opening = { replyKo: '어서 오세요. 어떤 집을 찾으세요?', explanationEn: null, correction: null }

describe('AI grammar and role-play', () => {
  it('grounds role-play in Chapter 16, stops at eight learner replies, and restores real correction counts', async () => {
    const storage = new MemoryStorage()
    const user = userEvent.setup()
    const view = renderApp('/learn/16/tutor', { storage })
    vi.mocked(requestTutor).mockResolvedValue(opening)
    await screen.findByRole('heading', { name: 'AI 문법과 역할극 AI grammar & role-play' })
    await user.selectOptions(screen.getByLabelText('Practice mode'), 'roleplay')
    expect(screen.getByLabelText('Tutor’s role')).toHaveValue('부동산 직원')
    await user.click(screen.getByRole('button', { name: 'Start AI practice' }))
    await screen.findByText(opening.replyKo)
    expect(vi.mocked(requestTutor).mock.calls[0][0]).toMatchObject({ settings: { mode: 'roleplay' }, context: { chapterNumber: 16 } })
    const grammar = vi.mocked(requestTutor).mock.calls[0][0].context.grammar
    expect(grammar).toEqual((await loadChapterContent('ch16')).lesson!.grammar.map((g) => ({ id: g.conceptId, pattern: g.pattern, meaning: g.meaningEn, explanation: g.explanationEn, rules: g.rules, notes: g.notes })))
    for (let i = 0; i < 8; i++) {
      vi.mocked(requestTutor).mockResolvedValue({ ...opening, replyKo: i === 7 ? '수고하셨어요!' : '보증금은 얼마까지 괜찮으세요?', correction: i < 2 ? { original: '회사 가까워요', corrected: '회사에서 가까워요.', explanationEn: 'Use the reference-location particle.', conceptId: 'other', pattern: 'Location particle' } : null })
      await user.click(screen.getByLabelText('Your reply in Korean'))
      await user.paste('회사 가까워요.')
      await user.click(screen.getByRole('button', { name: 'Send reply' }))
      await screen.findByText(`${i + 1} of 8 replies`, { exact: false })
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

  it('offers a ready-made role-play that shows its situation and fills the settings, without calling the AI', async () => {
    const user = userEvent.setup()
    renderApp('/learn/18/tutor', { storage: new MemoryStorage() })
    await screen.findByRole('heading', { name: 'AI 문법과 역할극 AI grammar & role-play' })
    await user.selectOptions(screen.getByLabelText('Practice mode'), 'roleplay')
    const scenario = screen.getByLabelText('Scenario')
    expect(scenario).toHaveValue('ch18-r01')
    expect(scenario).toHaveAccessibleDescription(/photography club/)
    expect(screen.getByLabelText('Tutor’s role')).toHaveValue('사진 동호회 회원')
    expect((screen.getByLabelText('Your role and goal') as HTMLTextAreaElement).value).toContain('사진 동호회')
    expect(screen.getByLabelText('Grammar focus')).toHaveValue('-(으)ㄹ까요?')
    expect(requestTutor).not.toHaveBeenCalled()

    // Your own role and goal still work, and are what Start sends.
    await user.selectOptions(scenario, 'custom')
    await user.clear(screen.getByLabelText('Tutor’s role'))
    await user.type(screen.getByLabelText('Tutor’s role'), '카페 직원')
    expect(screen.getByLabelText('Scenario')).toHaveValue('custom')
    expect(requestTutor).not.toHaveBeenCalled()
    vi.mocked(requestTutor).mockResolvedValue(opening)
    await user.click(screen.getByRole('button', { name: 'Start AI practice' }))
    await screen.findByText(opening.replyKo)
    expect(vi.mocked(requestTutor).mock.calls[0][0]).toMatchObject({
      settings: { mode: 'roleplay', agentRole: '카페 직원', focus: '-(으)ㄹ까요?' },
      context: { chapterNumber: 18 },
    })
  })

  it('keeps a saved session’s own settings when a new scenario is chosen', async () => {
    const user = userEvent.setup()
    const storage = new MemoryStorage()
    const view = renderApp('/learn/18/tutor', { storage })
    await screen.findByRole('heading', { name: 'AI 문법과 역할극 AI grammar & role-play' })
    await user.selectOptions(screen.getByLabelText('Practice mode'), 'roleplay')
    vi.mocked(requestTutor).mockResolvedValue(opening)
    await user.click(screen.getByRole('button', { name: 'Start AI practice' }))
    await screen.findByText(opening.replyKo)
    const before = readSaved(storage).tutorSessions[0]
    view.unmount()
    renderApp('/learn/18/tutor', { storage })
    await user.selectOptions(await screen.findByLabelText('Saved sessions'), '')
    await user.selectOptions(screen.getByLabelText('Practice mode'), 'roleplay')
    await user.selectOptions(screen.getByLabelText('Scenario'), 'custom')
    await user.type(screen.getByLabelText('Tutor’s role'), '!')
    expect(readSaved(storage).tutorSessions).toEqual([before])
    expect(requestTutor).toHaveBeenCalledTimes(1)
  })

  it('reads as a chat: Enter sends, Shift+Enter adds a line, and a correction sits under your own message', async () => {
    const user = userEvent.setup()
    const storage = new MemoryStorage()
    renderApp('/learn/16/tutor', { storage })
    vi.mocked(requestTutor).mockResolvedValue(opening)
    await user.click(await screen.findByRole('button', { name: 'Start AI practice' }))
    await screen.findByText(opening.replyKo)

    vi.mocked(requestTutor).mockResolvedValue({
      replyKo: '회사에서 가까운 원룸이 있어요.',
      explanationEn: 'Use 에서 to say near a place.',
      correction: { original: '회사 가까워요', corrected: '회사에서 가까워요.', explanationEn: 'Use the reference-location particle.', conceptId: 'other', pattern: 'Location particle' },
    })
    const box = screen.getByLabelText('Your reply in Korean')
    await user.type(box, '회사 가까워요.{Shift>}{Enter}{/Shift}원룸 있어요?')
    expect(requestTutor).toHaveBeenCalledTimes(1)
    expect(box).toHaveValue('회사 가까워요.\n원룸 있어요?')
    await user.keyboard('{Enter}')
    await screen.findByText('1 of 8 replies')
    expect(requestTutor).toHaveBeenCalledTimes(2)
    // Your reply's time is saved for the Dashboard's study days; the opening has none, and none is sent to the tutor.
    const saved = readSaved(storage).tutorSessions[0].turns
    expect(saved[0].at).toBeUndefined()
    expect(saved[1].at).toMatch(/^\d{4}-\d\d-\d\dT/)
    const third = vi.mocked(requestTutor).mockResolvedValue(opening)
    await user.type(box, '네{Enter}')
    await screen.findByText('2 of 8 replies')
    expect(JSON.stringify(third.mock.calls.at(-1)![0].turns)).not.toContain('"at"')

    // The correction hangs under the learner's message, not inside the tutor's reply.
    const mine = screen.getByRole('region', { name: 'Your reply 1' })
    const row = mine.closest('li')!
    expect(row).toHaveTextContent('Better: 회사에서 가까워요.')
    expect(screen.getByRole('region', { name: 'Tutor reply 2' })).not.toHaveTextContent('Better:')
    expect(screen.getByRole('region', { name: 'Tutor reply 2' })).toHaveTextContent('Use 에서 to say near a place.')
  })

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
    // The bubble shown while sending is gone, and the text is back in the box to try again.
    expect(screen.queryByRole('region', { name: 'Your reply, sending' })).not.toBeInTheDocument()
    expect(screen.getByLabelText('Your reply in Korean')).toHaveValue('저렴한 원룸을 찾고 있어요.')
    expect(readSaved(storage).tutorSessions[0].turns).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Send reply' })).toBeEnabled()
  })

  it('reuses the request ID after a lost reply and changes it when the message changes', async () => {
    const user = userEvent.setup()
    renderApp('/learn/16/tutor', { storage: new MemoryStorage() })
    vi.mocked(requestTutor).mockRejectedValueOnce(new Error('Connection lost')).mockResolvedValue(opening)
    const start = await screen.findByRole('button', { name: 'Start AI practice' })
    expect(screen.getByText(/A full eight-reply session uses nine requests/)).toBeInTheDocument()
    await user.click(start)
    await screen.findByRole('alert')
    const firstId = vi.mocked(requestTutor).mock.calls[0][3]
    await user.click(start)
    await screen.findByText(opening.replyKo)
    expect(vi.mocked(requestTutor).mock.calls[1][3]).toBe(firstId)
    vi.mocked(requestTutor).mockRejectedValue(new Error('Connection lost'))
    await user.type(screen.getByLabelText('Your reply in Korean'), '안녕하세요.')
    await user.click(screen.getByRole('button', { name: 'Send reply' }))
    await screen.findByRole('alert')
    const nextId = vi.mocked(requestTutor).mock.calls[2][3]
    expect(nextId).not.toBe(firstId)
    await user.type(screen.getByLabelText('Your reply in Korean'), ' 집을 찾고 있어요.')
    await user.click(screen.getByRole('button', { name: 'Send reply' }))
    await screen.findByRole('alert')
    expect(vi.mocked(requestTutor).mock.calls[3][3]).not.toBe(nextId)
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


  it('saves a correction only when asked, once, from the message or the summary', async () => {
    const user = userEvent.setup()
    const [opening, general, grammar] = makeTutorSession().turns
    // Eight replies: the same general mistake in turns 1 to 7, then a grammar one. The summary's example is turn 7.
    const session = makeTutorSession({ turns: [opening, ...Array.from({ length: 7 }, () => general), grammar] })
    const storage = storageWith({ tutorSessions: [session] })
    const view = renderApp('/learn/16/tutor', { storage })
    const summary = await screen.findByRole('region', { name: 'Session summary' })
    expect(readSaved(storage).savedCorrections).toEqual([])

    const inSummary = within(summary).getByRole('button', { name: /^Save for practice.*회사에서 가까워요/ })
    await user.dblClick(inSummary)
    expect(await within(summary).findByRole('button', { name: /Saved for practice/ })).toHaveFocus()
    await user.click(within(summary).getByRole('button', { name: /Saved for practice/ }))
    expect(readSaved(storage).savedCorrections.map((c) => c.id)).toEqual(['tutor-1:7'])
    // The same correction under its message now reads as saved too; the others don't.
    const conversation = screen.getByRole('list', { name: 'Practice conversation' })
    expect(within(conversation).getAllByRole('button', { name: /Saved for practice/ })).toHaveLength(1)
    expect(within(conversation).getAllByRole('button', { name: /Save for practice/ })).toHaveLength(7)

    view.unmount()
    renderApp('/learn/16/tutor', { storage })
    expect(await screen.findByRole('link', { name: 'Practice saved corrections (1)' })).toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'Session summary' })).getByRole('button', { name: /Saved for practice/ })).toBeInTheDocument()
    expect(requestTutor).not.toHaveBeenCalled()
  })

  it('opens ready for one grammar point from a link, sends nothing by itself, and keeps older sessions', async () => {
    const user = userEvent.setup()
    const older = makeTutorSession({ id: 'older' })
    const storage = storageWith({ tutorSessions: [older] })
    renderApp('/learn/16/tutor?focus=grammar.go-sipda', { storage })
    const focus = await screen.findByLabelText('Grammar focus')
    const point = (await loadChapterContent('ch16')).lesson!.grammar.find((g) => g.conceptId === 'grammar.go-sipda')!
    expect(focus).toHaveValue(point.pattern)
    expect(screen.getByLabelText('Practice mode')).toHaveValue('grammar')
    expect(screen.getByLabelText('Saved sessions')).toHaveValue('')
    expect(screen.getByRole('link', { name: 'Back to the lesson' })).toHaveAttribute('href', '/learn/16#study-grammar-go-sipda')
    expect(requestTutor).not.toHaveBeenCalled()

    vi.mocked(requestTutor).mockResolvedValue(opening)
    await user.click(screen.getByRole('button', { name: 'Start AI practice' }))
    await screen.findByText(opening.replyKo)
    expect(vi.mocked(requestTutor).mock.calls[0][0].settings).toMatchObject({ mode: 'grammar', focus: point.pattern })
    const saved = readSaved(storage)
    expect(saved.tutorSessions).toHaveLength(2)
    expect(saved.tutorSessions[0]).toEqual(older)
    expect([saved.attempts, saved.sessions]).toEqual([[], []])
  })

  it('reads a reply or a better version aloud only when asked, and stops when another conversation opens', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    const storage = storageWith({ tutorSessions: [makeTutorSession({ id: 'older' }), makeTutorSession({ id: 'newer' })] })
    renderApp('/learn/16/tutor', { storage })
    const listen = await screen.findByRole('button', { name: 'Listen: tutor reply 1' })
    expect(engine.spoken).toEqual([])
    await user.click(listen)
    await user.click(screen.getByRole('button', { name: 'Listen: better version of your reply 1' }))
    // Only the Korean is read: never the English explanation.
    expect(engine.spoken).toEqual(['어떤 집을 찾으세요?', '회사에서 가까워요.'])
    expect(engine.speaking).toBe(true)
    const before = storage.getItem('hangul-lab:learner-data')
    await user.selectOptions(screen.getByLabelText('Saved sessions'), 'older')
    expect(engine.speaking).toBe(false)
    expect(storage.getItem('hangul-lab:learner-data')).toBe(before)
    expect(requestTutor).not.toHaveBeenCalled()
  })

  it('ignores a grammar point that is not in the chapter', async () => {
    renderApp('/learn/16/tutor?focus=grammar.nope', { storage: storageWith({ tutorSessions: [makeTutorSession({ id: 'latest' })] }) })
    expect(await screen.findByLabelText('Saved sessions')).toHaveValue('latest')
  })

  it('opens the conversation a saved correction came from', async () => {
    const older = makeTutorSession({ id: 'older' })
    renderApp('/learn/16/tutor?session=older', { storage: storageWith({ tutorSessions: [older, makeTutorSession({ id: 'newer' })] }) })
    expect(await screen.findByLabelText('Saved sessions')).toHaveValue('older')
  })
})
