import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { correctionFromTurn, withEdit } from '../../domain/savedCorrections'
import { makeTutorSession } from '../../domain/testFixtures'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'
import { requestTutor } from '../../tutor/client'

vi.mock('../../tutor/client', () => ({ requestTutor: vi.fn() }))

const NOW = new Date('2026-12-02T09:00:00.000Z')
const session = makeTutorSession()
const general = correctionFromTurn(session, 1, NOW)!
const grammar = correctionFromTurn(session, 2, NOW)!
const card = (name: string) => screen.findByRole('article', { name })

describe('Saved corrections', () => {
  it('explains itself when nothing is saved, and does not queue corrections from a conversation', async () => {
    renderApp('/practice/corrections', { storage: storageWith({ tutorSessions: [session] }) })
    expect(await screen.findByText('No saved corrections.')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('hides the repair, the explanation and the pattern until you compare, and never marks your answer', async () => {
    const user = userEvent.setup()
    const storage = storageWith({ tutorSessions: [session], savedCorrections: [general] })
    const before = readSaved(storage)
    renderApp('/practice/corrections', { storage })
    const item = await card(general.original)
    expect(item).toHaveTextContent('AI suggestion · not teacher-checked')
    for (const hidden of [general.corrected, general.explanationEn, general.pattern]) expect(item).not.toHaveTextContent(hidden)

    await user.type(within(item).getByLabelText('Try it again in Korean'), '회사에서 가까워요')
    await user.click(within(item).getByRole('button', { name: 'Compare with the suggestion' }))
    expect(within(item).getByRole('group', { name: 'Suggestion' })).toHaveFocus()
    expect(item).toHaveTextContent('Your new try · not marked')
    for (const shown of [general.corrected, general.explanationEn, 'Other: Location particle']) expect(item).toHaveTextContent(shown)
    expect(item).not.toHaveTextContent(/Right|Correct|Not quite/)
    expect(within(item).queryByRole('link', { name: /Study this/ })).not.toBeInTheDocument()

    await user.click(within(item).getByRole('button', { name: 'Hide and try again' }))
    expect(item).not.toHaveTextContent(general.corrected)
    expect(within(item).getByLabelText('Try it again in Korean')).toHaveValue('')
    expect(within(item).getByLabelText('Try it again in Korean')).toHaveFocus()
    // Practice leaves saved data, and so exams, mistakes and mastery, exactly as it was. It asks the AI nothing.
    expect(readSaved(storage)).toEqual(before)
    expect(requestTutor).not.toHaveBeenCalled()
  })

  it('shows the suggestion on request and links a known grammar point to its lesson', async () => {
    const user = userEvent.setup()
    renderApp('/practice/corrections', { storage: storageWith({ tutorSessions: [session], savedCorrections: [grammar] }) })
    const item = await card(grammar.original)
    await user.click(within(item).getByRole('button', { name: 'Show the suggestion' }))
    expect(item).not.toHaveTextContent('Your new try')
    expect(within(item).getByRole('link', { name: 'Study this in Chapter 16' })).toHaveAttribute('href', '/learn/16#study-grammar-go-sipda')
    expect(within(item).getByRole('link', { name: 'See the conversation' })).toHaveAttribute('href', '/learn/16/tutor?session=tutor-1')
  })

  it('lets you edit a wrong suggestion and keeps the AI wording beside yours', async () => {
    const user = userEvent.setup()
    const storage = storageWith({ savedCorrections: [general] })
    renderApp('/practice/corrections', { storage })
    const item = await card(general.original)
    await user.click(within(item).getByRole('button', { name: 'Show the suggestion' }))
    await user.click(within(item).getByRole('button', { name: 'Edit suggestion' }))
    const box = within(item).getByLabelText('Corrected Korean')
    expect(box).toHaveFocus()
    await user.clear(box)
    expect(within(item).getByRole('button', { name: 'Save changes' })).toBeDisabled()
    await user.type(box, '회사 근처예요.')
    await user.click(within(item).getByRole('button', { name: 'Save changes' }))

    const suggestion = await within(item).findByRole('group', { name: 'Suggestion' })
    expect(suggestion).toHaveTextContent('Your edited version회사 근처예요.')
    expect(suggestion).toHaveTextContent(`The AI suggested${general.corrected}`)
    expect(item).toHaveTextContent('AI suggestion · not teacher-checkedEdited by you')
    expect(readSaved(storage).savedCorrections[0]).toMatchObject({ corrected: general.corrected, edit: { corrected: '회사 근처예요.' } })
  })

  it('removes only the chosen correction, after asking, and moves focus to the count', async () => {
    const user = userEvent.setup()
    const storage = storageWith({ tutorSessions: [session], savedCorrections: [general, grammar] })
    renderApp('/practice/corrections', { storage })
    await user.click(within(await card(general.original)).getByRole('button', { name: 'Remove' }))
    const dialog = screen.getByRole('dialog', { name: 'Remove this correction?' })
    await user.click(within(dialog).getByRole('button', { name: 'Keep it' }))
    expect(readSaved(storage).savedCorrections).toHaveLength(2)

    await user.click(within(await card(general.original)).getByRole('button', { name: 'Remove' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Remove' }))
    await waitFor(() => expect(screen.getByText('Correction removed. 1 saved correction')).toHaveFocus())
    expect(readSaved(storage).savedCorrections).toEqual([grammar])
    expect(readSaved(storage).tutorSessions).toEqual([session])
  })

  it('still works when the conversation and the concept are gone', async () => {
    const user = userEvent.setup()
    const orphan = { ...grammar, conceptId: 'grammar.no-longer-here' }
    renderApp('/practice/corrections', { storage: storageWith({ savedCorrections: [orphan] }) })
    const item = await card(orphan.original)
    expect(item).toHaveTextContent('The conversation is no longer saved. This copy still works.')
    expect(item).toHaveTextContent('Chapter 16 · Role-play')
    await user.click(within(item).getByRole('button', { name: 'Show the suggestion' }))
    expect(item).toHaveTextContent(`Other: ${orphan.pattern}`)
    expect(within(item).queryByRole('link')).not.toBeInTheDocument()
  })

  it('filters by chapter once there is more than one', async () => {
    const user = userEvent.setup()
    const other = { ...general, id: 'tutor-2:1', chapterId: 'ch11' as const, original: '청소 해요' }
    renderApp('/practice/corrections', { storage: storageWith({ savedCorrections: [withEdit(grammar, grammar, NOW), other] }) })
    expect(await screen.findAllByRole('article')).toHaveLength(2)
    await user.selectOptions(screen.getByLabelText('Chapter'), 'ch11')
    expect(screen.getByRole('article', { name: '청소 해요' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(1)
  })

  it('is linked from Mistakes without counting as a mistake', async () => {
    renderApp('/practice/mistakes', { storage: storageWith({ savedCorrections: [general] }) })
    expect(await screen.findByRole('link', { name: 'Practice saved AI corrections (1)' })).toHaveAttribute('href', '/practice/corrections')
    expect(screen.getByText(/No mistakes yet/)).toBeInTheDocument()
  })
})
