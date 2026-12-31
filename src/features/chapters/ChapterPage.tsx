import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { conceptIdsForChapter, getChapterByNumber } from '../../content'
import { useChapterContent } from '../../content/useChapterContent'
import { Notice } from '../../components/Notice'
import { NotFoundPage } from '../../components/NotFoundPage'
import { parseChapterNumber } from '../../domain/chapterNumber'
import { chapterProgress } from '../../domain/progress/chapterProgress'
import { useLearnerData } from '../../data/learnerDataContext'
import { ChapterBanner } from './ChapterBanner'
import { LessonContent } from './LessonContent'
import { PracticeExamCard } from './PracticeExamCard'
import { StartPracticeButton } from './StartPracticeButton'
import { FormDrillCard } from './FormDrillCard'
import { ListeningCard } from './ListeningCard'
import { WordPracticeCard } from './WordPracticeCard'
import styles from './ChapterPage.module.css'
import links from '../../components/links.module.css'
import buttons from '../../components/buttons.module.css'

export function ChapterPage() {
  const chapterNumber = parseChapterNumber(useParams().chapterNumber)
  const { data, recordChapterVisit } = useLearnerData()

  // Opening a chapter page marks it as visited.
  useEffect(() => {
    if (chapterNumber !== null) void recordChapterVisit(`ch${chapterNumber}`)
  }, [chapterNumber, recordChapterVisit])

  const chapter = chapterNumber === null ? undefined : getChapterByNumber(chapterNumber)
  // Downloads this chapter's lesson the first time; shows "Loading…" meanwhile.
  const { lesson, drills = [], listening = [] } = useChapterContent(chapter?.id ?? '')
  if (!chapter) return <NotFoundPage />

  const progress = chapterProgress(chapter.id, data, conceptIdsForChapter(chapter.id))

  return (
    <>
      <ChapterBanner
        chapter={chapter}
        lesson={lesson}
        status={progress.status}
        action={lesson && <>
          {/* The practice exam is the chapter's main action, so it comes first and is the only filled one. */}
          <StartPracticeButton chapterId={chapter.id} progress={progress} variant="secondary" />
          <StartPracticeButton chapterId={chapter.id} progress={progress} variant="onBlue" mode="guided-study" />
          <Link className={buttons.onBlue} to={`/learn/${chapter.number}/tutor`}>AI grammar &amp; role-play</Link>
        </>}
      />
      {lesson ? (
        <>
          <LessonContent lesson={lesson} hasDrills={drills.length > 0} hasListening={listening.length > 0} />
          {/* DESIGN.md "Practice area": quiet study tiles, then the practice exam as the main action. */}
          <div className={styles.studyRow}>
            <WordPracticeCard chapterNumber={chapter.number} lesson={lesson} />
            <FormDrillCard chapterNumber={chapter.number} drills={drills} />
            <ListeningCard chapterNumber={chapter.number} items={listening} />
          </div>
          <PracticeExamCard chapterId={chapter.id} progress={progress} />
        </>
      ) : (
        <Notice>
          <p>Content for this chapter is coming later. Chapter 11 is available now.</p>
          <p className={links.group}>
            <Link to="/learn/11" className={links.go}>Go to Chapter 11</Link> <Link to="/learn" className={links.go}>All chapters</Link>
          </p>
        </Notice>
      )}
    </>
  )
}
