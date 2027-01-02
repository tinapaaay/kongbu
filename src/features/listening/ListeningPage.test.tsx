import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { listening } from '../../content/allContent'
import { MemoryStorage } from '../../data/storage'
import { SPEECH_RATE } from '../../practice/speech'
import { installFakeSpeech, removeFakeSpeech, samantha, yuna } from '../../test/fakeSpeech'
import { renderApp } from '../../test/renderApp'

const ch16 = listening.filter((l) => l.chapterId === 'ch16')

async function openListening(storage = new MemoryStorage()) {
  renderApp('/learn/16/listening', { storage })
  await screen.findByRole('heading', { level: 1, name: 'Listening' })
  return storage
}

/** The question card (a fieldset; the speed toggle inside it is a smaller group). */
function card() {
  return screen.getAllByRole('group')[0]
}

/** The item on screen, found from its prompt. */
function current() {
  const legend = card().querySelector('legend')!.textContent
  return ch16.find((l) => l.promptEn === legend)!
}

function choice(text: string) {
  return within(card()).getByRole('radio', { name: new RegExp(`^${text}`) })
}

function answerOf(item = current()) {
  return item.choices.find((c) => c.id === item.correctChoiceId)!.text
}

function wrongOf(item = current()) {
  return item.choices.find((c) => c.id !== item.correctChoiceId)!.text
}

