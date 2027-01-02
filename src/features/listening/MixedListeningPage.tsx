import { use, useState } from 'react'
import { Link, useLocation } from 'react-router'
import buttons from '../../components/buttons.module.css'
import { PageHeader } from '../../components/PageHeader'
import { useDocumentTitle } from '../../components/useDocumentTitle'
import { chapters, hasContent, loadChapterContent } from '../../content'
import { useLearnerData } from '../../data/learnerDataContext'
import { buildMixedListening, mixedListeningChapterIds, MIXED_LISTENING_SIZE, toHearAgain } from '../../domain/listening'
import { PracticeTabs } from '../../practice/PracticeTabs'
import { ListeningSession } from './ListeningPage'
import styles from './MixedListeningPage.module.css'

const PAGE = '/practice/listening'

/** /practice/listening: starts a short listening session across the chapters you have studied. */
export function MixedListeningSetupPage() {
  const { data } = useLearnerData()
  const missed = toHearAgain(data.listeningAnswers).length
  return (
    <>
      <PageHeader title="듣기" lang="ko" gloss="Listening" eyebrow="Practice" />
      <PracticeTabs current="listening" />
      <section className={styles.start} aria-labelledby="mixed-listening-heading">
        <div>
          <h2 id="mixed-listening-heading" className={styles.title}>
            Mixed listening
          </h2>
          <p>
            {MIXED_LISTENING_SIZE} items from your chapters{missed > 0 && ` · ${missed} missed`}
          </p>
        </div>
        <Link to={`${PAGE}/session`} className={buttons.primary}>
          Start listening
        </Link>
      </section>
    </>
  )
}

/** /practice/listening/session: items missed by ear first, then ones not heard yet. */
export function MixedListeningPage() {
  useDocumentTitle('Mixed listening')
  // A new visit to the same address ("Listen again") picks new items.
  return <LoadedListening key={useLocation().key} />
}

function LoadedListening() {
  const { data } = useLearnerData()
  // Chosen once, so answering here never starts another download or changes the items.
  const [chapterIds] = useState(() => mixedListeningChapterIds(data, chapters.map((c) => c.id).filter(hasContent)))
  // Start every download together, then wait for each.
  const loading = chapterIds.map(loadChapterContent)
  const all = loading.map((chapter) => use(chapter)).flatMap((c) => c.listening ?? [])
  const [items] = useState(() => buildMixedListening(all, data.listeningAnswers))
  return <ListeningSession title="Mixed listening" items={items} exitTo={PAGE} exitLabel="Back to Listening" again={`${PAGE}/session`} />
}
