import { cleanup, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { chapters, getLesson, getQuestionsForChapter, studyAnchorId } from '../../content/allContent'
import { MemoryStorage } from '../../data/storage'
import { makeSession } from '../../domain/testFixtures'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'

async function renderChapter(path = '/learn/11', storage = new MemoryStorage()) {
  renderApp(path, { storage })
  await screen.findByRole('heading', { level: 1 })
  return storage
}

describe('Chapter 11 page', () => {
  it('opens like the textbook: title, book page, topics, and objectives', async () => {
    await renderChapter()
    expect(screen.getByRole('heading', { level: 1, name: '집안일' })).toBeInTheDocument()
    expect(screen.getByText('Household Chores')).toBeInTheDocument()
    expect(screen.getByText(/Book 1 · p.150/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /학습 목표/ })).toBeInTheDocument()
    expect(screen.getByText('쓰레기를 어떻게 나눠서 버리는지 묻고 설명할 수 있다.')).toBeInTheDocument()
  })

  it('shows every lesson section, in book order', async () => {
    await renderChapter()
    const sectionHeadings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(sectionHeadings).toEqual([
      '학습 목표LEARNING OBJECTIVES',
      '어휘 Vocabulary',
      '문법 Grammar1',
      '문법 Grammar2',
      '문법 Grammar3',
      '문화와 정보 Culture & Information',
      '단어 연습 Word practice',
      '형태 연습 Form drills',
      '듣기 Listening',
      '연습 시험 Practice exam',
    ])
  })

  it('lists vocabulary with the book’s English meanings', async () => {
    await renderChapter()
    expect(screen.getByText('빨래를 걷다')).toBeInTheDocument()
    expect(screen.getByText('to take down the laundry')).toBeInTheDocument()
  })

  it('highlights the target grammar inside examples', async () => {
    await renderChapter()
    const highlight = screen.getByText('버릴게요', { selector: 'strong' })
    expect(highlight.closest('li')).toHaveTextContent('쓰레기는 제가 버릴게요.')
  })

  it('opens at the section a "Study this" link points to', async () => {
    renderApp('/learn/11#study-grammar-s-irregular')
    await screen.findByRole('heading', { level: 1 })
    const section = document.getElementById('study-grammar-s-irregular')!
    // Focus moves after the page paints, so wait for it instead of checking at once.
    await vi.waitFor(() => expect(section).toHaveFocus())
    expect(section).toHaveTextContent("'ㅅ' 불규칙")
  })

  it('has a landing spot for every concept with questions', async () => {
    renderApp('/learn/11')
    await screen.findByRole('heading', { level: 1 })
    for (const conceptId of new Set(getQuestionsForChapter('ch11').map((q) => q.conceptId))) {
      expect(document.getElementById(studyAnchorId(conceptId)), conceptId).not.toBeNull()
    }
  })

  it('marks the chapter as visited', async () => {
    const storage = await renderChapter()
    await vi.waitFor(() => expect(readSaved(storage).chapterVisits.ch11).toBeDefined())
    expect(await screen.findByText('Visited')).toBeInTheDocument()
  })

  it('says the questions are original practice, not real exam questions', async () => {
    await renderChapter()
    expect(screen.getByText(/not real exam questions/)).toBeInTheDocument()
  })
})

