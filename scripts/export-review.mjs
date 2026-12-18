// Writes a teacher review sheet (printable HTML + CSV) for one chapter's questions, or every chapter's.
//   npm run export:review -- 11
//   npm run export:review -- --all
//   npm run export:review -- --combined 11-20
// Output goes to exports/, which Git ignores: the sheets are copies of src/content, never committed.
// See docs/content/teacher-review.md.
import { mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { runnerImport } from 'vite'

const args = process.argv.slice(2)
const combined = args.includes('--combined')

// The content uses Vite features (import.meta.glob), so load it through Vite instead of plain Node.
// configFile: false skips the app's plugins (React, PWA), which loading data doesn't need.
async function load(file) {
  const { module } = await runnerImport(resolve(file), { configFile: false, logLevel: 'error' })
  return module
}
const content = await load('src/content/allContent.ts')
const sheet = await load('src/content/reviewSheet.ts')

const withQuestions = content.chapters.filter((c) => content.getQuestionsForChapter(c.id).length > 0)
let targets
try {
  targets = sheet.selectReviewChapters(withQuestions, args.filter(arg => arg !== '--combined'))
} catch (error) {
  console.error(error.message)
  process.exit(1)
}

const outDir = 'exports'
await mkdir(outDir, { recursive: true })
const generatedOn = new Date().toISOString().slice(0, 10)

const inputs = targets.map(chapter => ({
  chapter, questions: content.getQuestionsForChapter(chapter.id), concepts: content.concepts, generatedOn,
}))
const numbers = targets.map(c => c.number)
const selection = numbers.length > 1 && numbers.at(-1) - numbers[0] === numbers.length - 1
  ? `${numbers[0]}-${numbers.at(-1)}`
  : numbers.join('_')

for (const input of combined ? [inputs] : inputs) {
  for (const [ext, build] of [['html', sheet.reviewSheetHtml], ['csv', sheet.reviewSheetCsv]]) {
    const name = combined ? `chapters-${selection}-review-sheet.${ext}` : sheet.reviewSheetFileName(input.chapter, ext)
    const path = join(outDir, name)
    await writeFile(path, build(input), 'utf8')
    console.log(`Wrote ${path}`)
  }
}
