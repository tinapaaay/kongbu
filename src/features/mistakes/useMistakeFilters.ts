import { useSearchParams } from 'react-router'

export type DateRange = 'all' | '7' | '30'

/** Which mistakes to list. Open is the default: those are the ones to work on. */
export type StatusView = 'open' | 'fixed' | 'all'

export interface MistakeFilters {
  chapterId: string
  conceptId: string
  range: DateRange
  status: StatusView
}

const RANGES: DateRange[] = ['all', '7', '30']
const STATUSES: StatusView[] = ['open', 'fixed', 'all']

/**
 * Filters live in the page address (?chapter=ch11&concept=...&range=7),
 * so a filtered view survives refresh, can be bookmarked, and can be linked to.
 * Empty values mean "all" and are left out of the address, and so is the default status, open.
 * Status is a view switch, not a filter: "Clear filters" leaves it alone.
 */
export function useMistakeFilters() {
  const [params, setParams] = useSearchParams()

  const range = params.get('range') as DateRange | null
  const status = params.get('status') as StatusView | null
  const filters: MistakeFilters = {
    chapterId: params.get('chapter') ?? '',
    conceptId: params.get('concept') ?? '',
    range: range && RANGES.includes(range) ? range : 'all',
    status: status && STATUSES.includes(status) ? status : 'open',
  }

  function update(changes: Partial<MistakeFilters>) {
    const next = { ...filters, ...changes }
    // Changing the chapter clears the concept, which may belong to another chapter.
    if (changes.chapterId !== undefined && changes.chapterId !== filters.chapterId) next.conceptId = ''
    const search = new URLSearchParams()
    if (next.chapterId) search.set('chapter', next.chapterId)
    if (next.conceptId) search.set('concept', next.conceptId)
    if (next.range !== 'all') search.set('range', next.range)
    if (next.status !== 'open') search.set('status', next.status)
    setParams(search, { replace: true })
  }

  const isFiltered = Boolean(filters.chapterId || filters.conceptId || filters.range !== 'all')

  return { filters, update, clear: () => update({ chapterId: '', conceptId: '', range: 'all' }), isFiltered }
}

/** The earliest moment included by a date range, or undefined for all time. */
export function rangeStart(range: DateRange, now: Date): Date | undefined {
  if (range === 'all') return undefined
  return new Date(now.getTime() - Number(range) * 86_400_000)
}
