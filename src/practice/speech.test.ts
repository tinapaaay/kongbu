import { afterEach, describe, expect, it, vi } from 'vitest'
import { googleKorean, installFakeSpeech, removeFakeSpeech, samantha, yuna } from '../test/fakeSpeech'
import { castVoices, koreanVoice, speakKorean, speakKoreanLines, SPEECH_RATE, stopSpeaking } from './speech'

const v = (x: object) => x as SpeechSynthesisVoice

describe('koreanVoice', () => {
  it('picks a Korean voice that runs on the device', () => {
    expect(koreanVoice([v(samantha), v(yuna)])?.name).toBe('Yuna')
  })

  it('never picks a network voice, so no text leaves the device', () => {
    expect(koreanVoice([v(googleKorean), v(samantha)])).toBeNull()
  })

  it('never lets an English voice read Korean', () => {
    expect(koreanVoice([v(samantha)])).toBeNull()
  })

  it('prefers the device’s default Korean voice', () => {
    const minsu = { ...yuna, name: 'Minsu', default: true }
    expect(koreanVoice([v(yuna), v(minsu)])?.name).toBe('Minsu')
  })

  it('accepts ko_KR spelling', () => {
    expect(koreanVoice([v({ ...yuna, lang: 'ko_KR' })])?.name).toBe('Yuna')
  })
})

describe('speakKorean', () => {
  afterEach(() => {
    removeFakeSpeech()
    vi.useRealTimers()
  })

  it('says "unsupported" when the browser has no speech', async () => {
    expect(await speakKorean('사과', () => {})).toBe('unsupported')
  })

  it('says "no-voice" when there is no Korean device voice', async () => {
    const engine = installFakeSpeech([samantha, googleKorean])
    expect(await speakKorean('사과', () => {})).toBe('no-voice')
    expect(engine.speak).not.toHaveBeenCalled()
  })

  it('speaks with the Korean voice, stopping anything already playing first', async () => {
    const engine = installFakeSpeech()
    const first = vi.fn()
    await speakKorean('사과', first)
    await speakKorean('배', () => {})
    expect(engine.spoken).toEqual(['사과', '배'])
    expect(engine.cancel).toHaveBeenCalledTimes(2)
    expect(first).toHaveBeenCalledOnce()
    expect(engine.current()?.voice?.name).toBe('Yuna')
    expect(engine.current()?.lang).toBe('ko-KR')
  })

  it('waits for voices that load late', async () => {
    const engine = installFakeSpeech([])
    const pending = speakKorean('사과', () => {})
    engine.loadVoices([yuna])
    expect(await pending).toBe('started')
  })

  it('never starts if it was stopped while waiting for voices', async () => {
    const engine = installFakeSpeech([])
    const pending = speakKorean('사과', () => {})
    stopSpeaking()
    engine.loadVoices([yuna])
    expect(await pending).toBe('stopped')
    expect(engine.speak).not.toHaveBeenCalled()
  })

  it('plays only the latest of two clips waiting for voices', async () => {
    const engine = installFakeSpeech([])
    const first = speakKorean('사과', () => {})
    const second = speakKoreanLines([{ ko: '배' }], () => {})
    engine.loadVoices([yuna])
    expect([await first, await second]).toEqual(['stopped', 'started'])
    expect(engine.spoken).toEqual(['배'])
  })

  it('stops when the page is reloaded or closed', async () => {
    const engine = installFakeSpeech()
    await speakKorean('사과', () => {})
    window.dispatchEvent(new Event('pagehide'))
    expect(engine.speaking).toBe(false)
  })

  it('gives up if no voices ever load', async () => {
    vi.useFakeTimers()
    installFakeSpeech([])
    const pending = speakKorean('사과', () => {})
    await vi.advanceTimersByTimeAsync(2000)
    expect(await pending).toBe('no-voice')
  })
})

