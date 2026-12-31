import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { NotFoundPage } from '../../components/NotFoundPage'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { getChapterByNumber, type ChoiceId, type ListeningItem } from '../../content'
import { useChapterContent } from '../../content/useChapterContent'
import { parseChapterNumber } from '../../domain/chapterNumber'
import { shuffle } from '../../domain/random'
import { HowItWorks } from '../../practice/HowItWorks'
import drill from '../../practice/practiceScreen.module.css'
import { stopSpeaking } from '../../practice/speech'
import { PlayButton } from './PlayButton'
import { SpeedToggle } from './SpeedToggle'
import { useListeningSpeed } from './useListeningSpeed'
import styles from './ListeningPage.module.css'

const MARKERS = ['①', '②', '③', '④']

/** How an item was answered: by ear, with the script open, or without hearing or reading it. */
type AnsweredBy = 'listening' | 'script' | 'neither'

interface Result {
  correct: boolean
  by: AnsweredBy
}

/**
 * Listening practice: hear an original Korean script, then answer. The script and answer stay hidden until you
 * answer, unless you choose to read the script. Answers with the script, or without playing the sound, are counted
 * separately from listening. Nothing here is saved yet.
 */
export function ListeningPage() {
  const chapterNumber = parseChapterNumber(useParams().chapterNumber)
  const chapter = chapterNumber === null ? undefined : getChapterByNumber(chapterNumber)
  const { listening = [] } = useChapterContent(chapter?.id ?? '')
  // A new visit to the same address ("Listen again") starts a fresh session.
  const visit = useLocation().key
  useDocumentTitle(chapter ? `${chapter.number} ${chapter.titleKo} · Listening` : 'Listening')
  if (!chapter || listening.length === 0) return <NotFoundPage />
  return <ListeningSession key={`${chapter.id}:${visit}`} chapterNumber={chapter.number} titleKo={chapter.titleKo} items={listening} />
}

