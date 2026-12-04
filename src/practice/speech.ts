/*
  Korean playback with the device's own voices (Web Speech API). See docs/ADR-003-korean-playback.md.
  Only local Korean voices are used: no text leaves the device, and an English voice never reads Hangul.
*/

export type SpeakOutcome = 'started' | 'unsupported' | 'no-voice'

function synth(): SpeechSynthesis | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return null
  return window.speechSynthesis
}

/** The best Korean voice that runs on this device, or null. */
export function koreanVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const korean = voices.filter((v) => v.localService && v.lang.replace('_', '-').toLowerCase().startsWith('ko'))
  return korean.find((v) => v.default) ?? korean.find((v) => /yuna/i.test(v.name)) ?? korean[0] ?? null
}

/**
 * Some browsers (Chrome) list their voices a moment after the page opens. Waits briefly for them.
 * Apple devices list them at once, so speech still starts inside the tap, which iPhone requires.
 */
function voicesSoon(s: SpeechSynthesis): Promise<SpeechSynthesisVoice[]> {
  const now = s.getVoices()
  if (now.length > 0) return Promise.resolve(now)
  return new Promise((resolve) => {
    const done = () => {
      s.removeEventListener('voiceschanged', done)
      clearTimeout(timer)
      resolve(s.getVoices())
    }
    const timer = setTimeout(done, 1500)
    s.addEventListener('voiceschanged', done)
  })
}

/**
 * Says one Korean text. Stops anything already speaking first, so clips never overlap or queue.
 * `onEnd` runs when this text finishes, is stopped, or is interrupted by another one.
 */
export async function speakKorean(text: string, onEnd: () => void): Promise<SpeakOutcome> {
  const s = synth()
  if (!s) return 'unsupported'
  const voice = koreanVoice(await voicesSoon(s))
  if (!voice) return 'no-voice'
  s.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.voice = voice
  utterance.lang = voice.lang
  utterance.rate = 0.9
  utterance.onend = onEnd
  utterance.onerror = onEnd
  s.speak(utterance)
  return 'started'
}

/** One line to say. Lines with different speakers get a slightly different pitch, so a dialogue sounds like two people. */
export interface SpokenLine {
  ko: string
  speaker?: 'man' | 'woman'
}

const PITCH = { man: 0.85, woman: 1.15 } as const

/**
 * Says several Korean lines in order, as one clip (listening practice). Stops anything already speaking first.
 * All lines are queued inside the tap, which iPhone requires. `onEnd` runs once: after the last line,
 * or as soon as the clip is stopped or fails.
 */
export async function speakKoreanLines(lines: SpokenLine[], onEnd: () => void): Promise<SpeakOutcome> {
  const s = synth()
  if (!s) return 'unsupported'
  const voice = koreanVoice(await voicesSoon(s))
  if (!voice) return 'no-voice'
  s.cancel()
  let ended = false
  const end = () => {
    if (ended) return
    ended = true
    onEnd()
  }
  lines.forEach((line, i) => {
    const utterance = new SpeechSynthesisUtterance(line.ko)
    utterance.voice = voice
    utterance.lang = voice.lang
    utterance.rate = 0.9
    utterance.pitch = line.speaker ? PITCH[line.speaker] : 1
    utterance.onerror = end
    if (i === lines.length - 1) utterance.onend = end
    s.speak(utterance)
  })
  return 'started'
}

/** Stops any speech now. */
export function stopSpeaking() {
  synth()?.cancel()
}
