/*
  Loads a rarely used screen only when it is opened, so it stays out of the main download.
  React.lazy would do this too, but it remembers a failed download forever, so "Try again" could never work.
*/

const resetFailed = new Set<() => void>()

/** Returns a function that downloads the screen once and then reuses it. Read its result with React's use(). */
export function screenLoader<T>(load: () => Promise<T>): () => Promise<T> {
  let current: Promise<T> | undefined
  let failed = false
  // The failure is kept until "Try again", so the page shows an error instead of retrying in a loop.
  resetFailed.add(() => {
    if (!failed) return
    failed = false
    current = undefined
  })
  return () => {
    if (!current) {
      current = load()
      current.catch(() => {
        failed = true
      })
    }
    return current
  }
}

/** Lets failed screen downloads be tried again. */
export function forgetFailedScreens(): void {
  for (const reset of resetFailed) reset()
}
