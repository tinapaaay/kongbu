import { use } from 'react'
import { act, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { ContentBoundary } from './ContentBoundary'
import { screenLoader } from './screenLoader'

it('downloads a screen once, and "Try again" retries a failed download', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const download = vi.fn<() => Promise<string>>().mockRejectedValueOnce(new Error('offline')).mockResolvedValue('Tutor is here')
  const load = screenLoader(download)
  const Screen = () => <p>{use(load())}</p>
  const page = <ContentBoundary resetKey="/a"><Screen /></ContentBoundary>
  // act() waits for the download, which React does not do on its own in tests.
  const view = await act(async () => render(page))

  const retry = screen.getByRole('button', { name: 'Try again' })
  await act(async () => retry.click())
  expect(screen.getByText('Tutor is here')).toBeVisible()

  view.rerender(page)
  expect(download).toHaveBeenCalledTimes(2)
})
