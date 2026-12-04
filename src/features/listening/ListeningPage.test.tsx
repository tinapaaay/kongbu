import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { listening } from '../../content/allContent'
import { MemoryStorage } from '../../data/storage'
import { installFakeSpeech, removeFakeSpeech, samantha } from '../../test/fakeSpeech'
import { renderApp } from '../../test/renderApp'

const ch16 = listening.filter((l) => l.chapterId === 'ch16')

async function openListening(storage = new MemoryStorage()) {
  renderApp('/learn/16/listening', { storage })
  await screen.findByRole('heading', { level: 1, name: 'Listening' })
  return storage
}

/** The item on screen, found from its prompt. */
function current() {
  const legend = screen.getByRole('group').querySelector('legend')!.textContent
  return ch16.find((l) => l.promptEn === legend)!
}

function choice(text: string) {
  return within(screen.getByRole('group')).getByRole('button', { name: new RegExp(`^${text}`) })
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
    // Nothing is marked: every choice is still open.
    expect(within(screen.getByRole('group')).getAllByRole('button').filter((b) => !b.hasAttribute('disabled'))).toHaveLength(6)

    await user.click(screen.getByRole('button', { name: 'Read the script instead' }))
    expect(screen.getByRole('heading', { name: /Script \(read before answering\)/ })).toBeInTheDocument()
    expect(screen.getByText(item.script[0].ko)).toBeInTheDocument()
  })

  it('reports listening and script-assisted answers apart, and saves nothing', async () => {
    installFakeSpeech()
    const user = userEvent.setup()
    const storage = await openListening()
    const saved = () => storage.getItem('hangul-lab:learner-data')
    const before = saved()

    for (let i = 0; i < ch16.length; i++) {
      // The first item is answered with the script open; the second wrongly by ear; the rest right by ear.
      if (i === 0) await user.click(screen.getByRole('button', { name: 'Read the script instead' }))
      await user.click(choice(i === 1 ? wrongOf() : answerOf()))
      await user.click(screen.getByRole('button', { name: i + 1 < ch16.length ? 'Next' : 'See results' }))
    }

    const done = screen.getByRole('region', { name: 'Listening done' })
    expect(done).toHaveTextContent(`By listening: ${ch16.length - 2} of ${ch16.length - 1} right.`)
    expect(done).toHaveTextContent('With the script: 1 of 1 right.')
    expect(done).toHaveTextContent('isn’t saved yet')
    expect(saved()).toBe(before)
  })

  it('answers with keys 1–4', async () => {
    installFakeSpeech()
    const user = userEvent.setup()
    await openListening()
    await user.keyboard('1')
    expect(screen.getByRole('status')).toHaveTextContent(/Right\.|Not quite\./)
  })

  it('shows a Listening tile only on chapters that have listening items', async () => {
    renderApp('/learn/16')
    expect(await screen.findByRole('link', { name: 'Start listening' })).toHaveAttribute('href', '/learn/16/listening')
  })
})
