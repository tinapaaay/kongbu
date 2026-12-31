import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { drills as allDrills } from '../../content/allContent'
import { fireEvent } from '@testing-library/react'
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

/** The drill's own box (a fieldset named by its prompt), not the Choose/Type switch. */
function drillBox() {
  return screen.getByRole('group', { name: /\+|with/ })
}

/** The drill on screen, found from its prompt. */
function currentDrill() {
  const legend = drillBox().querySelector('legend')!
  const base = legend.querySelector('[lang="ko"]')!.textContent
  const ending = legend.querySelectorAll('[lang="ko"]')[1].textContent
  const left = Number(screen.getByText(/forms? left/).textContent!.match(/\d+/)![0])
  return { drill: ch11.find((d) => d.base === base && d.ending === ending && (left > 0))!, left }
}

function formRadio(text: string) {
  // The name starts with the form (the ①–④ marker is hidden from screen readers), then any tag like "Correct".
  // Not followed by more Hangul, so 닦아야 돼요 never matches 닦아야 돼요요 or similar.
  return within(drillBox()).getByRole('radio', { name: new RegExp(`^${text}(?![가-힣])`) })
}

/** Chooses a form, then submits it. */
async function answerWith(user: ReturnType<typeof userEvent.setup>, text: string) {
  await user.click(formRadio(text))
  await user.click(screen.getByRole('button', { name: 'Submit answer' }))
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
    expect(within(drillBox()).getAllByRole('radio')).toHaveLength(4)

    await answerWith(user, drill.answer)
    expect(screen.getByRole('status')).toHaveTextContent('Right.')
    expect(screen.getByRole('status')).toHaveTextContent(drill.explanation)
    // The right form's meaning in English, so the drill teaches what it means.
    expect(screen.getByRole('status')).toHaveTextContent(`${drill.answer} ${drill.meaning}`)
    expect(formRadio(drill.answer).closest('label')).toHaveTextContent('Correct')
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
    await answerWith(user, drill.wrong[0])

    expect(screen.getByRole('status')).toHaveTextContent('Not quite')
    expect(formRadio(drill.wrong[0]).closest('label')).toHaveTextContent('Your answer')
    expect(formRadio(drill.answer).closest('label')).toHaveTextContent('Correct answer')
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
    for (let i = 0; i < 100 && screen.queryByRole('group', { name: /\+|with/ }); i++) {
      await answerWith(user, currentDrill().drill.answer)
      await user.click(screen.getByRole('button', { name: 'Next' }))
    }
    const done = screen.getByRole('region', { name: 'Done for today' })
    expect(done).toHaveTextContent('10 of 10 right the first time')
    expect(within(done).getByRole('link', { name: 'Back to the chapter' })).toHaveAttribute('href', '/learn/11#drills')
  })

  it('lets you change your mind: nothing is saved or shown until you submit', async () => {
    const user = userEvent.setup()
    const storage = await openDrills()
    const { drill } = currentDrill()
    const submit = screen.getByRole('button', { name: 'Submit answer' })
    expect(submit).toBeDisabled()

    await user.click(formRadio(drill.wrong[0]))
    await user.click(formRadio(drill.answer))
    expect(formRadio(drill.answer)).toBeChecked()
    expect(formRadio(drill.wrong[0])).not.toBeChecked()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(storage.getItem('hangul-lab:learner-data')).toBeNull()

    await user.click(submit)
    expect(readSaved(storage).drillReviews).toMatchObject([{ chosen: drill.answer, correct: true }])
    expect(screen.queryByRole('button', { name: 'Submit answer' })).not.toBeInTheDocument()
    expect(formRadio(drill.wrong[0])).toBeDisabled()

    // The next form starts with nothing chosen.
    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(within(drillBox()).getAllByRole('radio').filter((r) => (r as HTMLInputElement).checked)).toHaveLength(0)
  })

  it('works from the keyboard: 1–4 choose, Enter submits, Enter again goes on', async () => {
    const user = userEvent.setup()
    const storage = await openDrills()
    await user.keyboard('{Enter}')
    await user.keyboard('1')
    await user.keyboard('2')
    expect(within(drillBox()).getAllByRole('radio')[1]).toBeChecked()
    expect(storage.getItem('hangul-lab:learner-data')).toBeNull()
    await user.keyboard('{Enter}')
    expect(readSaved(storage).drillReviews).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('button', { name: 'Submit answer' })).toBeDisabled()
  })
})

