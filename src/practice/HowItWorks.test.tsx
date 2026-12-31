import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { renderApp } from '../test/renderApp'

it('"How it works" stays closed until asked for, then shows the steps in order with their keys', async () => {
  const user = userEvent.setup()
  renderApp('/learn/11/words')
  await screen.findByRole('heading', { level: 1, name: 'Word practice' })
  const guide = () => screen.queryByRole('region', { name: 'How flashcards work' })
  expect(guide()).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'How it works' }))
  expect(guide()).toHaveFocus()
  expect(within(guide()!).getAllByRole('listitem')).toHaveLength(3)
  expect(within(guide()!).getByText('Space')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Close' }))
  expect(guide()).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'How it works' })).toHaveFocus()
})
