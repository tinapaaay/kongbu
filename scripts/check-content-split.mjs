// Fails if a chapter's questions ended up in the main app file instead of their own on-demand file.
// Every chapter in the main file would make every visit download all of them (issue #3).
// Also keeps the downloads within a size budget (issue #27), so the first load on a phone stays quick.
// Run after `npm run build`.
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'

/**
 * Compressed (gzip) size limits, which is roughly what a phone downloads. The first download was 148 KB (by this check) on 5 December 2026,
 * so this catches growth, not today's size. Raise it only on purpose, after checking what grew (see README "Download size").
 */
const MAIN_BUDGET_KB = 165
/** Each chapter's own file. The largest was about 8 KB. */
const CHAPTER_BUDGET_KB = 15
const kb = (text) => gzipSync(text).length / 1024

const html = await readFile('dist/index.html', 'utf8')
// The address may start with a base path (GitHub Pages serves from /kongbu/), so keep only assets/...
const entry = html.match(/<script[^>]+src="[^"]*?(assets\/[^"]+\.js)"/)?.[1]
if (!entry) {
  console.error('Could not find the main script in dist/index.html. Run `npm run build` first.')
  process.exit(1)
}

const chapterDirs = (await readdir('src/content', { withFileTypes: true }))
  .filter((d) => d.isDirectory() && /^chapter-\d+$/.test(d.name))
  .map((d) => d.name)

const scripts = (await readdir('dist/assets')).filter((f) => f.endsWith('.js'))
const main = await readFile(join('dist', entry), 'utf8')
const others = await Promise.all(
  scripts.filter((f) => `assets/${f}` !== entry).map(async (f) => ({ f, text: await readFile(join('dist/assets', f), 'utf8') })),
)

/**
 * Everything the first visit must download: the main file plus every file it imports directly, and theirs. The build tool
 * moves code shared with an on-demand screen into its own file, so the main file alone would look smaller than it is.
 * `import("./x.js")` (with a bracket) is on demand and doesn't count.
 */
const textOf = new Map([[entry.replace('assets/', ''), main], ...others.map((o) => [o.f, o.text])])
const first = new Set()
function addWithImports(file) {
  if (first.has(file) || !textOf.has(file)) return
  first.add(file)
  for (const [, next] of textOf.get(file).matchAll(/(?:from|import)\s*["']\.\/([^"']+\.js)["']/g)) addWithImports(next)
}
addWithImports(entry.replace('assets/', ''))
const firstText = [...first].map((f) => textOf.get(f)).join('\n')

const problems = []
for (const dir of chapterDirs) {
  // A sentence that appears only in this chapter's questions: the first explanation.
  const source = await readFile(join('src/content', dir, 'questions.ts'), 'utf8')
  const marker = source.match(/explanation:\s*'([^']{20,60})/)?.[1]
  if (!marker) {
    problems.push(`${dir}: could not find a question explanation to look for`)
    continue
  }
  if (firstText.includes(marker)) problems.push(`${dir}: its questions are in the first download (${[...first].join(', ')})`)
  const own = others.find((o) => o.text.includes(marker))
  if (!own) problems.push(`${dir}: its questions are not in any separate file`)
  else console.log(`${dir} loads on demand from assets/${own.f}`)
}

// Each file is compressed on its own, as it is downloaded.
const mainKb = [...first].reduce((sum, f) => sum + kb(textOf.get(f)), 0)
if (mainKb > MAIN_BUDGET_KB) {
  problems.push(
    `The first download is ${mainKb.toFixed(1)} KB compressed (${[...first].join(', ')}), over the ${MAIN_BUDGET_KB} KB budget. ` +
      'Find what grew (README "Download size"): load the new code with its screen or chapter instead, ' +
      'or raise MAIN_BUDGET_KB in scripts/check-content-split.mjs on purpose.',
  )
} else console.log(`First download: ${mainKb.toFixed(1)} KB compressed in ${first.size} ${first.size === 1 ? 'file' : 'files'} (budget ${MAIN_BUDGET_KB} KB)`)

for (const { f, text } of others.filter((o) => /^chapter-\d+-/.test(o.f))) {
  const size = kb(text)
  if (size > CHAPTER_BUDGET_KB) {
    problems.push(`${f} is ${size.toFixed(1)} KB compressed, over the ${CHAPTER_BUDGET_KB} KB budget per chapter.`)
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(problem)
  process.exit(1)
}
