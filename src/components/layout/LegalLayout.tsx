import type { ReactNode } from 'react'
import { usePageTitle } from '../../lib/usePageTitle'

export function LegalLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string
  lastUpdated?: string
  children: ReactNode
}) {
  usePageTitle(title)

  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="mb-2 text-3xl text-wine-800 md:text-4xl">{title}</h1>
      {lastUpdated && <p className="mb-8 text-sm text-mauve-500">Last updated: {lastUpdated}</p>}
      <div className="space-y-6 text-ink-700 leading-relaxed [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink-900 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6 [&_a]:text-wine-700 [&_a]:underline">
        {children}
      </div>
    </section>
  )
}
