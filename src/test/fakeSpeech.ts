import { vi } from 'vitest'

type Voice = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService' | 'default' | 'voiceURI'>

export const yuna: Voice = { name: 'Yuna', lang: 'ko-KR', localService: true, default: false, voiceURI: 'yuna' }
export const googleKorean: Voice = { name: 'Google 한국의', lang: 'ko-KR', localService: false, default: false, voiceURI: 'google-ko' }
export const samantha: Voice = { name: 'Samantha', lang: 'en-US', localService: true, default: true, voiceURI: 'samantha' }

class FakeUtterance {
  voice: Voice | null = null
  lang = ''
  rate = 1
  pitch = 1
  onend: (() => void) | null = null
  onerror: ((event: { error: string }) => void) | null = null
  text: string
  constructor(text: string) {
    this.text = text
  }
}

/**
 * A stand-in for the browser's speech engine (jsdom has none). `spoken` lists what was said;
 * `finish()` ends the current text as if it had been read out. `cancel` ends it at once, as browsers do.
 */
export function installFakeSpeech(voices: Voice[] = [yuna]) {
  let current: FakeUtterance | null = null
  let list = voices
  const listeners = new Set<() => void>()
  const engine = {
    spoken: [] as string[],
    voices: () => list,
    getVoices: vi.fn(() => list as SpeechSynthesisVoice[]),
    speak: vi.fn((u: FakeUtterance) => {
      current = u
      engine.spoken.push(u.text)
    }),
    cancel: vi.fn(() => {
      const was = current
      current = null
      was?.onerror?.({ error: 'interrupted' })
    }),
    addEventListener: (_: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
    get speaking() {
      return current !== null
    },
    current: () => current,
    finish() {
      const was = current
      current = null
      was?.onend?.()
    },
    /** The device's voice fails partway, as when it can't make the sound. */
    fail() {
      const was = current
      current = null
      was?.onerror?.({ error: 'synthesis-failed' })
    },
    /** Voices arrive late, as in Chrome. */
    loadVoices(next: Voice[]) {
      list = next
      listeners.forEach((fn) => fn())
    },
  }
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance)
  Object.defineProperty(window, 'speechSynthesis', { value: engine, configurable: true, writable: true })
  return engine
}

export function removeFakeSpeech() {
  vi.unstubAllGlobals()
  delete (window as { speechSynthesis?: unknown }).speechSynthesis
}
