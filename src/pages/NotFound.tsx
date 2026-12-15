import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'

export function NotFound() {
  usePageTitle('Page Not Found')

  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="mb-4 text-3xl text-wine-800 md:text-4xl">Page Not Found</h1>
      <p className="mb-8 text-lg text-ink-700">
        We couldn&apos;t find that page. It may have moved, or the link may be out of date.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </section>
  )
}
