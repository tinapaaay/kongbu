import { useEffect, useRef, useState } from 'react'
import { speakKorean, stopSpeaking } from './speech'
import styles from './SpeakButton.module.css'

/**
 * DESIGN.md "Listen button": plays one Korean word or sentence with the device's own Korean voice.
 * Press again to stop. Starting another stops this one, and leaving the screen stops it too.
 * If the device has no Korean voice, it says so next to the button; the text is still there to study.
 * `listenKey` lets the L key press it too. Use it only where one Listen button is on screen.
 */
export function SpeakButton({ text, label = text, className, listenKey = false }: { text: string; label?: string; className?: string; listenKey?: boolean }) {
  const [playing, setPlaying] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const playingRef = useRef(false)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      // Leaving the screen (or this word) stops its speech, so nothing keeps talking after navigation.
      if (playingRef.current) stopSpeaking()
    }
  }, [])

  function setNowPlaying(value: boolean) {
    playingRef.current = value
    if (mounted.current) setPlaying(value)
  }

  async function toggle() {
    if (playingRef.current) {
      stopSpeaking()
      setNowPlaying(false)
      return
    }
    setProblem(null)
    // Counts as playing while it waits for the device's voices, so leaving the screen stops it then too.
    playingRef.current = true
    const outcome = await speakKorean(text, () => setNowPlaying(false))
    setNowPlaying(outcome === 'started')
    if (mounted.current && (outcome === 'no-voice' || outcome === 'unsupported')) setProblem(outcome === 'no-voice' ? 'No Korean voice on this device.' : 'This browser can’t play speech.')
  }

  useEffect(() => {
    if (!listenKey) return
    function onKeyDown(event: KeyboardEvent) {
      // The physical key, not the letter: with a Korean keyboard on, L types ㅣ. Holding it down counts once.
      if (event.code !== 'KeyL' || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
      if ((event.target as HTMLElement | null)?.matches('a, button, input, textarea, select')) return
      void toggle()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  return (
    <span className={className ? `${styles.wrap} ${className}` : styles.wrap}>
      <button
        type="button"
        className={playing ? styles.playing : styles.button}
        onClick={() => void toggle()}
        aria-keyshortcuts={listenKey ? 'L' : undefined}
        aria-label={`${playing ? 'Stop' : 'Listen'}: ${label}`}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
          {playing ? (
            <rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" />
          ) : (
            <>
              <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
              <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </>
          )}
        </svg>
      </button>
      {problem && (
        <span role="status" className={styles.problem}>
          {problem}
        </span>
      )}
    </span>
  )
}