describe('Starting the practice exam', () => {
  it('offers the practice exam at the top of the chapter, not only at the end', async () => {
    await renderChapter()
    const header = screen.getByRole('heading', { level: 1 }).closest('header')!
    expect(within(header).getByRole('button', { name: 'Start practice exam' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Start practice exam' })).toHaveLength(2)
  })

  it('saves a new 10-question quiz and opens it', async () => {
    const storage = await renderChapter()
    await userEvent.click(screen.getAllByRole('button', { name: 'Start practice exam' })[0])

    expect(await screen.findByRole('heading', { level: 1, name: 'Practice exam' })).toBeInTheDocument()
    const active = readSaved(storage).activeSession
    expect(active?.questionIds).toHaveLength(10)
    expect(active?.chapterId).toBe('ch11')
  })

  it('offers to resume instead of starting over', async () => {
    const storage = await renderChapter()
    await userEvent.click(screen.getAllByRole('button', { name: 'Start practice exam' })[0])
    await screen.findByRole('heading', { level: 1, name: 'Practice exam' })
    const firstQuizId = readSaved(storage).activeSession?.id

    // Come back to the chapter in a new visit.
    renderApp('/learn/11', { storage })
    const [resume] = await screen.findAllByRole('button', { name: /Resume practice exam \(0\/10 answered\)/ })
    await userEvent.click(resume)
    expect(readSaved(storage).activeSession?.id).toBe(firstQuizId)
  })

  it('shows the last score after an exam', async () => {
    await renderChapter('/learn/11', storageWith({ sessions: [makeSession({ correctCount: 7, totalCount: 10 })] }))
    const card = screen.getByRole('region', { name: /Practice exam/ })
    expect(within(card).getByText('7/10')).toBeInTheDocument()
    expect(within(card).getByRole('button', { name: 'Take another practice exam' })).toBeInTheDocument()
  })
})

describe('Practicing one grammar point', () => {
  const grammarBox = () => screen.getByRole('region', { name: '문법 Grammar2' })

  it('every grammar box offers a short quiz on just that grammar', async () => {
    await renderChapter()
    const boxes = [1, 2, 3].map((n) => screen.getByRole('region', { name: `문법 Grammar${n}` }))
    for (const box of boxes) {
      expect(within(box).getByRole('button', { name: /^Practice this grammar/ })).toBeInTheDocument()
      expect(within(box).getByText(/questions on just this grammar/)).toBeInTheDocument()
    }
  })

  it('every grammar box links to the AI tutor for that grammar', async () => {
    renderApp('/learn/11')
    const links = await screen.findAllByRole('link', { name: /^Practice with the AI tutor/ })
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['a-eo-ya-doeda', 'eul-geyo', 's-irregular'].map((id) => `/learn/11/tutor?focus=grammar.${id}`))
  })

  it('starts a concept review for that grammar', async () => {
    const storage = await renderChapter()
    const conceptId = getLesson('ch11')!.grammar[1].conceptId
    await userEvent.click(within(grammarBox()).getByRole('button', { name: /^Practice this grammar/ }))
    await screen.findByRole('heading', { level: 1 })
    const quiz = readSaved(storage).practiceSession
    expect(quiz).toMatchObject({ type: 'concept-review', chapterId: 'ch11', conceptId })
    expect(quiz?.questionIds.length).toBeGreaterThan(0)
    expect(quiz?.questionIds.length).toBeLessThanOrEqual(5)
  })

  it('keeps grammar practice open while a practice exam is unfinished, and leaves the exam untouched', async () => {
    const storage = await renderChapter()
    await userEvent.click(screen.getAllByRole('button', { name: 'Start practice exam' })[0])
    await screen.findByRole('heading', { level: 1, name: 'Practice exam' })
    const exam = readSaved(storage).activeSession
    cleanup()
    renderApp('/learn/11', { storage })
    await userEvent.click(within(await screen.findByRole('region', { name: '문법 Grammar2' })).getByRole('button', { name: /^Practice this grammar/ }))
    await screen.findByRole('heading', { level: 1 })
    const saved = readSaved(storage)
    expect(saved.practiceSession?.type).toBe('concept-review')
    expect(saved.activeSession).toEqual(exam)
  })

  it('points to unfinished practice instead of starting another, but keeps form drills', async () => {
    const storage = await renderChapter()
    await userEvent.click(within(grammarBox()).getByRole('button', { name: /^Practice this grammar/ }))
    await screen.findByRole('heading', { level: 1 })
    cleanup()
    renderApp('/learn/11', { storage })
    const box = await screen.findByRole('region', { name: '문법 Grammar2' })
    expect(within(box).queryByRole('button', { name: /^Practice this grammar/ })).not.toBeInTheDocument()
    expect(within(box).getByRole('link', { name: 'Drill the forms' })).toBeInTheDocument()
    expect(within(box).getByRole('link', { name: 'Resume it' })).toHaveAttribute('href', `/quiz/${readSaved(storage).practiceSession?.id}`)
  })

  it('with a Chapter 11 exam unfinished, Chapter 18 still offers drills, grammar quizzes and Study with tutor (issue #16)', async () => {
    const storage = await renderChapter()
    await userEvent.click(screen.getAllByRole('button', { name: 'Start practice exam' })[0])
    await screen.findByRole('heading', { level: 1, name: 'Practice exam' })
    const exam = readSaved(storage).activeSession
    cleanup()
    renderApp('/learn/18', { storage })
    const box = await screen.findByRole('region', { name: '문법 Grammar1' })
    expect(within(box).getByRole('link', { name: 'Drill the forms' })).toHaveAttribute('href', expect.stringContaining('/learn/18/drills'))
    expect(within(box).getByRole('button', { name: /^Practice this grammar/ })).toBeInTheDocument()
    const card = screen.getByRole('region', { name: /Practice exam/ })
    expect(card).toHaveTextContent('Finish your Chapter 11 exam, or Discard it to start this chapter’s.')
    await userEvent.click(within(card).getByRole('button', { name: 'Study with tutor' }))
    await screen.findByRole('button', { name: 'Check answer' })
    const saved = readSaved(storage)
    expect(saved.practiceSession).toMatchObject({ type: 'guided-study', chapterId: 'ch18' })
    expect(saved.activeSession).toEqual(exam)
  })
})

describe('Exam and study buttons (always in place, always naming their kind)', () => {
  it('with a Chapter 12 exam and Chapter 11 study unfinished, Chapter 11 says which is which', async () => {
    const storage = await renderChapter()
    await userEvent.click(screen.getAllByRole('button', { name: 'Study with tutor' })[0])
    await screen.findByRole('button', { name: 'Check answer' })
    cleanup()
    renderApp('/learn/12', { storage })
    await userEvent.click((await screen.findAllByRole('button', { name: 'Start practice exam' }))[0])
    await screen.findByRole('heading', { level: 1, name: 'Practice exam' })
    const exam = readSaved(storage).activeSession!
    cleanup()

    renderApp('/learn/11', { storage })
    const card = await screen.findByRole('region', { name: /Practice exam/ })
    const examButton = within(card).getByRole('button', { name: 'Resume Chapter 12 exam (0/10 answered)' })
    expect(within(card).getByRole('button', { name: 'Resume study with tutor (0/10 checked)' })).toBeInTheDocument()
    expect(card).toHaveTextContent('One practice exam is kept at a time.')
    // The banner shows the same two buttons, in the same order.
    expect(screen.getAllByRole('button', { name: /^Resume / }).map((b) => b.textContent)).toEqual([
      'Resume Chapter 12 exam (0/10 answered)',
      'Resume study with tutor (0/10 checked)',
      'Resume Chapter 12 exam (0/10 answered)',
      'Resume study with tutor (0/10 checked)',
    ])
    await userEvent.click(examButton)
    expect(await screen.findByRole('heading', { level: 1, name: 'Practice exam' })).toBeInTheDocument()
    expect(readSaved(storage).activeSession).toEqual(exam)
  })

  it('names a grammar quiz that is holding the study slot', async () => {
    const storage = await renderChapter()
    await userEvent.click(within(screen.getByRole('region', { name: '문법 Grammar2' })).getByRole('button', { name: /^Practice this grammar/ }))
    await screen.findByRole('heading', { level: 1 })
    cleanup()
    renderApp('/learn/11', { storage })
    const card = await screen.findByRole('region', { name: /Practice exam/ })
    expect(within(card).getByRole('button', { name: /^Resume grammar quiz \(0\/\d+ answered\)$/ })).toBeInTheDocument()
    expect(card).toHaveTextContent('Finish your grammar quiz first')
  })

  it('can discard an unfinished exam from another chapter, after asking, and start this chapter’s', async () => {
    const storage = await renderChapter()
    await userEvent.click(screen.getAllByRole('button', { name: 'Start practice exam' })[0])
    await screen.findByRole('heading', { level: 1, name: 'Practice exam' })
    cleanup()
    renderApp('/learn/18', { storage })
    const card = await screen.findByRole('region', { name: /Practice exam/ })
    expect(within(card).getByRole('button', { name: /Resume Chapter 11 exam/ })).toBeInTheDocument()

    await userEvent.click(within(card).getByRole('button', { name: 'Discard it' }))
    const dialog = await screen.findByRole('dialog', { name: 'Discard this quiz?' })
    expect(dialog).toHaveTextContent('Chapter 11 · Practice exam')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Keep it' }))
    expect(readSaved(storage).activeSession).not.toBeNull()

    await userEvent.click(within(card).getByRole('button', { name: 'Discard it' }))
    await userEvent.click(within(await screen.findByRole('dialog')).getByRole('button', { name: 'Discard quiz' }))
    expect(await within(card).findByRole('button', { name: 'Start practice exam' })).toBeInTheDocument()
    const saved = readSaved(storage)
    expect(saved.activeSession).toBeNull()
    expect(saved.sessions).toHaveLength(0)
    expect(saved.attempts).toHaveLength(0)
  })
})

describe('Chapters without content', () => {
  it('shows the real title and says content is coming later', async () => {
    const empty = chapters.find((c) => c.contentStatus === 'planned')!
    await renderChapter(`/learn/${empty.number}`)
    expect(screen.getByRole('heading', { level: 1, name: empty.titleKo })).toBeInTheDocument()
    expect(screen.getByText(/coming later/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /practice exam/ })).not.toBeInTheDocument()
  })
})