describe('speakKoreanLines', () => {
  afterEach(() => removeFakeSpeech())

  it('queues every line at once, in order, so iPhone plays them all from one tap', async () => {
    const engine = installFakeSpeech()
    const onEnd = vi.fn()
    const outcome = await speakKoreanLines([{ ko: '방이 있어요?', speaker: 'man' }, { ko: '네, 있어요.', speaker: 'woman' }], onEnd)
    expect(outcome).toBe('started')
    expect(engine.spoken).toEqual(['방이 있어요?', '네, 있어요.'])
    expect(onEnd).not.toHaveBeenCalled()
    engine.finish()
    expect(onEnd).toHaveBeenCalledTimes(1)
  })

  it('gives two speakers different pitches', async () => {
    const engine = installFakeSpeech()
    const pitches: number[] = []
    engine.speak.mockImplementation((u) => {
      pitches.push(u.pitch)
      engine.spoken.push(u.text)
    })
    await speakKoreanLines([{ ko: '가', speaker: 'man' }, { ko: '나', speaker: 'woman' }], () => {})
    expect(pitches[0]).toBeLessThan(pitches[1])
  })

  it('ends once when stopped, and stops what was playing before', async () => {
    const engine = installFakeSpeech()
    const onEnd = vi.fn()
    await speakKoreanLines([{ ko: '하나' }, { ko: '둘' }], onEnd)
    engine.cancel()
    engine.finish()
    expect(onEnd).toHaveBeenCalledTimes(1)
    expect(engine.cancel).toHaveBeenCalled()
  })

  it('tells a failed clip apart from a stopped one, and drops the lines after the failed one', async () => {
    const engine = installFakeSpeech()
    const stopped = vi.fn()
    await speakKoreanLines([{ ko: '하나' }], stopped)
    stopSpeaking()
    expect(stopped).toHaveBeenCalledExactlyOnceWith('ended')

    const failed = vi.fn()
    await speakKoreanLines([{ ko: '하나' }, { ko: '둘' }], failed)
    const cancels = engine.cancel.mock.calls.length
    engine.fail()
    expect(failed).toHaveBeenCalledExactlyOnceWith('failed')
    expect(engine.cancel).toHaveBeenCalledTimes(cancels + 1)
  })

  it('reports a missing Korean voice without speaking', async () => {
    const engine = installFakeSpeech([samantha])
    expect(await speakKoreanLines([{ ko: '하나' }], () => {})).toBe('no-voice')
    expect(engine.spoken).toEqual([])
  })
})

describe('castVoices', () => {
  const minsu = { ...yuna, name: 'Minsu', voiceURI: 'minsu' }
  const sora = { ...yuna, name: 'Sora', voiceURI: 'sora' }
  const grandpa = { ...yuna, name: 'Grandpa (Korean (South Korea))', voiceURI: 'grandpa' }

  it('gives the man a male voice and the woman a female one when the device has both', () => {
    const cast = castVoices([v(minsu), v(yuna)])!
    expect(cast.man.voice.name).toBe('Minsu')
    expect(cast.woman.voice.name).toBe('Yuna')
    expect(cast.man.pitch).toBe(1)
  })

  it('with one voice, both share it and pitch tells them apart', () => {
    const cast = castVoices([v(yuna)])!
    expect(cast.man.voice).toBe(cast.woman.voice)
    expect(cast.man.pitch).toBeLessThan(cast.woman.pitch)
  })

  it('with two female voices, uses both and lowers the second for the man', () => {
    const cast = castVoices([v(yuna), v(sora)])!
    expect(cast.man.voice).not.toBe(cast.woman.voice)
    expect(cast.man.pitch).toBeLessThan(1)
  })

  it('skips novelty voices while an ordinary Korean voice exists', () => {
    const cast = castVoices([v(grandpa), v(yuna)])!
    expect([cast.man.voice.name, cast.woman.voice.name]).toEqual(['Yuna', 'Yuna'])
  })

  it('never casts a network or English voice', () => {
    expect(castVoices([v(googleKorean), v(samantha)])).toBeNull()
  })
})

describe('listening speed', () => {
  afterEach(() => removeFakeSpeech())

  it('reads more slowly on Slow', async () => {
    const engine = installFakeSpeech()
    const rates: number[] = []
    engine.speak.mockImplementation((u) => {
      rates.push(u.rate)
      engine.spoken.push(u.text)
    })
    await speakKoreanLines([{ ko: '하나' }], () => {}, 'slow')
    await speakKoreanLines([{ ko: '하나' }], () => {}, 'normal')
    expect(rates).toEqual([SPEECH_RATE.slow, SPEECH_RATE.normal])
    expect(SPEECH_RATE.slow).toBeLessThan(SPEECH_RATE.normal)
  })
})