function ListeningSession({ chapterNumber, titleKo, items }: { chapterNumber: number; titleKo: string; items: ListeningItem[] }) {
  const [index, setIndex] = useState(0)
  // Each item's choices in a shuffled order, fixed for this visit, so the answer's position teaches nothing.
  const [orders] = useState(() => new Map(items.map((i) => [i.id, shuffle(i.choices)])))
  const [picked, setPicked] = useState<ChoiceId | null>(null)
  const [scriptOpen, setScriptOpen] = useState(false)
  const [heard, setHeard] = useState(false)
  const [results, setResults] = useState<Result[]>([])
  const [speed, setSpeed] = useListeningSpeed()
  const nextRef = useRef<HTMLButtonElement>(null)

  const item = items[index]
  const choices = item ? orders.get(item.id)! : []
  const exitTo = `/learn/${chapterNumber}#listening`

  function choose(id: ChoiceId) {
    if (!item || picked !== null) return
    setPicked(id)
    setResults((r) => [...r, { correct: id === item.correctChoiceId, by: scriptOpen ? 'script' : heard ? 'listening' : 'neither' }])
  }

  function next() {
    stopSpeaking()
    setIndex((i) => i + 1)
    setPicked(null)
    setScriptOpen(false)
    setHeard(false)
  }

  useEffect(() => {
    if (picked !== null) nextRef.current?.focus()
  }, [picked])

  // Keys: 1–4 choose an answer; Enter (on Next) continues.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!item || picked !== null || event.altKey || event.ctrlKey || event.metaKey) return
      const n = Number(event.key)
      if (n >= 1 && n <= 4) {
        event.preventDefault()
        choose(choices[n - 1].id)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const answered = picked !== null
  const showScript = answered || scriptOpen

  return (
    <>
      <header className={drill.bar}>
        <Link to={exitTo} className={drill.exit}>
          <span aria-hidden="true">✕</span> Exit
        </Link>
        <p className={drill.barTitle}>
          <span className={drill.num}>{chapterNumber}</span> <span lang="ko">{titleKo}</span>
          <span className={drill.barSub}> · Listening</span>
        </p>
      </header>

      <main id="main" className={drill.main}>
        <h1 className={drill.visuallyHidden}>Listening</h1>

        {item ? (
          <>
            <HowItWorks
              id="listening"
              title="How listening works"
              steps={[
                { text: 'Press Play to hear the Korean. Play it as often as you like, at Slow or Normal speed.' },
                { text: 'Choose your answer. The script appears after you answer.', keys: ['1–4'] },
                { text: 'Can’t listen right now? Read the script instead. Those answers are counted separately.' },
                { text: 'Go on to the next one.', keys: ['Enter'] },
              ]}
            />
            <p className={drill.meta}>
              <span className={drill.num}>{index + 1}</span> of <span className={drill.num}>{items.length}</span>
            </p>

            <fieldset className={drill.drill}>
              <legend className={styles.prompt}>{item.promptEn}</legend>
              {item.reviewStatus === 'draft' && <p className={drill.draft}>Draft item · not yet reviewed</p>}

              {/* Keyed by item, so moving on unmounts it, which stops any speech. */}
              <div className={styles.controls}>
                <PlayButton key={item.id} lines={item.script} speed={speed} onHeard={setHeard} />
                <SpeedToggle speed={speed} onChange={setSpeed} />
              </div>

              <div className={drill.choices}>
                {choices.map((choice, i) => {
                  const isAnswer = choice.id === item.correctChoiceId
                  const state = !answered ? 'open' : isAnswer ? 'correct' : choice.id === picked ? 'incorrect' : 'other'
                  return (
                    <button key={choice.id} type="button" className={drill[state]} disabled={answered} onClick={() => choose(choice.id)}>
                      <span className={drill.marker} aria-hidden="true">
                        {MARKERS[i]}
                      </span>
                      <span lang="ko" className={drill.form}>
                        {choice.text}
                      </span>
                      {state === 'correct' && <span className={drill.tag}> {picked === choice.id ? 'Correct' : 'Correct answer'}</span>}
                      {state === 'incorrect' && <span className={drill.tag}> Your answer</span>}
                    </button>
                  )
                })}
              </div>

              {!showScript && (
                <p className={styles.assist}>
                  <button type="button" className={buttons.textButton} onClick={() => setScriptOpen(true)}>
                    Read the script instead
                  </button>{' '}
                  For when you can’t listen. Counted separately from listening.
                </p>
              )}
            </fieldset>

            {showScript && (
              <section className={styles.script} aria-label="Script">
                <h2 className={styles.scriptTitle}>Script{!answered && ' (read before answering)'}</h2>
                <ul className={styles.lines}>
                  {item.script.map((line, i) => (
                    <li key={i}>
                      {line.speaker && <span className={styles.speaker}>{line.speaker === 'man' ? 'Man' : 'Woman'}: </span>}
                      <span lang="ko">{line.ko}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.english}>{item.scriptEn}</p>
              </section>
            )}

            {answered && (
              <div className={drill.feedback} role="status">
                <p className={drill.result}>{picked === item.correctChoiceId ? 'Right.' : 'Not quite.'}</p>
                <p>{item.explanation}</p>
              </div>
            )}

            <div className={drill.controls}>
              {answered && (
                <button ref={nextRef} type="button" className={buttons.primary} onClick={next}>
                  {index + 1 < items.length ? 'Next' : 'See results'}
                </button>
              )}
            </div>
          </>
        ) : (
          <ListeningDone results={results} exitTo={exitTo} again={`/learn/${chapterNumber}/listening`} />
        )}
      </main>
    </>
  )
}

/** The end of a session: answers by ear, with the script, and without playing the sound are reported apart, never added together. */
function ListeningDone({ results, exitTo, again }: { results: Result[]; exitTo: string; again: string }) {
  const heard = results.filter((r) => r.by === 'listening')
  const read = results.filter((r) => r.by === 'script')
  const neither = results.filter((r) => r.by === 'neither')
  const right = (rs: Result[]) => rs.filter((r) => r.correct).length
  return (
    <section className={drill.done} aria-labelledby="listening-done">
      <h2 id="listening-done" className={drill.doneTitle}>
        Listening done
      </h2>
      {heard.length > 0 && (
        <p>
          By listening: <span className={drill.num}>{right(heard)}</span> of <span className={drill.num}>{heard.length}</span> right.
        </p>
      )}
      {read.length > 0 && (
        <p>
          With the script: <span className={drill.num}>{right(read)}</span> of <span className={drill.num}>{read.length}</span> right. These
          are counted separately, because reading is not listening.
        </p>
      )}
      {neither.length > 0 && (
        <p>
          Without hearing it: <span className={drill.num}>{right(neither)}</span> of <span className={drill.num}>{neither.length}</span> right.
          These are counted separately, because the sound didn’t play before you answered.
        </p>
      )}
      <p className={drill.meta}>Listening practice isn’t saved yet. It doesn’t change your chapter progress or exam results.</p>
      <div className={drill.controls}>
        <Link to={exitTo} className={buttons.secondary}>
          Back to chapter
        </Link>
        <Link to={again} className={buttons.primary}>
          Listen again
        </Link>
      </div>
    </section>
  )
}
