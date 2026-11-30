import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { drills as allDrills } from '../../content/allContent'
import { MemoryStorage } from '../../data/storage'
import type { DrillReview } from '../../domain/learnerData'
import { NEW_WORDS_PER_SESSION } from '../../domain/words/spacedReview'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'

const ch11 = allDrills.filter((d) => d.chapterId === 'ch11')
const EUL = 'grammar.eul-geyo'

async function openDrills(path = '/learn/11/drills', storage = new MemoryStorage()) {
  renderApp(path, { storage })
  await screen.findByRole('heading', { level: 1, name: 'Form drills' })
  return storage
}

/** The drill on screen, found from its prompt. */
function currentDrill() {
  const legend = screen.getByRole('group').querySelector('legend')!
  const base = legend.querySelector('[lang="ko"]')!.textContent
  const ending = legend.querySelectorAll('[lang="ko"]')[1].textContent
  const left = Number(screen.getByText(/forms? left/).textContent!.match(/\d+/)![0])
  return { drill: ch11.find((d) => d.base === base && d.ending === ending && (left > 0))!, left }
}

function formButton(text: string) {
  // The name starts with the form (the ①–④ marker is hidden from screen readers), then any tag like "Correct".
  // Not followed by more Hangul, so 닦아야 돼요 never matches 닦아야 돼요요 or similar.
  return within(screen.getByRole('group')).getByRole('button', { name: new RegExp(`^${text}(?![가-힣])`) })
}

function formsLeft() {
  return screen.getByText(/forms? left/).textContent
}

describe('Form drills', () => {
  it('says a drill is a draft until it has been reviewed', async () => {
    await openDrills('/learn/18/drills')
    const isDraft = allDrills.filter((d) => d.chapterId === 'ch18').every((d) => d.reviewStatus === 'draft')
    expect(screen.queryAllByText('Draft form · not yet reviewed')).toHaveLength(isDraft ? 1 : 0)
  })

  it('shows no draft label on reviewed drills', async () => {
    await openDrills()
    expect(screen.queryByText('Draft form · not yet reviewed')).not.toBeInTheDocument()
  })

  it('asks for one form and shows the rule right after answering', async () => {
    const user = userEvent.setup()
    const storage = await openDrills()
    expect(formsLeft()).toBe(`${NEW_WORDS_PER_SESSION} forms left`)
    const { drill } = currentDrill()
    expect(within(screen.getByRole('group')).getAllByRole('button')).toHaveLength(4)

    await user.click(formButton(drill.answer))
    expect(screen.getByRole('status')).toHaveTextContent('Right.')
    expect(screen.getByRole('status')).toHaveTextContent(drill.explanation)
    // The right form's meaning in English, so the drill teaches what it means.
    expect(screen.getByRole('status')).toHaveTextContent(`${drill.answer} ${drill.meaning}`)
    expect(formButton(drill.answer)).toHaveTextContent('Correct')
    expect(readSaved(storage).drillReviews).toMatchObject([
      { drillId: drill.id, chapterId: 'ch11', conceptId: drill.conceptId, chosen: drill.answer, correct: true },
    ])

    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(formsLeft()).toBe(`${NEW_WORDS_PER_SESSION - 1} forms left`)
  })

  it('marks a wrong choice, shows the right one, and brings the drill back later', async () => {
    const user = userEvent.setup()
    const storage = await openDrills()
    const { drill } = currentDrill()
    await user.click(formButton(drill.wrong[0]))

    expect(screen.getByRole('status')).toHaveTextContent('Not quite')
    expect(formButton(drill.wrong[0])).toHaveTextContent('Your answer')
    expect(formButton(drill.answer)).toHaveTextContent('Correct answer')
    expect(screen.getByRole('status')).toHaveTextContent(drill.meaning)
    expect(readSaved(storage).drillReviews).toMatchObject([{ drillId: drill.id, chosen: drill.wrong[0], correct: false }])

    await user.click(screen.getByRole('button', { name: 'Next' }))
    // Still the same number left: the missed drill went to the back of the line.
    expect(formsLeft()).toBe(`${NEW_WORDS_PER_SESSION} forms left`)
  })

  it('can practice just one grammar point', async () => {
    await openDrills(`/learn/11/drills?concept=${EUL}`)
    expect(screen.getByText(/· Form drills ·/)).toHaveTextContent('-(으)ㄹ게요')
    const { drill } = currentDrill()
    expect(drill.conceptId).toBe(EUL)
  })

  it('finishes with how many were right the first time', async () => {
    const user = userEvent.setup()
    await openDrills(`/learn/11/drills?concept=grammar.s-irregular`)
    for (let i = 0; i < 100 && screen.queryByRole('group'); i++) {
      await user.click(formButton(currentDrill().drill.answer))
      await user.click(screen.getByRole('button', { name: 'Next' }))
    }
    const done = screen.getByRole('region', { name: 'Done for today' })
    expect(done).toHaveTextContent('10 of 10 right the first time')
    expect(within(done).getByRole('link', { name: 'Back to the chapter' })).toHaveAttribute('href', '/learn/11#drills')
  })

  it('works from the keyboard: 1–4 choose', async () => {
    const user = userEvent.setup()
    const storage = await openDrills()
    await user.keyboard('1')
    expect(readSaved(storage).drillReviews).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus()
  })
})