describe('Listening practice', () => {
  afterEach(() => removeFakeSpeech())

  it('keeps the script hidden and silent until you press Play, then shows it only after you answer', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    await openListening()
    const item = current()
    expect(engine.speak).not.toHaveBeenCalled()
    expect(screen.queryByText(item.script[0].ko)).not.toBeInTheDocument()
    expect(screen.queryByText(item.scriptEn)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Play' }))
    expect(engine.spoken).toEqual(item.script.map((l) => l.ko))
    expect(screen.queryByText(item.script[0].ko)).not.toBeInTheDocument()

    await user.click(choice(answerOf(item)))
    await user.click(screen.getByRole('button', { name: 'Submit answer' }))
    expect(screen.getByText('Right.')).toBeInTheDocument()
    expect(screen.getByText(item.script[0].ko)).toBeInTheDocument()
    expect(screen.getByText(item.scriptEn)).toBeInTheDocument()
  })

  it('stops when pressed again, offers Play again, and stops when you move on or leave', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    await openListening()
    await user.click(screen.getByRole('button', { name: 'Play' }))
    await user.click(screen.getByRole('button', { name: 'Stop' }))
    expect(engine.speaking).toBe(false)
    await user.click(screen.getByRole('button', { name: 'Play again' }))
    expect(engine.speaking).toBe(true)

    await user.click(choice(answerOf()))
    await user.click(screen.getByRole('button', { name: 'Submit answer' }))
    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(engine.speaking).toBe(false)

    await user.click(screen.getByRole('button', { name: 'Play' }))
    await user.click(screen.getByRole('link', { name: /Exit/ }))
    expect(engine.speaking).toBe(false)
  })

  it('without a Korean voice, says so and answers nothing for you; the script is offered instead', async () => {
    installFakeSpeech([samantha])
    const user = userEvent.setup()
    await openListening()
    const item = current()
    await user.click(screen.getByRole('button', { name: 'Play' }))
    expect(screen.getByRole('status')).toHaveTextContent('No Korean voice on this device')
    // Nothing is marked: all four choices are still open.
    const choiceButtons = within(card()).getAllByRole('radio')
    expect(choiceButtons.filter((b) => !b.hasAttribute('disabled'))).toHaveLength(4)

    await user.click(screen.getByRole('button', { name: 'Read the script instead' }))
    expect(screen.getByRole('heading', { name: /Script \(read before answering\)/ })).toBeInTheDocument()
    expect(screen.getByText(item.script[0].ko)).toBeInTheDocument()
  })

  it('when the sound fails, says so, marks nothing, and plays again on retry', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    await openListening()
    await user.click(screen.getByRole('button', { name: 'Play' }))
    act(() => engine.fail())
    expect(screen.getByRole('status')).toHaveTextContent('The sound didn’t play properly')
    const choiceButtons = within(card()).getAllByRole('radio')
    expect(choiceButtons.filter((b) => !b.hasAttribute('disabled'))).toHaveLength(4)
    expect(screen.getByRole('button', { name: 'Read the script instead' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Play again' }))
    expect(engine.speaking).toBe(true)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('stays silent if you leave while the device is still loading its voices', async () => {
    const engine = installFakeSpeech([])
    const user = userEvent.setup()
    await openListening()
    await user.click(screen.getByRole('button', { name: 'Play' }))
    await user.click(screen.getByRole('link', { name: /Exit/ }))
    await act(async () => engine.loadVoices([yuna]))
    expect(engine.speak).not.toHaveBeenCalled()
  })

  it('keeps Stop showing when the browser reports the previous clip’s stop late', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    await openListening()
    await user.click(screen.getByRole('button', { name: 'Play' }))
    const first = engine.current()!
    // Real browsers send the "interrupted" event a moment after cancel, not during it.
    const late = first.onerror!
    first.onerror = null
    await user.click(screen.getByRole('button', { name: 'Stop' }))
    await user.click(screen.getByRole('button', { name: 'Play again' }))
    act(() => late({ error: 'interrupted' }))
    expect(screen.getByRole('button', { name: 'Stop' })).toBeInTheDocument()
  })

  it('reports answers by listening, with the script, and without hearing it apart, and saves each answer', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    const storage = await openListening()

    for (let i = 0; i < ch16.length; i++) {
      // First: with the script open. Second: wrong, by ear. Third: never played. Fourth: the sound failed. The rest: right, by ear.
      if (i === 0) await user.click(screen.getByRole('button', { name: 'Read the script instead' }))
      if (i !== 2) await user.click(screen.getByRole('button', { name: 'Play' }))
      if (i === 3) act(() => engine.fail())
      await user.click(choice(i === 1 ? wrongOf() : answerOf()))
      await user.click(screen.getByRole('button', { name: 'Submit answer' }))
      await user.click(screen.getByRole('button', { name: i + 1 < ch16.length ? 'Next' : 'See results' }))
    }

    const done = screen.getByRole('region', { name: 'Listening done' })
    expect(done).toHaveTextContent(`By listening: ${ch16.length - 4} of ${ch16.length - 3} right.`)
    expect(done).toHaveTextContent('With the script: 1 of 1 right.')
    expect(done).toHaveTextContent('Without hearing it: 2 of 2 right.')
    const saved = JSON.parse(storage.getItem('hangul-lab:learner-data')!)
    expect(saved.listeningAnswers.map((a: { itemId: string }) => a.itemId)).toEqual(ch16.map((l) => l.id))
    expect(saved.listeningAnswers.slice(0, 5).map((a: { by: string; correct: boolean }) => [a.by, a.correct])).toEqual([
      ['script', true], ['listening', false], ['neither', true], ['neither', true], ['listening', true],
    ])
    expect(saved.attempts).toEqual([])

    await user.click(screen.getByRole('link', { name: 'Back to chapter' }))
    expect(await screen.findByText(`${ch16.length - 4} of ${ch16.length} right by ear`)).toBeInTheDocument()
  })

  it('repeats only the items missed in the session, then offers no repeat once they are right', async () => {
    installFakeSpeech()
    const user = userEvent.setup()
    await openListening()
    const missed: string[] = []
    for (let i = 0; i < ch16.length; i++) {
      if (i < 2) missed.push(current().id)
      await user.click(screen.getByRole('button', { name: 'Play' }))
      await user.click(choice(i < 2 ? wrongOf() : answerOf()))
      await user.click(screen.getByRole('button', { name: 'Submit answer' }))
      await user.click(screen.getByRole('button', { name: /^(Next|See results)$/ }))
    }
    await user.click(screen.getByRole('button', { name: 'Repeat 2 missed' }))
    for (const id of missed) {
      expect(current().id).toBe(id)
      await user.click(screen.getByRole('button', { name: 'Play' }))
      await user.click(choice(answerOf()))
      await user.click(screen.getByRole('button', { name: 'Submit answer' }))
      await user.click(screen.getByRole('button', { name: /^(Next|See results)$/ }))
    }
    expect(screen.getByRole('region', { name: 'Listening done' })).toHaveTextContent('By listening: 2 of 2 right.')
    expect(screen.queryByRole('button', { name: /^Repeat/ })).not.toBeInTheDocument()
  })

  it('plays at the chosen speed and remembers it on this device', async () => {
    const engine = installFakeSpeech()
    const rates: number[] = []
    engine.speak.mockImplementation((u) => {
      rates.push(u.rate)
      engine.spoken.push(u.text)
    })
    const user = userEvent.setup()
    localStorage.removeItem('kongbu:listening-speed')
    await openListening()
    const speed = screen.getByRole('group', { name: 'Speed' })
    expect(within(speed).getByRole('button', { name: 'Normal' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(within(speed).getByRole('button', { name: 'Slow' }))
    expect(within(speed).getByRole('button', { name: 'Slow' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Play' }))
    expect(rates[0]).toBe(SPEECH_RATE.slow)
    expect(localStorage.getItem('kongbu:listening-speed')).toBe('slow')
    // Changing speed stops what is playing, so the next Play uses the new speed.
    await user.click(within(speed).getByRole('button', { name: 'Normal' }))
    expect(engine.speaking).toBe(false)
    localStorage.removeItem('kongbu:listening-speed')
  })

  it('chooses with keys 1–4 and submits with Enter', async () => {
    installFakeSpeech()
    const user = userEvent.setup()
    await openListening()
    await user.keyboard('1')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('status')).toHaveTextContent(/Right\.|Not quite\./)
  })

  it('shows a Listening tile only on chapters that have listening items', async () => {
    renderApp('/learn/16')
    expect(await screen.findByRole('link', { name: 'Start listening' })).toHaveAttribute('href', '/learn/16/listening')
  })
})
