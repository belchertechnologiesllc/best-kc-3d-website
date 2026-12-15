import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'

const inclusions = [
  'Ongoing planning support and guidance from the moment you sign your contract',
  'Wedding design and styling tailored to bring your unique vision to life',
  'Vendor recommendations and communication handled on your behalf',
  'Custom wedding day timeline — built around every detail of your celebration',
  'Rental coordination and reception layout planning',
  'Ceremony rehearsal coordination to ensure your day runs seamlessly',
  'Full wedding day coordination with a lead planner and assistant on-site for 12+ hours',
]

export function Planning() {
  usePageTitle('Wedding Planning')

  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="mb-6 text-3xl text-wine-800 md:text-4xl">Full-Service Planning &amp; Coordination</h1>

      <p className="mb-4 text-lg leading-relaxed text-ink-700">
        Our full-service planning package is designed to guide you through every step of the planning process
        while creating a beautifully cohesive wedding day.
      </p>
      <p className="mb-10 text-lg leading-relaxed text-ink-700">
        We provide expert planning, thoughtful design, and seamless coordination—handling the details,
        logistics, and vendor communication so you can enjoy your engagement without added stress.
      </p>

      <h2 className="mb-5 text-2xl text-wine-800">What&apos;s Included:</h2>
      <ul className="mb-10 space-y-3">
        {inclusions.map((item) => (
          <li key={item} className="flex gap-3 text-ink-700">
            <span className="mt-1 text-sage-700" aria-hidden="true">
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <p className="mb-8 text-lg text-ink-700">
        Your investment with BEST-KC starts at <strong className="text-wine-800">$2,000</strong>. Packages are
        customized to fit your wedding vision and needs.
      </p>

      <Link to="/contact" className="btn btn-primary">
        Start the Conversation
      </Link>
    </section>
  )
}
