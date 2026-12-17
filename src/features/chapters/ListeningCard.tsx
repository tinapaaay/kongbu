import { Link } from 'react-router'
import buttons from '../../components/buttons.module.css'
import type { ListeningItem } from '../../content/schemas'
import styles from './StudyTile.module.css'

/** The Listening tile. Only chapters with listening items show it. Nothing is saved, so it has no progress meter. */
export function ListeningCard({ chapterNumber, items }: { chapterNumber: number; items: ListeningItem[] }) {
  if (items.length === 0) return null
  return (
    <section className={`${styles.tile} ${styles.listening}`} aria-labelledby="listening">
      <h2 id="listening" className={styles.title}>
        <span lang="ko">듣기</span> <span className={styles.english}>Listening</span>
      </h2>
      <p className={styles.description}>
        Hear short Korean conversations and choose the answer. {items.length} items, played by your device’s Korean voice.
      </p>
      <div className={styles.action}>
        <Link to={`/learn/${chapterNumber}/listening`} className={buttons.secondary}>
          Start listening
        </Link>
      </div>
    </section>
  )
}
