import { Link } from 'react-router'
import tabs from '../components/tabs.module.css'

const PAGES = [
  { id: 'mistakes', to: '/practice/mistakes', label: 'Mistakes' },
  { id: 'listening', to: '/practice/listening', label: 'Listening' },
  { id: 'mock', to: '/mock', label: 'Mock test' },
] as const

/** Switches between the pages of the Practice section. Smart review has no page of its own: it starts from Mistakes. */
export function PracticeTabs({ current }: { current: (typeof PAGES)[number]['id'] }) {
  return (
    <nav aria-label="Practice" className={tabs.tabs}>
      {PAGES.map((page) => (
        <Link
          key={page.id}
          to={page.to}
          aria-current={page.id === current ? 'page' : undefined}
          className={page.id === current ? `${tabs.tab} ${tabs.active}` : tabs.tab}
        >
          {page.label}
        </Link>
      ))}
    </nav>
  )
}
