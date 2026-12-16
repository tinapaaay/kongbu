/*
  Korean playback with the device's own voices (Web Speech API). See docs/ADR-003-korean-playback.md.
  Only local Korean voices are used: no text leaves the device, and an English voice never reads Hangul.
*/

/** 'stopped' means it was stopped, or replaced by another clip, before it could start. */
export type SpeakOutcome = 'started' | 'stopped' | 'unsupported' | 'no-voice'

/** Goes up with every new clip and every stop, so a clip still waiting for voices knows it is no longer wanted. */
let request = 0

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
  const mine = ++request
  const voice = koreanVoice(await voicesSoon(s))
  if (mine !== request) return 'stopped'
  if (!voice) return 'no-voice'
  s.cancel()
  stopWhenPageCloses()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.voice = voice
  utterance.lang = voice.lang
  utterance.rate = 0.9
  utterance.onend = onEnd
  utterance.onerror = onEnd
  s.speak(utterance)
  return 'started'
}

/** Reloading or closing the page doesn't always stop speech by itself. Adding the same listener twice does nothing. */
function stopWhenPageCloses() {
  window.addEventListener('pagehide', stopSpeaking)
}

/** How a clip finished: read to the end or stopped, or the device's voice failed. */
export type ClipEnd = 'ended' | 'failed'

/** One line to say. A speaker is only given in dialogues. */
export interface SpokenLine {
  ko: string
  speaker?: 'man' | 'woman'
}

/** Slow is for learning; normal is the rate the rest of the app uses. */
export type ListeningSpeed = 'slow' | 'normal'
export const SPEECH_RATE: Record<ListeningSpeed, number> = { slow: 0.7, normal: 0.9 }

/*
  Korean device voices whose names tell us they sound male or female (Apple's and common Android/Windows names).
  The Web Speech API has no gender field, so names are the only clue. Novelty voices like "Grandpa" are a last resort.
*/
const MALE_VOICE = /\b(minsu|jinho|injoon|hyunsu|junwoo|reed|eddy|rocko)\b/i
const FEMALE_VOICE = /\b(yuna|sora|suhyun|yuri|narae|heami|sunhi|jimin|sandy|shelley|flo)\b/i
const NOVELTY_VOICE = /\b(grandma|grandpa)\b/i

/** Every Korean voice that runs on this device, best first. */
export function koreanVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  const korean = voices.filter((v) => v.localService && v.lang.replace('_', '-').toLowerCase().startsWith('ko'))
  // Novelty voices only when there is nothing else: an odd voice still beats silence.
  const ordinary = korean.filter((v) => !NOVELTY_VOICE.test(v.name))
  const pool = ordinary.length > 0 ? ordinary : korean
  const best = koreanVoice(pool)
  return best ? [best, ...pool.filter((v) => v !== best)] : []
}

/**
 * Who reads what in a dialogue. With two or more Korean voices, the woman gets a female-named voice and the man a
 * male-named one (or at least a different voice), each at normal pitch. With only one voice, both share it and
 * the pitch tells them apart: a little lower for the man, a little higher for the woman.
 */
export function castVoices(voices: SpeechSynthesisVoice[]): { man: { voice: SpeechSynthesisVoice; pitch: number }; woman: { voice: SpeechSynthesisVoice; pitch: number }; narrator: SpeechSynthesisVoice } | null {
  const all = koreanVoices(voices)
  if (all.length === 0) return null
  const woman = all.find((v) => FEMALE_VOICE.test(v.name)) ?? all.find((v) => !MALE_VOICE.test(v.name)) ?? all[0]
  const man = all.find((v) => MALE_VOICE.test(v.name)) ?? all.find((v) => v !== woman)
  if (!man) return { narrator: all[0], man: { voice: all[0], pitch: 0.85 }, woman: { voice: all[0], pitch: 1.15 } }
  // A second voice that isn't clearly male still gets the lower pitch, so two female voices don't sound alike.
  return { narrator: all[0], man: { voice: man, pitch: MALE_VOICE.test(man.name) ? 1 : 0.85 }, woman: { voice: woman, pitch: 1 } }
}

/**
 * Says several Korean lines in order, as one clip (listening practice). Stops anything already speaking first.
 * All lines are queued inside the tap, which iPhone requires. `onEnd` runs once: after the last line,
 * or as soon as the clip is stopped ('ended') or the device can't read it ('failed').
 */
export async function speakKoreanLines(lines: SpokenLine[], onEnd: (how: ClipEnd) => void, speed: ListeningSpeed = 'normal'): Promise<SpeakOutcome> {
  const s = synth()
  if (!s) return 'unsupported'
  const mine = ++request
  const cast = castVoices(await voicesSoon(s))
  if (mine !== request) return 'stopped'
  if (!cast) return 'no-voice'
  s.cancel()
  stopWhenPageCloses()
  let ended = false
  const end = (how: ClipEnd) => {
    if (ended) return
    ended = true
    onEnd(how)
  }
  lines.forEach((line, i) => {
    const role = line.speaker ? cast[line.speaker] : { voice: cast.narrator, pitch: 1 }
    const utterance = new SpeechSynthesisUtterance(line.ko)
    utterance.voice = role.voice
    utterance.lang = role.voice.lang
    utterance.rate = SPEECH_RATE[speed]
    utterance.pitch = role.pitch
    utterance.onerror = (event) => {
      // Stopping a clip also arrives as an "error"; only the other codes mean the device failed.
      const failed = !ended && event.error !== 'canceled' && event.error !== 'interrupted'
      end(failed ? 'failed' : 'ended')
      // Don't read the rest of a dialogue with a line missing.
      if (failed && mine === request) s.cancel()
    }
    if (i === lines.length - 1) utterance.onend = () => end('ended')
    s.speak(utterance)
  })
  return 'started'
}

/** Stops any speech now, including a clip still waiting for voices. */
export function stopSpeaking() {
  request++
  synth()?.cancel()
}
