import { useState } from 'react'
import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { PageHeader } from '../../components/PageHeader'
import { StatusBadge } from '../../components/StatusBadge'
import { chapters, conceptIdsForChapter, getChapter, getConcept } from '../../content'
import { downloadTextFile } from '../../data/download'
import { useLearnerData } from '../../data/learnerDataContext'
import { BACKUP_SNOOZE_DAYS, backupReminderText, dashboardBackupReminder } from '../../domain/backupReminder'
import { weekActivity, weekTotals, type DayActivity } from '../../domain/progress/activity'
import { chapterProgress, percent, type ChapterStatus } from '../../domain/progress/chapterProgress'
import { conceptStats, weakConcepts } from '../../domain/progress/mistakes'
import { currentChapter, nextStep, type NextStep } from '../../domain/progress/nextStep'
import { reviewWaiting } from '../../domain/review/reviewWaiting'
import { isSmartReview } from '../../domain/review/smartReviewId'
import { drillHistory, dueCountsByChapter, wordHistory } from '../../domain/words/spacedReview'
import { OWN_CARDS } from '../../domain/words/ownCards'
import { MOCK_MINUTES, MOCK_SIZE } from '../../domain/mock/mockTest'
import { PracticeConceptButton } from '../../practice/PracticeConceptButton'
import { quizKindLabel } from '../../practice/quizKindLabel'
import links from '../../components/links.module.css'
import styles from './DashboardPage.module.css'

