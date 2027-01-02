import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { NotFoundPage } from '../../components/NotFoundPage'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { getChapterByNumber, type ListeningItem } from '../../content'
import { useChapterContent } from '../../content/useChapterContent'
import { useLearnerData } from '../../data/learnerDataContext'
import { parseChapterNumber } from '../../domain/chapterNumber'
import type { ListeningAnswer } from '../../domain/learnerData'
import { shuffle } from '../../domain/random'
import { AnswerChoices } from '../../practice/AnswerChoices'
import { ReportProblem } from '../../practice/ReportProblem'
import { HowItWorks } from '../../practice/HowItWorks'
import drill from '../../practice/practiceScreen.module.css'
import { stopSpeaking } from '../../practice/speech'
import { defaultMakeId } from '../../domain/random'
import { PlayButton } from './PlayButton'
import { SpeedToggle } from './SpeedToggle'
import { useListeningSpeed } from './useListeningSpeed'
import styles from './ListeningPage.module.css'

type Result = Pick<ListeningAnswer, 'itemId' | 'correct' | 'by'>

/**
 * Listening practice: hear an original Korean script, then answer. The script and answer stay hidden until you
 * answer, unless you choose to read the script. Answers with the script, or without playing the sound, are counted
 * separately from listening. Each answer is saved, but never counts toward mastery or Mistakes.
 */
export function ListeningPage() {
  const chapterNumber = parseChapterNumber(useParams().chapterNumber)
  const chapter = chapterNumber === null ? undefined : getChapterByNumber(chapterNumber)
  const { listening = [] } = useChapterContent(chapter?.id ?? '')
  // A new visit to the same address ("Listen again") starts a fresh session.
  const visit = useLocation().key
  useDocumentTitle(chapter ? `${chapter.number} ${chapter.titleKo} · Listening` : 'Listening')
  if (!chapter || listening.length === 0) return <NotFoundPage />
  return (
    <ListeningSession
      key={`${chapter.id}:${visit}`}
      title={
        <>
          <span className={drill.num}>{chapter.number}</span> <span lang="ko">{chapter.titleKo}</span>
          <span className={drill.barSub}> · Listening</span>
        </>
      }
      items={listening}
      exitTo={`/learn/${chapter.number}#listening`}
      exitLabel="Back to chapter"
      again={`/learn/${chapter.number}/listening`}
    />
  )
}

interface SessionProps {
  /** Shown in the top bar. */
  title: ReactNode
  items: ListeningItem[]
  exitTo: string
  exitLabel: string
  /** The address that starts a fresh session. */
  again: string
}

/** One session, which can be followed by a round of just the items missed in it. */
export function ListeningSession({ items, ...rest }: SessionProps) {
  const [round, setRound] = useState({ number: 1, items })
  return <ListeningRound key={round.number} {...rest} items={round.items} onRepeat={(missed) => setRound({ number: round.number + 1, items: missed })} />
}

function ListeningRound({ title, items, exitTo, exitLabel, again, onRepeat }: SessionProps & { onRepeat: (missed: ListeningItem[]) => void }) {
  const { recordListeningAnswer } = useLearnerData()
  const [index, setIndex] = useState(0)
  // Each item's choices in a shuffled order, fixed for this visit, so the answer's position teaches nothing.
  const [orders] = useState(() => new Map(items.map((i) => [i.id, shuffle(i.choices)])))
  /** Chosen, not submitted yet. */
  const [selected, setSelected] = useState<string | null>(null)
  /** The submitted answer. */
  const [picked, setPicked] = useState<string | null>(null)
  const [scriptOpen, setScriptOpen] = useState(false)
  const [heard, setHeard] = useState(false)
  const [results, setResults] = useState<Result[]>([])
  const [speed, setSpeed] = useListeningSpeed()
  const nextRef = useRef<HTMLButtonElement>(null)

  const item = items[index]
  const choices = item ? orders.get(item.id)! : []

  function submit(id: string) {
    if (!item || picked !== null) return
    setPicked(id)
    const result: Result = { itemId: item.id, correct: id === item.correctChoiceId, by: scriptOpen ? 'script' : heard ? 'listening' : 'neither' }
    setResults((r) => [...r, result])
    void recordListeningAnswer({ id: defaultMakeId(), chapterId: item.chapterId, ...result, answeredAt: new Date().toISOString() })
  }

  function next() {
    stopSpeaking()
    setIndex((i) => i + 1)
    setSelected(null)
    setPicked(null)
    setScriptOpen(false)
    setHeard(false)
  }

  useEffect(() => {
    if (picked !== null) nextRef.current?.focus()
  }, [picked])

  const answered = picked !== null
  const showScript = answered || scriptOpen

  return (
    <>
      <header className={drill.bar}>
        <Link to={exitTo} className={drill.exit}>
          <span aria-hidden="true">✕</span> Exit
        </Link>
        <p className={drill.barTitle}>
          {title}
        </p>
        {item && (
          <HowItWorks
            inBar
            title="How listening works"
            steps={[
              { text: 'Play the Korean as often as you like.' },
              { text: 'Choose an answer.', keys: ['1–4'] },
              { text: 'Submit it.', keys: ['Enter'] },
              { text: 'Go on.', keys: ['Enter'] },
            ]}
          />
        )}
      </header>

      <main id="main" className={drill.main}>
        <h1 className={drill.visuallyHidden}>Listening</h1>

        {item ? (
          <>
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

              <AnswerChoices
                key={`answers-${item.id}`}
                choices={choices.map((c) => ({ value: c.id, text: c.text }))}
                correct={item.correctChoiceId}
                selected={selected}
                submitted={picked}
                onSelect={setSelected}
                onSubmit={submit}
              />

              {!showScript && (
                <p className={styles.assist}>
                  <button type="button" className={`${buttons.textButton} ${styles.scriptButton}`} onClick={() => setScriptOpen(true)}>
                    Read the script instead
                  </button>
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
            {answered && <ReportProblem key={`report-${item.id}`} item={item} />}
          </>
        ) : (
          <ListeningDone results={results} items={items} exitTo={exitTo} exitLabel={exitLabel} again={again} onRepeat={onRepeat} />
        )}
      </main>
    </>
  )
}

/** The end of a session: answers by ear, with the script, and without playing the sound are reported apart, never added together. */
function ListeningDone({ results, items, exitTo, exitLabel, again, onRepeat }: Omit<SessionProps, 'title'> & { results: Result[]; onRepeat: (missed: ListeningItem[]) => void }) {
  const missed = items.filter((item) => results.some((r) => r.itemId === item.id && !r.correct))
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
      <div className={drill.controls}>
        <Link to={exitTo} className={buttons.secondary}>
          {exitLabel}
        </Link>
        {missed.length > 0 ? (
          <button type="button" className={buttons.primary} onClick={() => onRepeat(missed)}>
            Repeat {missed.length} missed
          </button>
        ) : (
          <Link to={again} className={buttons.primary}>
            Listen again
          </Link>
        )}
      </div>
    </section>
  )
}
