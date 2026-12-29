import { screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { renderApp } from '../../test/renderApp'

// Every real chapter has content now, so this pretends that Chapter 60 has none.
vi.mock('../../content/useChapterContent', async (original) => ({
  ...(await original<typeof import('../../content/useChapterContent')>()),
  useChapterContent: () => ({ questions: [] }),
}))

it('shows the real title of a chapter without content, and says it is coming later', async () => {
  renderApp('/learn/60')
  expect(await screen.findByRole('heading', { level: 1, name: '근로자 보험' })).toBeInTheDocument()
  expect(screen.getByText(/coming later/)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /practice exam/ })).not.toBeInTheDocument()
})
