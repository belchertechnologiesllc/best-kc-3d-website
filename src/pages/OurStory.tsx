import { usePageTitle } from '../lib/usePageTitle'

export function OurStory() {
  usePageTitle('Our Story')

  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1.3fr]">
        <img
          src="/images/photos/kristin-portrait.webp"
          alt="Kristin Belcher, owner and lead planner of BEST-KC, holding a bouquet"
          className="w-full rounded object-cover"
        />
        <div>
          <h1 className="mb-6 text-3xl text-wine-800 md:text-4xl">Our Story</h1>
          <p className="mb-4 text-lg leading-relaxed text-ink-700">
            Kristin&apos;s journey into event coordination began in college, where she served as social chair for her
            sorority and discovered a passion for thoughtful planning and meaningful gatherings. After graduation,
            she continued designing and hosting celebrations for friends and family.
          </p>
          <p className="text-lg leading-relaxed text-ink-700">
            In 2021, she joined a local Kansas City venue, where her role evolved from venue management into
            full-service wedding and event planning, along with learning floral design. Her dedication to creating
            seamless, joyful celebrations—and helping clients feel supported every step of the way—remains at the
            heart of our company.
          </p>
        </div>
      </div>
    </section>
  )
}
