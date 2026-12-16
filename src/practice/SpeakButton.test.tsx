import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { act } from 'react'
import { afterEach, describe, expect, it } from 'vitest'
import { installFakeSpeech, removeFakeSpeech, samantha, yuna } from '../test/fakeSpeech'
import { SpeakButton } from './SpeakButton'

describe('SpeakButton', () => {
  afterEach(() => removeFakeSpeech())

  it('plays, shows Stop while playing, and goes back to Listen when done', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    render(<SpeakButton text="사과" />)
    await user.click(screen.getByRole('button', { name: 'Listen: 사과' }))
    expect(engine.spoken).toEqual(['사과'])
    expect(screen.getByRole('button', { name: 'Stop: 사과' })).toBeInTheDocument()
    act(() => engine.finish())
    expect(screen.getByRole('button', { name: 'Listen: 사과' })).toBeInTheDocument()
  })

  it('stops when pressed again', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    render(<SpeakButton text="사과" />)
    await user.click(screen.getByRole('button', { name: 'Listen: 사과' }))
    await user.click(screen.getByRole('button', { name: 'Stop: 사과' }))
    expect(engine.speaking).toBe(false)
    expect(engine.spoken).toEqual(['사과'])
    expect(screen.getByRole('button', { name: 'Listen: 사과' })).toBeInTheDocument()
  })

  it('switching quickly plays only the latest, and the first button goes back to Listen', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    render(
      <>
        <SpeakButton text="사과" />
        <SpeakButton text="배" />
      </>,
    )
    await user.click(screen.getByRole('button', { name: 'Listen: 사과' }))
    await user.click(screen.getByRole('button', { name: 'Listen: 배' }))
    expect(engine.current()?.text).toBe('배')
    expect(screen.getByRole('button', { name: 'Listen: 사과' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Stop: 배' })).toBeInTheDocument()
  })

  it('stops speaking when it leaves the screen', async () => {
    const engine = installFakeSpeech()
    const user = userEvent.setup()
    const { unmount } = render(<SpeakButton text="사과" />)
    await user.click(screen.getByRole('button', { name: 'Listen: 사과' }))
    unmount()
    expect(engine.speaking).toBe(false)
  })

  it('stays silent if it leaves the screen before the voices load', async () => {
    const engine = installFakeSpeech([])
    const user = userEvent.setup()
    const { unmount } = render(<SpeakButton text="사과" />)
    await user.click(screen.getByRole('button', { name: 'Listen: 사과' }))
    unmount()
    await act(async () => engine.loadVoices([yuna]))
    expect(engine.speak).not.toHaveBeenCalled()
  })

  it('says so when the device has no Korean voice', async () => {
    installFakeSpeech([samantha])
    const user = userEvent.setup()
    render(<SpeakButton text="사과" />)
    await user.click(screen.getByRole('button', { name: 'Listen: 사과' }))
    expect(screen.getByRole('status')).toHaveTextContent('No Korean voice on this device.')
  })

  it('says so when the browser has no speech at all', async () => {
    const user = userEvent.setup()
    render(<SpeakButton text="사과" />)
    await user.click(screen.getByRole('button', { name: 'Listen: 사과' }))
    expect(screen.getByRole('status')).toHaveTextContent('This browser can’t play speech.')
  })
})
