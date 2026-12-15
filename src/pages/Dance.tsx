import { usePageTitle } from '../lib/usePageTitle'
import { DanceOrderForm } from '../components/forms/DanceOrderForm'

export function Dance() {
  usePageTitle('Homecoming & Prom Flowers')

  return (
    <section className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="mb-4 text-3xl text-wine-800 md:text-4xl">Homecoming &amp; Prom Flowers</h1>
      <p className="mb-2 text-lg leading-relaxed text-ink-700">
        One form per order, please. Tell me about the dress and I&apos;ll design the flowers to match.
      </p>
      <p className="mb-2 font-bold text-ink-700">Mini bouquet $30 · Corsage $30 · Boutonniere $25</p>
      <p className="mb-10 text-sm text-mauve-500">
        Prices plus sales tax. Pickup in Liberty, or delivery from $35 (Kristin will confirm). Pay by cash or Venmo.
      </p>
      <DanceOrderForm />
    </section>
  )
}
