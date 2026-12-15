import { Link } from 'react-router-dom'
import { footerLegalLinks, site } from '../../lib/content'

export function Footer() {
  return (
    <footer className="border-t border-mauve-100 bg-cream-100">
      <div className="mx-auto max-w-6xl px-5 py-10 text-center">
        <nav className="mb-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-ink-700">
          {footerLegalLinks.map((item, i) => (
            <span key={item.label} className="flex items-center gap-2">
              {i > 0 && <span className="text-mauve-300">|</span>}
              {'to' in item ? (
                <Link to={item.to} className="hover:text-wine-700">
                  {item.label}
                </Link>
              ) : (
                <a href={item.href} target="_blank" rel="noreferrer" className="hover:text-wine-700">
                  {item.label}
                </a>
              )}
            </span>
          ))}
        </nav>

        <div className="mb-4 flex items-center justify-center gap-4">
          <a
            href={site.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="BEST-KC on Facebook"
            className="text-ink-700 hover:text-wine-700"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
            </svg>
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="BEST-KC on Instagram"
            className="text-ink-700 hover:text-wine-700"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>

        <p className="text-sm text-ink-700">
          Tel.{' '}
          <a href={site.phoneHref} className="hover:text-wine-700">
            {site.phone}
          </a>
        </p>
        <p className="text-sm text-ink-700">
          Email.{' '}
          <a href={`mailto:${site.email}`} className="hover:text-wine-700">
            {site.email}
          </a>
        </p>
        <p className="mt-3 text-xs text-mauve-500">Proudly designed by BelcherTechnologies, LLC</p>
        <p className="text-xs text-mauve-500">© 2026 by BEST-KC. All rights reserved</p>
      </div>
    </footer>
  )
}
