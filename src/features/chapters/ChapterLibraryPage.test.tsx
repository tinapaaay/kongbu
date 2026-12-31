import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { chapters } from '../../content'
import { renderApp } from '../../test/renderApp'

/** Renders the library and waits for saved progress to load. */
async function renderAt(path: string) {
  renderApp(path)
  await screen.findByRole('heading', { level: 1, name: '단원 목록 Chapters' })
}

function rows() {
  // Skip the header row.
  return within(screen.getByRole('table')).getAllByRole('row').slice(1)
}

describe('Chapter Library', () => {
  it('lists Book 1 chapters 1–30 by default', async () => {
    await renderAt('/learn')
    expect(rows()).toHaveLength(30)
    expect(within(screen.getByRole('navigation', { name: 'Textbook' })).getByRole('link', { name: /Book 1/ })).toHaveAttribute('aria-current', 'page')
  })

  it('lists Book 2 chapters 31–60 when Book 2 is chosen', async () => {
    await renderAt('/learn?book=2')
    expect(rows()).toHaveLength(30)
    expect(screen.getByText('근로자 보험')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '복장과 근무 태도' })).toHaveAttribute('href', '/learn/31')
    expect(within(screen.getByRole('table')).queryByText('집안일')).not.toBeInTheDocument()
  })

  it('links only chapters that have content', async () => {
    await renderAt('/learn')
    expect(screen.getByRole('link', { name: '집안일' })).toHaveAttribute('href', '/learn/11')
    expect(screen.getByRole('link', { name: '대중교통' })).toHaveAttribute('href', '/learn/12')
    expect(screen.getByRole('link', { name: '주말 활동' })).toHaveAttribute('href', '/learn/13')
    expect(screen.getByRole('link', { name: '생활용품' })).toHaveAttribute('href', '/learn/2')
    expect(screen.getByRole('link', { name: '동작과 사물' })).toHaveAttribute('href', '/learn/4')
    expect(screen.getByRole('link', { name: '날짜와 요일' })).toHaveAttribute('href', '/learn/5')
    expect(screen.getByRole('link', { name: '하루 일과' })).toHaveAttribute('href', '/learn/6')
    expect(screen.getByRole('link', { name: '계절과 날씨' })).toHaveAttribute('href', '/learn/7')
    expect(screen.getByRole('link', { name: '가족과 친구' })).toHaveAttribute('href', '/learn/8')
    expect(screen.getByRole('link', { name: '음식 주문' })).toHaveAttribute('href', '/learn/9')
    expect(screen.getByRole('link', { name: '물건 구입' })).toHaveAttribute('href', '/learn/10')
    expect(screen.getByRole('link', { name: '요리' })).toHaveAttribute('href', '/learn/19')
    for (const chapter of chapters.filter((c) => c.textbookRef.volume === 1 && c.contentStatus === 'planned')) {
      expect(screen.queryByRole('link', { name: chapter.titleKo })).not.toBeInTheDocument()
      expect(screen.getByText(chapter.titleKo)).toBeInTheDocument()
    }
  })

  it('has no separate "Available now" list: the table already links every chapter with content', async () => {
    await renderAt('/learn')
    expect(screen.queryByRole('region', { name: 'Available now' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: '자기소개' })).toHaveAttribute('href', '/learn/1')
  })

  it('shows every chapter as not started for a new learner', async () => {
    await renderAt('/learn')
    const book1 = chapters.filter((c) => c.textbookRef.volume === 1)
    const ready = book1.filter((c) => c.contentStatus === 'available').length
    expect(screen.getAllByText('Not started')).toHaveLength(ready)
    expect(screen.queryAllByText('Coming later')).toHaveLength(book1.length - ready)
    expect(screen.queryByText(/Practiced|Mastered|Visited/)).not.toBeInTheDocument()
  })

  it.each([1, 2])('Book %i explains "Coming later" only when some of its chapters are', async (volume) => {
    await renderAt(`/learn?book=${volume}`)
    const planned = chapters.filter((c) => c.textbookRef.volume === volume && c.contentStatus === 'planned').length
    expect(screen.queryAllByText('Coming later')).toHaveLength(planned)
    expect(screen.queryAllByText(/chapters marked “Coming later”/)).toHaveLength(planned > 0 ? 1 : 0)
  })
})
