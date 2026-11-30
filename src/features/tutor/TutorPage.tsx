import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getChapterByNumber, type Chapter, type Lesson } from '../../content'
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
import styles from './TutorPage.module.css'

export function TutorPage() {
  const number = parseChapterNumber(useParams().chapterNumber)
  const chapter = number === null ? undefined : getChapterByNumber(number)
  const { lesson } = useChapterContent(chapter?.id ?? '')
  if (!chapter) return <NotFoundPage />
  if (!lesson) return <Notice><p>This chapter needs lesson content before AI practice is available.</p><Link to="/learn">Choose an available chapter</Link></Notice>
  return <TutorWorkspace key={chapter.id} chapter={chapter} lesson={lesson} />
}

function TutorWorkspace({ chapter, lesson }: { chapter: Chapter; lesson: Lesson }) {
  const { data, saveTutorSession } = useLearnerData()
  const history = data.tutorSessions.filter((s) => s.chapterId === chapter.id)
  const [selectedId, setSelectedId] = useState<string | null>(() => history.at(-1)?.id ?? null)
  const session = history.find((s) => s.id === selectedId)
  const [settings, setSettings] = useState<TutorSettings>({
    mode: 'grammar', focus: '',
    agentRole: chapter.number === 16 ? '부동산 직원' : '친절한 동료',
    learnerGoal: chapter.number === 16 ? '회사 근처의 저렴한 원룸을 찾는 외국인 근로자' : `${chapter.titleKo}에 대해 이야기하는 초급 학습자`,
  })
  const needsCode = Boolean(import.meta.env.VITE_TUTOR_API_URL)
  const [accessCode, setAccessCode] = useState(loadTutorCode)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<string | null>(null)
  const controller = useRef<AbortController | null>(null)
  const pending = useRef(false)
  const replyRef = useRef<HTMLElement>(null)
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
      const reply = await requestTutor({
        settings: currentSettings,
        context: {
          chapterNumber: chapter.number, title: chapter.titleKo,
          vocabulary: lesson.vocabulary.flatMap((g) => g.items.map((i) => i.ko)).slice(0, 80),
          grammar: lesson.grammar.map((g) => ({ id: g.conceptId, pattern: g.pattern, explanation: g.explanationEn })),
        },
        turns: session?.turns ?? [], message: user,
      }, abort.signal, needsCode ? accessCode.trim() : '')
      if (abort.signal.aborted) return
      const next: TutorSession = {
        id: session?.id ?? crypto.randomUUID(), chapterId: chapter.id,
        startedAt: session?.startedAt ?? new Date().toISOString(), settings: currentSettings,
        turns: [...(session?.turns ?? []), { user, reply }],
      }
      await saveTutorSession(next)
      setSelectedId(next.id)
      setDraft('')
    } catch (error) {
      if (!abort.signal.aborted) setProblem(error instanceof Error ? error.message : 'The tutor could not answer. Try again.')
    } finally {
      if (!abort.signal.aborted) { setBusy(false); pending.current = false }
    }
  }

  return (
    <>
      <PageHeader title="AI grammar & role-play" gloss={`Chapter ${chapter.number} · ${chapter.titleKo}`} />
      <p className={styles.intro}>Practice one short turn at a time. Replies and corrections are AI suggestions, separate from your exam scores.</p>
      <Link className={styles.back} to={`/learn/${chapter.number}`}>Back to the lesson</Link>
      {needsCode && <div className={styles.history}>
        <label htmlFor="tutor-code">Private tutor code</label>
        <input id="tutor-code" type="password" autoComplete="off" spellCheck={false} maxLength={256} value={accessCode} disabled={busy} onChange={(e) => setAccessCode(e.target.value)} aria-describedby="tutor-code-note" />
        <p id="tutor-code-note" className={styles.meta}>Your personal access code, separate from the Gemini API key. Kept only in this tab; excluded from progress and backups.</p>
      </div>}
      {history.length > 0 && <div className={styles.history}>
        <label htmlFor="tutor-history">Saved sessions</label>
        <select id="tutor-history" value={selectedId ?? ''} disabled={busy || !!draft} onChange={(e) => { setSelectedId(e.target.value || null); setProblem(null) }}>
          <option value="">New session</option>
          {history.map((s) => <option key={s.id} value={s.id}>{new Date(s.startedAt).toLocaleString()} · {s.settings.mode === 'roleplay' ? 'Role-play' : 'Grammar'} · {learnerReplies(s.turns)}/8 replies</option>)}
        </select>
      </div>}
      {!session && <section className={styles.setup} aria-label="Practice setup">
        <label htmlFor="tutor-mode">Practice mode</label>
        <select id="tutor-mode" value={settings.mode} disabled={busy} onChange={(e) => setSettings({ ...settings, mode: e.target.value as TutorSettings['mode'] })}>
          <option value="grammar">Grammar practice</option><option value="roleplay">Role-play</option>
        </select>
        <label htmlFor="tutor-focus">Grammar focus</label>
        <select id="tutor-focus" value={settings.focus} disabled={busy} onChange={(e) => setSettings({ ...settings, focus: e.target.value })}>
          <option value="">Mix this chapter’s grammar</option>
          {lesson.grammar.map((g) => <option key={g.conceptId} value={g.pattern}>{g.pattern}</option>)}
        </select>
        {settings.mode === 'roleplay' && <>
          <label htmlFor="tutor-role">Tutor’s role</label>
          <input id="tutor-role" value={settings.agentRole} maxLength={200} disabled={busy} onChange={(e) => setSettings({ ...settings, agentRole: e.target.value })} />
          <label htmlFor="tutor-goal">Your role and goal</label>
          <textarea id="tutor-goal" value={settings.learnerGoal} maxLength={300} disabled={busy} onChange={(e) => setSettings({ ...settings, learnerGoal: e.target.value })} />
        </>}
        <p className={styles.meta}>Role-play uses one or two Korean sentences. If needed, a short English correction follows. After eight of your replies, you’ll see up to three recurring mistakes and a tip for each.</p>
        <p className={styles.privacy}>Starting sends this chapter’s vocabulary and grammar, your settings, and this session’s messages to your tutor backend and Google Gemini. The hosted tutor runs on Cloudflare. Conversations are saved in this browser and included in backups. Google may use free-tier conversations to improve its products. Avoid personal or confidential details.</p>
        <div><button type="button" className={buttons.primary} disabled={busy || (needsCode && !accessCode.trim()) || !settings.agentRole.trim() || !settings.learnerGoal.trim()} onClick={send}>{busy ? 'Starting…' : 'Start AI practice'}</button></div>
        <p className={styles.meta}>Uses a Gemini Free Tier project with usage limits. If its quota runs out, practice waits instead of switching to a paid provider.</p>
      </section>}
      {session && <>
        <p className={styles.progress}>{currentSettings.mode === 'roleplay' ? 'Role-play' : 'Grammar practice'} · {count} of {TUTOR_REPLY_LIMIT} learner replies{currentSettings.focus && ` · ${currentSettings.focus}`}</p>
        <ol className={styles.conversation} aria-label="Practice conversation">
          {session.turns.map((turn, i) => <li key={i}>
            {turn.user !== null && <section className={styles.learner} aria-label={`Your reply ${i}`}><h2>You</h2><p lang="ko">{turn.user}</p></section>}
            <section ref={i === session.turns.length - 1 ? replyRef : undefined} tabIndex={-1} className={styles.tutor} aria-label={`Tutor reply ${i + 1}`}>
              <h2>Tutor</h2><p lang="ko" className={styles.korean}>{turn.reply.replyKo}</p>
              {turn.reply.explanationEn && <p>{turn.reply.explanationEn}</p>}
              {turn.reply.correction && <div className={styles.correction}><p><strong>Correction:</strong> <span lang="ko">{turn.reply.correction.corrected}</span></p><p>{turn.reply.correction.explanationEn}</p></div>}
            </section>
          </li>)}
        </ol>
        {!complete ? <form className={styles.composer} onSubmit={(e) => { e.preventDefault(); void send() }}>
          <label htmlFor="tutor-reply">Your reply in Korean</label>
          <textarea id="tutor-reply" lang="ko" value={draft} maxLength={1000} disabled={busy} onChange={(e) => setDraft(e.target.value)} aria-describedby="reply-note" />
          <p id="reply-note" className={styles.meta}>Take your time. Sending uses the AI service; errors keep your unsent reply here.</p>
          <div><button type="submit" className={buttons.primary} disabled={busy || (needsCode && !accessCode.trim()) || !draft.trim()}>{busy ? 'Tutor is thinking…' : 'Send reply'}</button></div>
        </form> : <section className={styles.summary} aria-label="Session summary">
          <h2>Session complete</h2>
          <p>Your most frequent recorded mistakes and one tip for each:</p>
          {summary.length ? <ol>{summary.map((item) => <li key={item.pattern}><strong>{item.pattern} · {item.count} {item.count === 1 ? 'time' : 'times'}</strong><p lang="ko">{item.example}</p><p>{item.tip}</p></li>)}</ol> : <p>No corrections were recorded. Well done! That is not a teacher’s assessment of mastery.</p>}
          {summary.length > 0 && summary.length < 3 && <p>Only {summary.length} mistake {summary.length === 1 ? 'pattern was' : 'patterns were'} recorded; no extra mistakes were invented.</p>}
          <button type="button" className={buttons.secondary} onClick={() => setSelectedId(null)}>Start a new session</button>
        </section>}
      </>}
      {busy && <p role="status">Waiting for the tutor…</p>}
      {problem && <p role="alert" className={styles.error}>{problem}</p>}
    </>
  )
}
