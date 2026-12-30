import { screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { renderApp } from '../../test/renderApp'

// Every real chapter has drills now, so this shows Chapter 1 as if it had none.
vi.mock('../../content/useChapterContent', async (original) => {
  const real = await original<typeof import('../../content/useChapterContent')>()
  return {
    ...real,
    useChapterContent: (...args: Parameters<typeof real.useChapterContent>) => ({ ...real.useChapterContent(...args), drills: undefined }),
  }
})

it('chapters without drills show no drill card', async () => {
  renderApp('/learn/1')
  await screen.findByRole('region', { name: '단어 연습 Word practice' })
  expect(screen.queryByRole('region', { name: '형태 연습 Form drills' })).not.toBeInTheDocument()
  expect(screen.queryByRole('link', { name: 'Drill the forms' })).not.toBeInTheDocument()
})