export function DashboardPage() {
  const { data } = useLearnerData()
  // Read the clock once per visit, not on every render.
  const [today] = useState(() => new Date())

  const step = nextStep(data, chapters, conceptIdsForChapter)
  const weak = weakConcepts(data.attempts).slice(0, 3)
  const chapter = currentChapter(data, chapters)
  const progress = chapterProgress(chapter.id, data, conceptIdsForChapter(chapter.id))
  const available = chapters.filter((c) => c.contentStatus === 'available')
  const counts = statusCounts(data, available)
  const week = weekActivity(data, today)
  const totals = weekTotals(week)
  const goingWell = conceptsGoingWell(data)
  const hasQuizzes = data.sessions.length > 0

  return (
    <>
      <PageHeader
        title="오늘의 공부"
        lang="ko"
        eyebrow={today.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}
        gloss="Today's study"
      />

      <NextStepPanel step={step} />
      <BackupReminderPanel now={today} />

      <div className={styles.grid}>
        {/* What to do now and how the week is going on the left; where you stand on the right. On phones, one after the other. */}
        <div className={styles.column}>
          <section className={styles.box} aria-labelledby="to-review-heading">
            <div className={styles.boxHead}>
              <h2 id="to-review-heading" className={styles.boxTitle}>
                To review
              </h2>
              {hasQuizzes && (
                <Link to="/practice/mistakes" className={`${links.go} ${links.small}`}>
                  See all mistakes
                </Link>
              )}
            </div>
            {weak.length > 0 ? (
              <ul className={styles.list}>
                {weak.map((stat) => {
                  const concept = getConcept(stat.conceptId)
                  return (
                    <li key={stat.conceptId} className={styles.listRow}>
                      <div>
                        <p className={styles.strong} lang="ko">
                          {concept?.label ?? stat.conceptId}
                        </p>
                        <p className={styles.gloss}>{concept?.labelEn}</p>
                      </div>
                      <div className={styles.right}>
                        <div>
                          <span className={styles.openPill}>{stat.openMistakes} open</span>
                          <p className={styles.meta}>
                            <span className={styles.num}>
                              {stat.correct}/{stat.total}
                            </span>{' '}
                            correct
                          </p>
                        </div>
                        <PracticeConceptButton conceptId={stat.conceptId} />
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className={styles.meta}>
                {hasQuizzes
                  ? 'No open mistakes. Every concept you missed has since been answered correctly.'
                  : 'Concepts you miss will appear here after your first practice exam.'}
              </p>
            )}
            <SmartReviewRow data={data} today={today} />
          </section>

          {hasStudiedReviews(data) && <DueForReview data={data} today={today} />}

          <section className={styles.box} aria-labelledby="week-heading">
            <h2 id="week-heading" className={styles.boxTitle}>
              This week
            </h2>
            {/* A day counts if you studied anything: a quiz, flashcards, form drills or an AI reply. */}
            <ol className={styles.week}>
              {week.map((day) => (
                <li key={day.date} className={day.studied ? styles.dayActive : styles.day}>
                  <span aria-hidden="true">{day.weekday.slice(0, 1)}</span>
                  <span className={styles.num} aria-hidden="true">
                    {day.studied ? '✓' : '–'}
                  </span>
                  <span className={styles.visuallyHidden}>
                    {day.weekday}: {dayLabel(day)}
                  </span>
                </li>
              ))}
            </ol>
            <p className={styles.meta}>
              <span className={styles.num}>{totals.studyDays}</span> {totals.studyDays === 1 ? 'study day' : 'study days'}
            </p>
            <ul className={styles.weekKinds}>
              <li>
                <span className={styles.num}>{totals.questions}</span> {plural(totals.questions, 'quiz answer')}
              </li>
              <li>
                <span className={styles.num}>{totals.words}</span> {plural(totals.words, 'flashcard')}
              </li>
              <li>
                <span className={styles.num}>{totals.forms}</span> {plural(totals.forms, 'form drill')}
              </li>
              <li>
                <span className={styles.num}>{totals.aiReplies}</span> {plural(totals.aiReplies, 'AI reply', 'AI replies')}
              </li>
            </ul>
            <Link to="/progress" className={`${links.row} ${links.foot}`}>
              See progress over time
            </Link>
          </section>
        </div>

        <div className={styles.column}>
          <section className={styles.box} aria-labelledby="progress-heading">
            <h2 id="progress-heading" className={styles.boxTitle}>
              Chapter progress
            </h2>
            <Link to={`/learn/${chapter.number}`} className={links.row}>
              <span className={`${styles.chapterRow} ${styles.num}`}>{chapter.number}</span>{' '}
              <span className={`${styles.chapterRow} ${styles.chapterName}`} lang="ko">
                {chapter.titleKo}
              </span>{' '}
              <StatusBadge status={progress.status} />
            </Link>
            {progress.latestScore && (
              <p className={styles.meta}>
                Last exam{' '}
                <span className={styles.num}>
                  {progress.latestScore.correct}/{progress.latestScore.total}
                </span>{' '}
                ({percent(progress.latestScore)}%)
              </p>
            )}
            {/*
              Progress counts only chapters you can study now (found from the content folders), so chapters
              still being written never show as "not started". Each is in exactly one group, so the numbers add up.
            */}
            <p className={styles.meta}>
              <span className={styles.num}>{available.length}</span> chapters to study:{' '}
              <span className={styles.num}>{counts.mastered}</span> mastered ·{' '}
              <span className={styles.num}>{counts.practiced}</span> practiced ·{' '}
              <span className={styles.num}>{counts.visited}</span> visited ·{' '}
              <span className={styles.num}>{counts['not-started']}</span> not started
            </p>
            {chapters.length > available.length && (
              <p className={styles.meta}>
                <span className={styles.num}>{chapters.length - available.length}</span> more coming later.
              </p>
            )}
            <Link to="/learn" className={`${links.row} ${links.foot}`}>
              See all {chapters.length} chapters
            </Link>
          </section>

          <MockTestBox data={data} />

          {goingWell.length > 0 && (
            <section className={styles.box} aria-labelledby="well-heading">
              <h2 id="well-heading" className={styles.boxTitle}>
                Going well
              </h2>
              <ul className={styles.recentList}>
                {goingWell.map((r) => (
                  <li key={r.conceptId}>
                    <span lang="ko">{getConcept(r.conceptId)?.label ?? r.conceptId}</span>{' '}
                    <span className={styles.meta}>
                      <span className={styles.num}>
                        {r.correct}/{r.total}
                      </span>{' '}
                      in your last session
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </>
  )
}

/** A way into timed mock tests: resume the one in progress, or start one, with the latest score for context. */
function MockTestBox({ data }: { data: Parameters<typeof chapterProgress>[1] }) {
  const latest = [...data.mockResults].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0]
  return (
    <section className={styles.box} aria-labelledby="mock-heading">
      <h2 id="mock-heading" className={styles.boxTitle}>
        Mock test
      </h2>
      <p className={styles.meta}>
        {data.mockSession
          ? 'You have an unfinished mock test. Its clock is still running.'
          : latest
            ? <>Last mock test <span className={styles.num}>{latest.correctCount}/{latest.totalCount}</span> ({percent({ correct: latest.correctCount, total: latest.totalCount })}%)</>
            : `${MOCK_SIZE} questions from several chapters in ${MOCK_MINUTES} minutes, against the clock.`}
      </p>
      <Link to={data.mockSession ? `/mock/${data.mockSession.id}` : '/mock'} className={`${buttons.secondary} ${styles.start}`}>
        {data.mockSession ? 'Resume mock test' : 'Start a mock test'}
      </Link>
    </section>
  )
}

/** DESIGN.md "To review": the way into Smart review, one session across chapters. Shown only when there is something to review. */
function SmartReviewRow({ data, today }: { data: Parameters<typeof chapterProgress>[1]; today: Date }) {
  const { concepts: weak, due } = reviewWaiting(data, today)
  if (weak + due === 0) return null
  return (
    <div className={styles.smart}>
      <p className={styles.meta}>
        <span className={styles.num}>{weak}</span> weak {plural(weak, 'concept')} and <span className={styles.num}>{due}</span> due{' '}
        {plural(due, 'word or form', 'words and forms')}, in one short session across chapters.
      </p>
      <Link to="/practice/review" className={buttons.secondary}>
        Start smart review
      </Link>
    </div>
  )
}

/** True once you've reviewed any word or drill, recently (facts) or long ago (summaries). */
function hasStudiedReviews(data: Parameters<typeof chapterProgress>[1]): boolean {
  return (
    data.wordReviews.length > 0 ||
    data.drillReviews.length > 0 ||
    Object.keys(data.wordSummaries).length > 0 ||
    Object.keys(data.drillSummaries).length > 0
  )
}

/** DESIGN.md "Word practice": flashcard words and form drills due today, by chapter. Shown once you've used either. */
function DueForReview({ data, today }: { data: Parameters<typeof chapterProgress>[1]; today: Date }) {
  const words = dueCountsByChapter(wordHistory(data), today)
  const forms = dueCountsByChapter(drillHistory(data), today)
  const own = words.get(OWN_CARDS) ?? 0
  const rows = [...new Set([...words.keys(), ...forms.keys()])]
    .map((chapterId) => ({ chapter: getChapter(chapterId), words: words.get(chapterId) ?? 0, forms: forms.get(chapterId) ?? 0 }))
    .filter((row) => row.chapter !== undefined)
    .sort((a, b) => a.chapter!.number - b.chapter!.number)
  return (
    <section className={styles.box} aria-labelledby="review-heading">
      <h2 id="review-heading" className={styles.boxTitle}>
        Due for review
      </h2>
      {rows.length > 0 || own > 0 ? (
        <ul className={styles.list}>
          {rows.map(({ chapter, words, forms }) => (
            <li key={chapter!.id} className={styles.listRow}>
              <span className={styles.strong}>
                <span className={styles.num}>{chapter!.number}</span> <span lang="ko">{chapter!.titleKo}</span>
              </span>
              <span className={styles.dueLinks}>
                {words > 0 && (
                  <Link to={`/learn/${chapter!.number}/words`} className={links.count}>
                    <span className={styles.num}>{words}</span> <span>{words === 1 ? 'word' : 'words'}</span>
                  </Link>
                )}
                {forms > 0 && (
                  <Link to={`/learn/${chapter!.number}/drills`} className={links.count}>
                    <span className={styles.num}>{forms}</span> <span>{forms === 1 ? 'form' : 'forms'}</span>
                  </Link>
                )}
              </span>
            </li>
          ))}
          {own > 0 && (
            <li className={styles.listRow}>
              <span className={styles.strong}>My flashcards</span>
              <Link to="/practice/cards/study" className={links.count}>
                <span className={styles.num}>{own}</span> <span>{plural(own, 'word')}</span>
              </Link>
            </li>
          )}
        </ul>
      ) : (
        <p className={styles.meta}>Nothing due today. Words and forms you studied come back when it's time.</p>
      )}
    </section>
  )
}

function NextStepPanel({ step }: { step: NextStep }) {
  const { label, title, detail, action, to } = describeStep(step)
  return (
    <section className={styles.next} aria-labelledby="next-heading">
      <div>
        <p className={styles.nextLabel}>{label}</p>
        <h2 id="next-heading" className={styles.nextTitle}>
          {title}
        </h2>
        <p className={styles.meta}>{detail}</p>
        {/* A new learner may already be partway through the book, so Chapter 1 is only a suggestion. */}
        {step.kind === 'start-chapter' && step.newLearner && (
          <p className={styles.meta}>
            Already further in the book? <Link to="/learn">Choose your chapter</Link>
          </p>
        )}
        {step.kind === 'resume-quiz' && step.alsoUnfinished && (
          <p className={styles.meta}>
            Also unfinished: {quizKindLabel(step.alsoUnfinished.session)}, Chapter {step.alsoUnfinished.chapter.number}.{' '}
            <Link to={`/quiz/${step.alsoUnfinished.session.id}`}>Resume it</Link>
          </p>
        )}
      </div>
      <Link to={to} className={buttons.primary}>
        {action}
      </Link>
    </section>
  )
}

function describeStep(step: NextStep) {
  switch (step.kind) {
    case 'resume-quiz':
      return {
        label: 'Next step',
        title: `Resume Chapter ${step.chapter.number} ${step.session.type === 'chapter-practice' ? 'practice exam' : 'practice'}`,
        detail: `${step.answered} of ${step.total} questions answered. Your answers are saved.`,
        action: step.session.type === 'guided-study' ? 'Resume study' : step.session.type === 'chapter-practice' ? 'Resume exam' : 'Resume quiz',
        to: `/quiz/${step.session.id}`,
      }
    case 'review-mistakes': {
      const concept = getConcept(step.concept.conceptId)
      return {
        label: 'Next step',
        title: `Review ${concept?.label ?? 'your mistakes'}`,
        detail: `${step.openConcepts} ${step.openConcepts === 1 ? 'concept has' : 'concepts have'} open mistakes. Reviewing them now helps them stick.`,
        action: 'Review mistakes',
        to: '/practice/mistakes',
      }
    }
    case 'start-chapter':
      return {
        label: step.progress.status === 'visited' ? 'Continue' : 'Start here',
        title: `${step.chapter.number} ${step.chapter.titleKo}`,
        detail: `${step.chapter.titleEn} · Book ${step.chapter.textbookRef.volume}, p.${step.chapter.textbookRef.page}. Read the chapter, then take a 10-question practice exam.`,
        action: `Open Chapter ${step.chapter.number}`,
        to: `/learn/${step.chapter.number}`,
      }
    case 'practice-chapter':
      return {
        label: 'Next step',
        title: `Practice Chapter ${step.chapter.number} again`,
        detail: step.progress.latestScore
          ? `Last exam ${step.progress.latestScore.correct}/${step.progress.latestScore.total}. Mastery needs at least 80%, a right answer in every concept, and no open mistakes.`
          : 'You have practiced this chapter. Take a practice exam to assess chapter mastery.',
        action: `Open Chapter ${step.chapter.number}`,
        to: `/learn/${step.chapter.number}#practice`,
      }
    case 'chapter-mastered':
      return {
        label: 'Mastered',
        title: `Chapter ${step.chapter.number} is mastered`,
        detail: 'More chapters are added one at a time. You can keep practicing to stay sharp.',
        action: 'See all chapters',
        to: '/learn',
      }
  }
}

function plural(count: number, one: string, many = `${one}s`) {
  return count === 1 ? one : many
}

/** What a screen reader hears for one day of the week. */
function dayLabel(day: DayActivity) {
  if (!day.studied) return 'nothing studied'
  return [
    day.questions && `${day.questions} ${plural(day.questions, 'quiz answer')}`,
    day.words && `${day.words} ${plural(day.words, 'flashcard')}`,
    day.forms && `${day.forms} ${plural(day.forms, 'form drill')}`,
    day.aiReplies && `${day.aiReplies} ${plural(day.aiReplies, 'AI reply', 'AI replies')}`,
  ]
    .filter(Boolean)
    .join(', ')
}

function statusCounts(data: Parameters<typeof chapterProgress>[1], available: typeof chapters): Record<ChapterStatus, number> {
  const counts = { 'not-started': 0, visited: 0, practiced: 0, mastered: 0 }
  for (const chapter of available) counts[chapterProgress(chapter.id, data, conceptIdsForChapter(chapter.id)).status]++
  return counts
}

/**
 * Concepts from the most recent exam with nothing left to fix, and how that exam went for each.
 * The missed ones are in To review, so each concept is listed once.
 */
function conceptsGoingWell(data: Parameters<typeof chapterProgress>[1]) {
  const latest = data.sessions.filter((s) => !isSmartReview(s)).sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0]
  if (!latest) return []
  const toReview = new Set(weakConcepts(data.attempts).map((s) => s.conceptId))
  return conceptStats(data.attempts.filter((a) => a.sessionId === latest.id)).filter((s) => !toReview.has(s.conceptId))
}

/**
 * DESIGN.md "Backup reminder": progress lives only in this browser, so the Dashboard repeats the Settings reminder
 * (same rule) where the learner actually looks. Download fixes it in one tap; "Remind me later" hides it for a few days.
 */
function BackupReminderPanel({ now }: { now: Date }) {
  const { data, exportBackup, snoozeBackupReminder } = useLearnerData()
  const [done, setDone] = useState<'downloaded' | 'snoozed' | null>(null)
  const reminder = dashboardBackupReminder(data, now)

  async function download() {
    const { fileName, text } = await exportBackup()
    downloadTextFile(fileName, text)
    setDone('downloaded')
  }

  async function later() {
    await snoozeBackupReminder()
    setDone('snoozed')
  }

  if (done) {
    return (
      <p role="status" className={styles.backupDone}>
        {done === 'downloaded'
          ? 'Backup downloaded. Check your Downloads folder.'
          : `OK, I’ll remind you in ${BACKUP_SNOOZE_DAYS} days. You can back up any time in Settings.`}
      </p>
    )
  }
  if (!reminder) return null

  return (
    <section className={styles.backup} aria-labelledby="backup-heading">
      <h2 id="backup-heading" className={styles.backupTitle}>
        Back up your progress
      </h2>
      <p className={styles.backupText}>
        {backupReminderText(reminder)} Your progress is saved only in this browser.
      </p>
      <div className={styles.backupActions}>
        <button type="button" className={buttons.secondary} onClick={() => void download()}>
          Download backup
        </button>
        <button type="button" className={buttons.quiet} onClick={() => void later()}>
          Remind me later
        </button>
      </div>
    </section>
  )
}