describe('Form drills: typing the form (issue #23)', () => {
  /** Opens drills in Type mode, the way a learner would: by pressing Type. */
  async function openTyping(path = '/learn/11/drills', storage = storageWith({})) {
    const user = userEvent.setup()
    await openDrills(path, storage)
    await user.click(screen.getByRole('button', { name: 'Type' }))
    return { user, storage }
  }
  const box = () => screen.getByRole('textbox', { name: 'Type the form in Korean' })

  it('asks for the form in a labelled Korean box that gives nothing away, and checks only once something is typed', async () => {
    await openTyping()
    const { drill } = currentDrill()
    expect(box()).toHaveAttribute('lang', 'ko')
    expect(box()).toHaveValue('')
    expect(screen.getByRole('button', { name: 'Submit answer' })).toBeDisabled()
    // No answer in the label, the prompt or a placeholder.
    expect(document.body).not.toHaveTextContent(drill.answer)
    expect(box()).not.toHaveAttribute('placeholder')
    expect(screen.queryByRole('button', { name: /^①|Next/ })).not.toBeInTheDocument()
  })

  it('a right form is saved once as typed, with the meaning, rule and lesson link shown only after checking', async () => {
    const { user, storage } = await openTyping()
    const { drill } = currentDrill()
    expect(screen.queryByText(drill.explanation)).not.toBeInTheDocument()
    await user.type(box(), `  ${drill.answer} `)
    await user.click(screen.getByRole('button', { name: 'Submit answer' }))

    const feedback = screen.getByRole('status')
    expect(feedback).toHaveTextContent('Right.')
    expect(feedback).toHaveTextContent(drill.meaning)
    expect(feedback).toHaveTextContent(drill.explanation)
    expect(within(feedback).getByRole('link', { name: 'Study this grammar in the lesson' })).toHaveAttribute('href', expect.stringMatching(/^\/learn\/11#study-grammar-/))
    expect(box()).toHaveAttribute('readonly')
    const saved = readSaved(storage).drillReviews
    expect(saved).toHaveLength(1)
    expect(saved[0]).toMatchObject({ drillId: drill.id, chosen: drill.answer, correct: true, mode: 'typed' })
    // Pressing Enter again on the answered box can't save a second answer.
    fireEvent.submit(box().closest('form')!)
    expect(readSaved(storage).drillReviews).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus()
  })

  it('accepts a listed full form, but not wrong spacing or a real mistake, and never corrects it silently', async () => {
    const storage = storageWith({})
    const { user } = await openTyping('/learn/11/drills?concept=grammar.a-eo-ya-doeda', storage)

    // Full form 되어요 is listed for every 돼요 drill in Chapter 11.
    let { drill } = currentDrill()
    await user.type(box(), drill.answer.replace('돼요', '되어요'))
    await user.keyboard('{Enter}')
    expect(screen.getByRole('status')).toHaveTextContent(`Right. ${drill.answer.replace('돼요', '되어요')} is correct too`)
    await user.click(screen.getByRole('button', { name: 'Next' }))

    // Letters right, space missing: wrong, and the feedback says it's only the spacing.
    ;({ drill } = currentDrill())
    await user.type(box(), drill.answer.replace(' ', ''))
    await user.keyboard('{Enter}')
    expect(screen.getByRole('status')).toHaveTextContent('the letters are right, but the spacing is different')
    expect(screen.getByRole('status')).toHaveTextContent(`You wrote ${drill.answer.replace(' ', '')}`)
    await user.click(screen.getByRole('button', { name: 'Next' }))

    // 되요 for 돼요 is a real mistake.
    ;({ drill } = currentDrill())
    await user.type(box(), drill.answer.replace('돼요', '되요'))
    await user.keyboard('{Enter}')
    expect(screen.getByRole('status')).toHaveTextContent('Not quite.')

    const saved = readSaved(storage).drillReviews
    expect(saved.map((r) => r.correct)).toEqual([true, false, false])
    // Saved as typed (tidied), not quietly replaced by the right form.
    expect(saved[1].chosen).not.toContain(' ')
    expect(saved.every((r) => r.mode === 'typed')).toBe(true)
  })

  it('never checks while a Korean syllable is still being composed', async () => {
    const { storage } = await openTyping()
    fireEvent.compositionStart(box())
    fireEvent.change(box(), { target: { value: '닦' } })
    fireEvent.keyDown(box(), { key: 'Enter', keyCode: 229, isComposing: true })
    fireEvent.click(screen.getByRole('button', { name: 'Submit answer' }))
    expect(readSaved(storage).drillReviews).toHaveLength(0)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    fireEvent.compositionEnd(box())
    fireEvent.click(screen.getByRole('button', { name: 'Submit answer' }))
    expect(await screen.findByRole('status')).toBeInTheDocument()
    expect(readSaved(storage).drillReviews).toHaveLength(1)
  })

  it('a missed drill comes back with an empty box, digits type instead of choosing, and the choice of mode is remembered', async () => {
    const { user, storage } = await openTyping('/learn/11/drills?concept=grammar.s-irregular')
    const { drill } = currentDrill()
    await user.type(box(), '1')
    expect(readSaved(storage).drillReviews).toHaveLength(0)
    await user.clear(box())
    await user.type(box(), '틀린답')
    await user.keyboard('{Enter}')
    // Switching back to Choose after answering keeps the typed result on screen and saves nothing more.
    await user.click(screen.getByRole('button', { name: 'Choose' }))
    expect(box()).toHaveValue('틀린답')
    await user.click(screen.getByRole('button', { name: 'Type' }))
    await user.click(screen.getByRole('button', { name: 'Next' }))
    for (let i = 0; i < 20 && currentDrill().drill.id !== drill.id; i++) {
      await user.type(box(), currentDrill().drill.answer)
      await user.keyboard('{Enter}')
      await user.click(screen.getByRole('button', { name: 'Next' }))
    }
    expect(currentDrill().drill.id).toBe(drill.id)
    expect(box()).toHaveValue('')
    expect(localStorage.getItem('kongbu:drill-mode')).toBe('type')
    localStorage.removeItem('kongbu:drill-mode')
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

  it('grammar with more than one form gets drills, but not particles that never change, like 에서 and 까지', async () => {
    renderApp('/learn/12')
    await screen.findByRole('region', { name: '형태 연습 Form drills' })
    const particle = screen.getByRole('region', { name: '문법 Grammar2' }) // ~에서 ~까지
    const means = screen.getByRole('region', { name: '문법 Grammar1' }) // (으)로 (by bus, by train…)
    const reason = screen.getByRole('region', { name: '문법 Grammar3' }) // -아서/어서
    expect(within(particle).queryByRole('link', { name: 'Drill the forms' })).not.toBeInTheDocument()
    for (const box of [means, reason]) expect(within(box).getByRole('link', { name: 'Drill the forms' })).toBeInTheDocument()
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
