import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import type { ListeningItem } from '../../content/schemas'
import { useLearnerData } from '../../data/learnerDataContext'
import { listeningScore } from '../../domain/listening'
import styles from './StudyTile.module.css'

/** The Listening tile. Only chapters with listening items show it. Once you have listened, it shows how many you last got right by ear. */
export function ListeningCard({ chapterNumber, items }: { chapterNumber: number; items: ListeningItem[] }) {
  const { data } = useLearnerData()
  if (items.length === 0) return null
  const right = listeningScore(items, data.listeningAnswers)
  return (
    <section className={`${styles.tile} ${styles.listening}`} aria-labelledby="listening">
      <h2 id="listening" className={styles.title}>
        <span lang="ko">듣기</span> <span className={styles.english}>Listening</span>
      </h2>
      {right === null ? (
        <p className={styles.description}>{items.length} items, played by your device’s Korean voice.</p>
      ) : (
        <p className={styles.status}>
          {right} of {items.length} right by ear
        </p>
      )}
      <div className={styles.action}>
        <Link to={`/learn/${chapterNumber}/listening`} className={buttons.secondary}>
          Start listening
        </Link>
      </div>
    </section>
  )
}
