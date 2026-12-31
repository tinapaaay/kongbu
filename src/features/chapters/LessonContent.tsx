import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { studyAnchorId, type GrammarPoint, type Lesson } from '../../content'
import { SectionHeader } from '../../components/SectionHeader'
import { SpeakButton } from '../../practice/SpeakButton'
import { GrammarPractice } from './GrammarPractice'
import styles from './LessonContent.module.css'

interface LessonContentProps {
  lesson: Lesson
  /** Whether the page has these study tiles below the lesson, so the jump bar only links to what is there. */
  hasDrills: boolean
  hasListening: boolean
}

/** The lesson body, in textbook order: vocabulary, grammar, and culture. */
export function LessonContent({ lesson, hasDrills, hasListening }: LessonContentProps) {
  const { hash } = useLocation()

  // The lesson may arrive after the page has opened (it downloads on demand), so a link like
  // /learn/11#study-grammar-eul-geyo scrolls to its section once the section exists.
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target && !target.contains(document.activeElement)) {
      target.scrollIntoView({ block: 'start' })
      target.focus({ preventScroll: true })
    }
  }, [hash])
  const sections = [
    { id: 'vocabulary', label: 'Vocabulary' },
    ...lesson.grammar.map((g, i) => ({ id: `grammar-${i + 1}`, label: g.pattern })),
    { id: 'culture', label: 'Culture' },
    { id: 'words', label: 'Word practice' },
    ...(hasDrills ? [{ id: 'drills', label: 'Form drills' }] : []),
    ...(hasListening ? [{ id: 'listening', label: 'Listening' }] : []),
    { id: 'practice', label: 'Practice exam' },
  ]

  return (
    <>
      <nav className={styles.jump} aria-label="Chapter sections">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={styles.jumpLink}>
            {s.label}
          </a>
        ))}
      </nav>

      <section className={styles.section} aria-labelledby="vocabulary">
        <SectionHeader kind="vocabulary" labelKo="어휘" labelEn="Vocabulary" id="vocabulary" />
        <div className={styles.vocabGrid}>
          {lesson.vocabulary.map((group, i) => (
            <article
              key={`${group.conceptId}-${group.titleKo}`}
              className={styles.vocabCard}
              // The first word group for each concept is where "Study this" links land.
              id={lesson.vocabulary.findIndex((g) => g.conceptId === group.conceptId) === i ? studyAnchorId(group.conceptId) : undefined}
              tabIndex={-1}
            >
              <h3 className={styles.vocabTitle}>
                <span lang="ko">{group.titleKo}</span>
                <span className={styles.vocabTitleEn}>{group.titleEn}</span>
              </h3>
              <dl className={styles.vocabList}>
                {group.items.map((item) => (
                  <div key={item.ko} className={styles.vocabItem}>
                    <dt>
                      <span lang="ko">{item.ko}</span>
                      <SpeakButton text={item.ko} />
                    </dt>
                    <dd className={styles.gloss}>{item.en}</dd>
                  </div>
                ))}
              </dl>
              <p className={styles.source}>Book {group.textbookRef.volume}, p.{group.textbookRef.page}</p>
            </article>
          ))}
        </div>
      </section>

      {lesson.grammar.map((point, i) => (
        <GrammarSection key={point.conceptId} point={point} number={i + 1} chapterId={lesson.chapterId} />
      ))}

      <section className={styles.section} aria-labelledby="culture" id={studyAnchorId(lesson.culture.conceptId)} tabIndex={-1}>
        <SectionHeader kind="culture" labelKo="문화와 정보" labelEn="Culture & Information" id="culture" />
        <h3 className={styles.cultureTitle}>
          <span lang="ko">{lesson.culture.titleKo}</span>
          <span className={styles.gloss}>{lesson.culture.titleEn}</span>
        </h3>
        <div className={styles.prose}>
          {lesson.culture.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
        <p className={styles.source}>
          Summary written for Kongbu · Book {lesson.culture.textbookRef.volume}, p.{lesson.culture.textbookRef.page}
        </p>
      </section>
    </>
  )
}

function GrammarSection({ point, number, chapterId }: { point: GrammarPoint; number: number; chapterId: string }) {
  const id = `grammar-${number}`
  return (
    <section className={styles.section} aria-labelledby={id} id={studyAnchorId(point.conceptId)} tabIndex={-1}>
      <SectionHeader kind="grammar" labelKo="문법" labelEn="Grammar" number={number} id={id} />
      <div className={styles.grammarGrid}>
        <div>
          <h3 className={styles.pattern} lang="ko">
            {point.pattern}
          </h3>
          <p className={styles.meaning}>{point.meaningEn}</p>
          <p className={styles.explanation}>{point.explanationEn}</p>

          {/*
            On phones each row becomes a block (condition on top, then form and example), so nothing is hidden.
            Changing a table's display drops its meaning in some browsers, so the roles are spelled out.
          */}
          <table className={styles.rules} role="table">
            <caption className={styles.visuallyHidden}>How to form {point.pattern}</caption>
            <thead className={styles.rulesHead} role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">
                  When
                </th>
                <th scope="col" role="columnheader">
                  Form
                </th>
                <th scope="col" role="columnheader">
                  Example
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {point.rules.map((rule) => (
                <tr key={`${rule.when} ${rule.form} ${rule.example}`} role="row">
                  <th scope="row" role="rowheader" className={styles.when}>
                    {rule.when}
                  </th>
                  <td className={styles.form} lang="ko" role="cell">
                    {rule.form}
                  </td>
                  <td className={styles.example} lang="ko" role="cell">
                    {rule.example}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.examples}>
            <span className={styles.exampleMark} lang="ko" aria-label="Examples">
              예
            </span>
            <ul>
              {point.examples.map((example) => (
                <li key={example.ko} className={styles.exampleItem}>
                  <span lang="ko">
                    <Highlighted text={example.ko} highlight={example.highlight} />
                  </span>
                  <span className={styles.gloss}>{example.en}</span>
                  <SpeakButton text={example.ko} className={styles.exampleListen} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {point.notes.length > 0 && (
          <aside className={styles.tip} aria-label="Tip">
            <span className={styles.tipBadge}>TIP</span>
            {point.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </aside>
        )}
      </div>
      <GrammarPractice chapterId={chapterId} conceptId={point.conceptId} />
      <p className={styles.source}>
        Book {point.textbookRef.volume}, p.{point.textbookRef.page}
      </p>
    </section>
  )
}

/** Shows the target grammar in an example in the Example color, like the book's highlight. */
function Highlighted({ text, highlight }: { text: string; highlight?: string }) {
  const index = highlight ? text.indexOf(highlight) : -1
  if (!highlight || index < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, index)}
      <strong className={styles.highlight}>{highlight}</strong>
      {text.slice(index + highlight.length)}
    </>
  )
}
