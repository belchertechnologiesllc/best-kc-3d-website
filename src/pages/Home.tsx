import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'

const teasers = [
  {
    heading: 'Wedding Planning',
    body: [
      'Planning your wedding should be a joyful experience, not a stressful one. I am here to provide you with expert planning, beautiful design, and flawless coordination.',
      'From managing vendor communication to taking care of logistics, I ensure that every detail is well handled, leaving you free to savor every moment of your celebration.',
    ],
    to: '/planning',
  },
  {
    heading: 'Florals',
    body: [
      'I specialize in creating stunning floral arrangements for weddings, special occasions, and high school dances. My passion for flowers shines through in every design, ensuring that your event reflects your unique vision.',
      'Let me help you bring your dreams to life with our personalized floral services.',
    ],
    to: '/florals',
  },
  {
    heading: 'About Me',
    body: [
      "Welcome to BEST-KC, where every petal tells a story! My passion for event coordination blossomed in college, and I've been committed ever since to helping clients design joyful celebrations. Trust me to support you through every detail so that your special occasion is nothing short of magical.",
    ],
    to: '/our-story',
  },
] as const

export function Home() {
  usePageTitle('Kansas City Wedding Planning & Florals')

  return (
    <>
      <section>
        <img
          src="/images/photos/hero.webp"
          alt="BEST-KC — Kansas City Wedding Planning & Florals. Bride and bridesmaids in champagne dresses at an outdoor garden wedding."
          className="aspect-[1200/630] w-full object-cover object-top"
        />
        <div className="flex justify-center bg-cream-100 py-6">
          <Link to="/contact" className="btn btn-primary">
            Start the Conversation
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {teasers.map((t) => (
            <div key={t.heading} className="flex flex-col items-start text-left">
              <h2 className="mb-4 text-2xl text-wine-800">{t.heading}</h2>
              {t.body.map((p) => (
                <p key={p} className="mb-4 text-ink-700 leading-relaxed">
                  {p}
                </p>
              ))}
              <Link to={t.to} className="mt-auto font-bold text-wine-700 underline decoration-blush-500 underline-offset-4 hover:text-wine-800">
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
