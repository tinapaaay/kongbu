import { expect, type Page } from '@playwright/test'

export const QUIZ_SIZE = 10

/** Waits for a page's main heading, which also means saved progress has loaded. */
export async function expectHeading(page: Page, name: string | RegExp) {
  await expect(page.getByRole('heading', { level: 1, name })).toBeVisible()
}

/** Opens Chapter 11 from the dashboard through Learn, the way a learner partway through the book would. */
export async function openChapter11FromDashboard(page: Page) {
  await page.goto('/')
  await expectHeading(page, '오늘의 공부')
  await page.getByRole('link', { name: 'Choose your chapter' }).or(page.getByRole('link', { name: /^See all \d+ chapters$/ })).first().click()
  await page.getByRole('link', { name: '집안일' }).click()
  await expectHeading(page, '집안일')
}

/** The question currently on screen (a fieldset named "N. prompt"). */
export function currentQuestion(page: Page) {
  return page.getByRole('group', { name: /^\d+\./ })
}

/** Picks the answer at a position (0–3) by clicking its row, like a learner. */
export async function chooseAnswer(page: Page, position: number) {
  await currentQuestion(page).locator('label').nth(position).click()
  await expect(currentQuestion(page).getByRole('radio').nth(position)).toBeChecked()
}

export async function goToNextQuestion(page: Page) {
  await page.getByRole('button', { name: 'Next →' }).click()
}

/** Opens the submit dialog and confirms it. */
export async function submitQuiz(page: Page) {
  await page.getByRole('button', { name: 'Submit quiz' }).click()
  const dialog = page.getByRole('dialog', { name: 'Submit your quiz?' })
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: /^Submit/ }).click()
  await expectHeading(page, 'Results')
}

/** Starts an exam from Chapter 11 and submits it straight away (every question skipped). */
export async function takeQuickExam(page: Page) {
  await openChapter11FromDashboard(page)
  await page.getByRole('button', { name: 'Start practice exam' }).first().click()
  await expect(currentQuestion(page)).toBeVisible()
  await submitQuiz(page)
}

/**
 * Replaces the browser's speech with a silent stand-in, because test browsers have no Korean voice. Call it before
 * opening a page. `spoken` lists the lines asked for; a clip keeps "playing" until something stops it.
 */
export async function fakeKoreanVoice(page: Page) {
  await page.addInitScript(() => {
    const state = { spoken: [] as string[], speaking: false }
    class Utterance {
      text: string
      constructor(text: string) {
        this.text = text
      }
    }
    const voice = { name: 'Yuna', lang: 'ko-KR', localService: true, default: true, voiceURI: 'yuna' }
    const engine = {
      getVoices: () => [voice],
      speak(utterance: Utterance) {
        state.spoken.push(utterance.text)
        state.speaking = true
      },
      cancel() {
        state.speaking = false
      },
      addEventListener() {},
      removeEventListener() {},
    }
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: Utterance, configurable: true })
    Object.defineProperty(window, 'speechSynthesis', { value: engine, configurable: true })
    Object.defineProperty(window, 'fakeSpeech', { value: state })
  })
  return () => page.evaluate(() => (window as unknown as { fakeSpeech: { spoken: string[]; speaking: boolean } }).fakeSpeech)
}