describe('Form drills on the chapter page and Dashboard', () => {
  it('Chapter 11 offers all its drills, and each grammar box its own', async () => {
    renderApp('/learn/11')
    const card = await screen.findByRole('region', { name: '형태 연습 Form drills' })
    expect(card).toHaveTextContent(`${ch11.length} not started`)
    expect(within(card).getByRole('link', { name: `Drill ${NEW_WORDS_PER_SESSION} forms` })).toHaveAttribute('href', '/learn/11/drills')

    const box = screen.getByRole('region', { name: '문법 Grammar2' })
    expect(within(box).getByRole('link', { name: 'Drill the forms' })).toHaveAttribute(
      'href',
      `/learn/11/drills?concept=${encodeURIComponent(EUL)}`,
    )
  })

  it('chapters without drills show no drill card', async () => {
    renderApp('/learn/1')
    await screen.findByRole('region', { name: '단어 연습 Word practice' })
    expect(screen.queryByRole('region', { name: '형태 연습 Form drills' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Drill the forms' })).not.toBeInTheDocument()
  })

  it('only grammar that changes a word’s form gets drills, not particles like (으)로', async () => {
    renderApp('/learn/12')
    await screen.findByRole('region', { name: '형태 연습 Form drills' })
    const particle = screen.getByRole('region', { name: '문법 Grammar1' }) // (으)로 (by bus, by train…)
    const reason = screen.getByRole('region', { name: '문법 Grammar3' }) // -아서/어서
    expect(within(particle).queryByRole('link', { name: 'Drill the forms' })).not.toBeInTheDocument()
    expect(within(reason).getByRole('link', { name: 'Drill the forms' })).toBeInTheDocument()
  })

  it('the Dashboard lists forms due next to words', async () => {
    const lastWeek = new Date()
    lastWeek.setDate(lastWeek.getDate() - 7)
    const drillReviews: DrillReview[] = ch11.slice(0, 3).map((d, i) => ({
      id: `r${i}`,
      drillId: d.id,
      chapterId: 'ch11',
      conceptId: d.conceptId,
      chosen: d.wrong[0],
      correct: false,
      reviewedAt: lastWeek.toISOString(),
    }))
    renderApp('/', { storage: storageWith({ drillReviews }) })
    const box = await screen.findByRole('region', { name: 'Due for review' })
    expect(within(box).getByRole('link', { name: /^3\s+forms$/ })).toHaveAttribute('href', '/learn/11/drills')
    expect(within(box).queryByRole('link', { name: /words/ })).not.toBeInTheDocument()
  })
})
