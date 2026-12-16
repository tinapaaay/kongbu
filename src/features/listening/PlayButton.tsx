import { useEffect, useRef, useState } from 'react'
import type { ListeningLine } from '../../content'
import { speakKoreanLines, stopSpeaking, type ListeningSpeed } from '../../practice/speech'
import styles from './ListeningPage.module.css'

/**
 * DESIGN.md "Play button": the large play control for one listening item. Plays only when pressed, press again
 * to stop, and stops when it leaves the screen. If the device can't play Korean, it says so; nothing is answered for you.
 * `onHeard(true)` runs when a clip starts, and `onHeard(false)` if it then fails, unless an earlier one played.
 */
export function PlayButton({ lines, speed, onHeard }: { lines: ListeningLine[]; speed: ListeningSpeed; onHeard: (heard: boolean) => void }) {
  const [playing, setPlaying] = useState(false)
  const [played, setPlayed] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const playingRef = useRef(false)
  const mounted = useRef(true)
  // The latest press. Browsers report a stopped clip late, which must not switch off the clip after it.
  const press = useRef(0)
  const heard = useRef(false)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if (playingRef.current) stopSpeaking()
    }
  }, [])

  function setNowPlaying(value: boolean) {
    playingRef.current = value
    if (mounted.current) setPlaying(value)
  }

  async function toggle() {
    const mine = ++press.current
    if (playingRef.current) {
      stopSpeaking()
      setNowPlaying(false)
      return
    }
    setProblem(null)
    const heardBefore = heard.current
    // "Stop" shows at once, so a clip still waiting for the device's voices can be stopped, and leaving stops it too.
    setNowPlaying(true)
    const outcome = await speakKoreanLines(
      lines,
      (how) => {
        if (mine !== press.current) return
        setNowPlaying(false)
        if (how === 'failed' && mounted.current) {
          setProblem('The sound didn’t play properly. Try again, or read the script instead.')
          heard.current = heardBefore
          onHeard(heardBefore)
        }
      },
      speed,
    )
    if (!mounted.current || mine !== press.current) return
    if (outcome === 'started') {
      setPlayed(true)
      heard.current = true
      onHeard(true)
      return
    }
    setNowPlaying(false)
    if (outcome !== 'stopped') {
      setProblem(
        outcome === 'no-voice'
          ? 'No Korean voice on this device, so this can’t play. Try again, or read the script instead.'
          : 'This browser can’t play speech. Read the script instead.',
      )
    }
  }

  return (
    <div className={styles.player}>
      <button type="button" className={playing ? styles.stop : styles.play} onClick={() => void toggle()}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
          {playing ? <rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" /> : <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />}
        </svg>
        {playing ? 'Stop' : played ? 'Play again' : 'Play'}
      </button>
      {problem && (
        <p role="status" className={styles.problem}>
          {problem}
        </p>
      )}
    </div>
  )
}
