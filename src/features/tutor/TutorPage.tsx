import { Fragment, useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { getChapterByNumber, studyAnchorId, type Chapter, type Lesson, type RoleplayPreset } from '../../content'
import { useChapterContent } from '../../content/useChapterContent'
import { NotFoundPage } from '../../components/NotFoundPage'
import { PageHeader } from '../../components/PageHeader'
import { Notice } from '../../components/Notice'
import buttons from '../../components/buttons.module.css'
import { useLearnerData } from '../../data/learnerDataContext'
import { learnerReplies, summarizeTutor, TUTOR_REPLY_LIMIT, type TutorSession, type TutorSettings } from '../../domain/tutor'
import { parseChapterNumber } from '../../domain/chapterNumber'
import { loadTutorCode, rememberTutorCode } from '../../tutor/accessCode'
import { requestTutor } from '../../tutor/client'
import { HowItWorks } from '../../practice/HowItWorks'
import { SpeakButton } from '../../practice/SpeakButton'
import { SaveCorrectionButton } from './SaveCorrectionButton'
import links from '../../components/links.module.css'
import styles from './TutorPage.module.css'

export function TutorPage() {
  const number = parseChapterNumber(useParams().chapterNumber)
  const chapter = number === null ? undefined : getChapterByNumber(number)
  const { lesson, roleplays = [] } = useChapterContent(chapter?.id ?? '')
  if (!chapter) return <NotFoundPage />
  if (!lesson) return <Notice><p>This chapter needs lesson content before AI practice is available.</p><Link to="/learn" className={links.go}>Choose an available chapter</Link></Notice>
  return <TutorWorkspace key={chapter.id} chapter={chapter} lesson={lesson} presets={roleplays} />
}

/** Set in the scenario list when you write your own role and goal. */
const CUSTOM = 'custom'

function TutorWorkspace({ chapter, lesson, presets }: { chapter: Chapter; lesson: Lesson; presets: RoleplayPreset[] }) {
  const { data, saveTutorSession } = useLearnerData()
  const history = data.tutorSessions.filter((s) => s.chapterId === chapter.id)
  // A saved correction links back to its conversation with ?session=…; otherwise the latest one opens.
  // A grammar point or a mistake links here with ?focus=<concept id>: a new grammar session on that point, ready to start.
  const [searchParams, setSearchParams] = useSearchParams()
  const [focusPoint] = useState(() => lesson.grammar.find((g) => g.conceptId === searchParams.get('focus')))
  const [selectedId, setSelectedId] = useState<string | null>(
    () => focusPoint ? null : (history.find((s) => s.id === searchParams.get('session')) ?? history.at(-1))?.id ?? null,
  )
  const session = history.find((s) => s.id === selectedId)
  // Role-play starts from the chapter's first ready-made scenario; you can pick another or write your own.
  const [scenarioId, setScenarioId] = useState(presets[0]?.id ?? CUSTOM)
  const scenario = presets.find((p) => p.id === scenarioId)
  const [settings, setSettings] = useState<TutorSettings>({
    mode: 'grammar', focus: focusPoint?.pattern ?? '',
    agentRole: presets[0]?.agentRole ?? '친절한 동료',
    learnerGoal: presets[0]?.learnerGoal ?? `${chapter.titleKo}에 대해 이야기하는 초급 학습자`,
  })
  /** Fills the new session's settings from a scenario. Only the setup changes: nothing is sent, nothing saved. */
  function chooseScenario(id: string, mode: TutorSettings['mode'] = settings.mode) {
    setScenarioId(id)
    const preset = presets.find((p) => p.id === id)
    setSettings(preset ? { mode, focus: preset.focus, agentRole: preset.agentRole, learnerGoal: preset.learnerGoal } : { ...settings, mode })
  }
  const needsCode = Boolean(import.meta.env.VITE_TUTOR_API_URL)
  const [accessCode, setAccessCode] = useState(loadTutorCode)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const controller = useRef<AbortController | null>(null)
  const pending = useRef(false)
  const attempt = useRef<{ payload: string; id: string } | null>(null)
  const replyRef = useRef<HTMLElement>(null)
  const draftRef = useRef<HTMLTextAreaElement>(null)
  const count = learnerReplies(session?.turns ?? [])
  const complete = count >= TUTOR_REPLY_LIMIT
  const currentSettings = session?.settings ?? settings
  const summary = summarizeTutor(session?.turns ?? [])

  useEffect(() => () => controller.current?.abort(), [])
  useEffect(() => { if (session?.turns.length) replyRef.current?.focus() }, [session?.turns.length, selectedId])

  async function send() {
    if ((needsCode && !accessCode.trim()) || pending.current || complete || (session && !draft.trim())) return
    pending.current = true
    setBusy(true)
    setProblem(null)
    const abort = new AbortController()
    controller.current = abort
    try {
      const user = session ? draft.trim() : null
      if (needsCode) rememberTutorCode(accessCode.trim())
      const request = {
        settings: currentSettings,
        context: {
          chapterNumber: chapter.number, title: chapter.titleKo,
          vocabulary: lesson.vocabulary.flatMap((g) => g.items.map((i) => i.ko)).slice(0, 80),
          grammar: lesson.grammar.map((g) => ({ id: g.conceptId, pattern: g.pattern, meaning: g.meaningEn, explanation: g.explanationEn, rules: g.rules, notes: g.notes })),
        },
        // Saved reply times stay on this device; the tutor only needs what was said.
        turns: (session?.turns ?? []).map(({ user: said, reply: answer }) => ({ user: said, reply: answer })),
        message: user,
      }
      const payload = JSON.stringify(request)
      if (attempt.current?.payload !== payload) attempt.current = { payload, id: crypto.randomUUID() }
      const reply = await requestTutor(request, abort.signal, needsCode ? accessCode.trim() : '', attempt.current.id)
      if (abort.signal.aborted) return
      const next: TutorSession = {
        id: session?.id ?? crypto.randomUUID(), chapterId: chapter.id,
        startedAt: session?.startedAt ?? new Date().toISOString(), settings: currentSettings,
        // `at` records when you replied, so the Dashboard counts it as study today. The opening has none.
        turns: [...(session?.turns ?? []), user === null ? { user, reply } : { user, reply, at: new Date().toISOString() }],
      }
      await saveTutorSession(next)
      setSelectedId(next.id)
      // From here on, a reload reopens this conversation instead of setting up another one.
      if (!session && searchParams.has('focus')) setSearchParams({ session: next.id }, { replace: true })
      attempt.current = null
      setDraft('')
      if (draftRef.current) draftRef.current.style.height = ''
    } catch (error) {
      if (!abort.signal.aborted) setProblem(error instanceof Error ? error.message : 'The tutor could not answer. Try again.')
    } finally {
      if (!abort.signal.aborted) { setBusy(false); pending.current = false }
    }
  }

  return (
    <>
      <PageHeader title="AI grammar & role-play" gloss={`Chapter ${chapter.number} · ${chapter.titleKo}`} />
      {!session && <p className={styles.intro}>Practice one short turn at a time. Replies and corrections are AI suggestions, separate from your exam scores.</p>}
      <div className={`${links.group} ${styles.pageLinks}`}>
        <Link className={links.back} to={`/learn/${chapter.number}${focusPoint ? `#${studyAnchorId(focusPoint.conceptId)}` : ''}`}>Back to the lesson</Link>
        {data.savedCorrections.length > 0 && <Link className={links.go} to="/practice/corrections">Practice saved corrections ({data.savedCorrections.length})</Link>}
      </div>
      {needsCode && <div className={styles.history}>
        <label htmlFor="tutor-code">Private tutor code</label>
        <input id="tutor-code" type="password" autoComplete="off" spellCheck={false} maxLength={256} value={accessCode} disabled={busy} onChange={(e) => setAccessCode(e.target.value)} aria-describedby="tutor-code-note" />
        <p id="tutor-code-note" className={styles.meta}>Your personal access code, separate from the Gemini API key. Kept only in this tab; excluded from progress and backups.</p>
      </div>}
      {history.length > 0 && <div className={styles.history}>
        <label htmlFor="tutor-history">Saved sessions</label>
        <select id="tutor-history" value={selectedId ?? ''} disabled={busy || !!draft} onChange={(e) => { setSelectedId(e.target.value || null); setProblem(null) }}>
          <option value="">New session</option>
          {history.map((s) => <option key={s.id} value={s.id}>{sessionDate(s.startedAt)} · {s.settings.mode === 'roleplay' ? 'Role-play' : 'Grammar'} · {learnerReplies(s.turns)}/{TUTOR_REPLY_LIMIT} replies</option>)}
        </select>
      </div>}
      {!session && <section className={styles.setup} aria-label="Practice setup">
        <label htmlFor="tutor-mode">Practice mode</label>
        <select
          id="tutor-mode"
          value={settings.mode}
          disabled={busy}
          onChange={(e) => {
            const mode = e.target.value as TutorSettings['mode']
            // Switching to role-play applies the chosen scenario, including its grammar focus.
            if (mode === 'roleplay' && scenario) chooseScenario(scenario.id, mode)
            else setSettings({ ...settings, mode })
          }}
        >
          <option value="grammar">Grammar practice</option><option value="roleplay">Role-play</option>
        </select>
        {settings.mode === 'roleplay' && presets.length > 0 && <>
          <label htmlFor="tutor-scenario">Scenario</label>
          <select id="tutor-scenario" value={scenarioId} disabled={busy} onChange={(e) => chooseScenario(e.target.value)} aria-describedby={scenario ? 'tutor-situation' : undefined}>
            {presets.map((p) => <option key={p.id} value={p.id}>{p.titleEn}</option>)}
            <option value={CUSTOM}>Write my own</option>
          </select>
          {scenario && <p id="tutor-situation" className={styles.situation}>{scenario.situationEn}</p>}
        </>}
        <label htmlFor="tutor-focus">Grammar focus</label>
        <select id="tutor-focus" value={settings.focus} disabled={busy} onChange={(e) => setSettings({ ...settings, focus: e.target.value })}>
          <option value="">Mix this chapter’s grammar</option>
          {lesson.grammar.map((g) => <option key={g.conceptId} value={g.pattern}>{g.pattern}</option>)}
        </select>
        {settings.mode === 'roleplay' && <>
          <label htmlFor="tutor-role">Tutor’s role</label>
          {/* Editing either box makes it your own scenario; the ready-made one stays in the list to pick again. */}
          <input id="tutor-role" lang="ko" value={settings.agentRole} maxLength={200} disabled={busy} onChange={(e) => { setScenarioId(CUSTOM); setSettings({ ...settings, agentRole: e.target.value }) }} />
          <label htmlFor="tutor-goal">Your role and goal</label>
          <textarea id="tutor-goal" lang="ko" value={settings.learnerGoal} maxLength={300} disabled={busy} onChange={(e) => { setScenarioId(CUSTOM); setSettings({ ...settings, learnerGoal: e.target.value }) }} />
        </>}
        <p className={styles.meta}>Role-play uses one or two Korean sentences. If needed, a short English correction follows. After eight of your replies, you’ll see up to three recurring mistakes and a tip for each.</p>
        <p className={styles.privacy}>Starting sends this chapter’s vocabulary and grammar, your settings, and this session’s messages to your tutor backend and Google Gemini. The hosted tutor runs on Cloudflare and temporarily caches AI replies with a 15-minute recovery window for duplicate sends. Conversations are saved in this browser and included in backups; so are corrections you choose to save for practice. Google may use free-tier conversations to improve its products. Avoid personal or confidential details.</p>
        <div><button type="button" className={buttons.primary} disabled={busy || (needsCode && !accessCode.trim()) || !settings.agentRole.trim() || !settings.learnerGoal.trim()} onClick={send}>{busy ? 'Starting…' : 'Start AI practice'}</button></div>
        <p className={styles.meta}>Uses a Gemini Free Tier project. The hosted allowance is 20 requests per UTC hour and 60 per UTC day. A full eight-reply session uses nine requests, including the opening. Failed AI calls count; recovered duplicate sends do not. Provider quota may run out sooner. Practice then waits instead of switching to a paid provider.</p>
      </section>}
      {session && <>
        <HowItWorks
          id="ai-tutor"
          title="How AI practice works"
          steps={[
            { text: 'Write a short reply in Korean. One or two sentences is enough.' },
            { text: 'Send it. Shift + Enter starts a new line.', keys: ['Enter'] },
            { text: 'If something could be said better, a correction appears under your message.' },
            { text: `After ${TUTOR_REPLY_LIMIT} replies, you see the mistakes you made most, with a tip for each.` },
          ]}
        />
        {/* DESIGN.md "AI tutor": the mode and progress pips, then the chat. */}
        <div className={styles.sessionBar}>
          <span className={styles.mode}>
            {currentSettings.mode === 'roleplay' ? 'Role-play' : 'Grammar practice'}
            {currentSettings.focus && <span lang="ko"> · {currentSettings.focus}</span>}
          </span>
          <span className={styles.progress}>
            <span className={styles.pips} aria-hidden="true">
              {Array.from({ length: TUTOR_REPLY_LIMIT }, (_, i) => <span key={i} className={i < count ? styles.pipOn : styles.pip} />)}
            </span>
            <span className={styles.count}>{count} of {TUTOR_REPLY_LIMIT} replies</span>
          </span>
        </div>
        {/* Keyed by session, so opening another conversation stops a reply that is still being read aloud. */}
        <ol key={session.id} className={styles.conversation} aria-label="Practice conversation">
          {session.turns.map((turn, i) => <Fragment key={i}>
            {turn.user !== null && <li className={styles.rowLearner}>
              <section className={styles.learner} aria-label={`Your reply ${i}`}>
                <p lang="ko" className={styles.bubbleText}>{turn.user}</p>
              </section>
              {/* The correction belongs to your own message, so it hangs right under it. */}
              {turn.reply.correction && <div className={styles.correction}>
                <div className={styles.heard}>
                  <p><span className={styles.better}>Better:</span> <strong lang="ko">{turn.reply.correction.corrected}</strong></p>
                  <SpeakButton text={turn.reply.correction.corrected} label={`better version of your reply ${i}`} />
                </div>
                <p className={styles.why}>{turn.reply.correction.explanationEn}</p>
                <SaveCorrectionButton session={session} turnIndex={i} />
              </div>}
            </li>}
            <li className={styles.rowTutor}>
              {currentSettings.mode === 'roleplay' && <span className={styles.speaker} lang="ko">{currentSettings.agentRole}</span>}
              <section ref={i === session.turns.length - 1 ? replyRef : undefined} tabIndex={-1} className={styles.tutor} aria-label={`Tutor reply ${i + 1}`}>
                <div className={styles.heard}>
                  <p lang="ko" className={styles.korean}>{turn.reply.replyKo}</p>
                  {/* Named by position, not text: a reply can be several sentences long. */}
                  <SpeakButton text={turn.reply.replyKo} label={`tutor reply ${i + 1}`} />
                </div>
                {turn.reply.explanationEn && <p className={styles.gloss}>{turn.reply.explanationEn}</p>}
              </section>
            </li>
          </Fragment>)}
          {/* Your message goes up straight away; if sending fails it returns to the box (nothing is saved until the reply arrives). */}
          {busy && draft.trim() && <li className={styles.rowLearner}>
            <section className={`${styles.learner} ${styles.sending}`} aria-label="Your reply, sending">
              <p lang="ko" className={styles.bubbleText}>{draft.trim()}</p>
            </section>
          </li>}
          {busy && <li className={styles.rowTutor} aria-hidden="true">
            <div className={`${styles.tutor} ${styles.typing}`}><span /><span /><span /></div>
          </li>}
        </ol>
        {!complete ? <form className={styles.composer} onSubmit={(e) => { e.preventDefault(); void send() }}>
          <label htmlFor="tutor-reply" className={styles.visuallyHidden}>Your reply in Korean</label>
          <textarea
            ref={draftRef}
            id="tutor-reply"
            lang="ko"
            rows={1}
            placeholder="한국어로 대답해 보세요."
            value={busy ? '' : draft}
            maxLength={1000}
            disabled={busy}
            onChange={(e) => {
              setDraft(e.target.value)
              // Grow with the text, up to about four lines.
              e.target.style.height = 'auto'
              e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`
            }}
            onKeyDown={(e) => {
              // Enter sends; Shift+Enter is a new line. Never send mid-syllable while a Korean keyboard is composing.
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                void send()
              }
            }}
          />
          <button type="submit" className={buttons.primary} aria-label="Send reply" disabled={busy || (needsCode && !accessCode.trim()) || !draft.trim()}>Send</button>
        </form> : <section className={styles.summary} aria-label="Session summary">
          <h2>Session complete</h2>
          <p>Your most frequent recorded mistakes and one tip for each:</p>
          {summary.length ? <ol>{summary.map((item) => <li key={item.turnIndex}><strong>{item.pattern} · {item.count} {item.count === 1 ? 'time' : 'times'}</strong><p lang="ko">{item.example}</p><p>{item.tip}</p><SaveCorrectionButton session={session} turnIndex={item.turnIndex} /></li>)}</ol> : <p>No corrections were recorded. Well done! That is not a teacher’s assessment of mastery.</p>}
          {summary.length > 0 && summary.length < 3 && <p>Only {summary.length} mistake {summary.length === 1 ? 'pattern was' : 'patterns were'} recorded; no extra mistakes were invented.</p>}
          <button type="button" className={buttons.secondary} onClick={() => setSelectedId(null)}>Start a new session</button>
        </section>}
      </>}
      {busy && <p role="status" className={session ? styles.visuallyHidden : undefined}>{session ? 'The tutor is answering…' : 'Waiting for the tutor…'}</p>}
      {problem && <p role="alert" className={styles.error}>{problem}</p>}
    </>
  )
}

/** "Mon 1 Dec, 2:38 am": short and readable, for the saved-session list. */
function sessionDate(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
}
