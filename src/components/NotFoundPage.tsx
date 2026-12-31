import { Link } from 'react-router'
import { PageHeader } from './PageHeader'
import links from './links.module.css'
import { Notice } from './Notice'

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page not found" />
      <Notice>
        <p>This address doesn't match any page in Kongbu.</p>
        <p>
          <Link to="/" className={links.go}>Go to the dashboard</Link>
        </p>
      </Notice>
    </>
  )
}
