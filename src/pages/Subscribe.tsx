import { usePageTitle } from '../lib/usePageTitle'
import { SubscriptionForm } from '../components/forms/SubscriptionForm'
import { Accordion } from '../components/ui/Accordion'
import { site } from '../lib/content'

const weeklyBloomIncludes = [
  'A new arrangement every week, my pick of what’s fresh and in season, sized for a kitchen table or front desk.',
  'Delivery every Wednesday between 10 a.m. and 4 p.m., included in the price anywhere in my delivery area.',
  'Your first arrangement comes in a vase. After that, leave last week’s vase out and I’ll swap it for the new one.',
  'Skip up to 2 weeks a quarter when you’re away. Each skipped week comes off your next bill.',
  'No contract. It’s month to month, and you can cancel any month.',
  'One payment a month, by cash or Venmo.',
  'Good for your own kitchen table, an office, salon, or shop front desk, or a gift for someone close by.',
]

const milestonesIncludes = [
  'Mother’s Day: delivered Friday, May 7 or Saturday, May 8, 2027, in time for Sunday. Sign up by April 23, 2027 to include it.',
  'A birthday: delivered on the day. If it falls on a Sunday, it arrives Saturday.',
  'An anniversary or "just because": on the date you choose. No birthday to celebrate? Pick a second "just because" date.',
  'A bigger arrangement than the weekly, designed for the person and the occasion.',
  'Each one comes in a vase that’s theirs to keep.',
  'A handwritten card with your message.',
  'A milestone birthday or anniversary (a 50th, a Sweet 16, a 25th)? Check the box on the form and I’ll make it extra special.',
  'One payment. Nothing to remember and nothing to manage.',
  'Good for Mom, grandparents, your spouse, or anyone you’d like to remember three times next year, especially if you don’t live close by. Each Milestones is for one person; for a second person, sign up again.',
]

const faqItems = [
  {
    question: 'Where do you deliver?',
    answer: (
      <>
        <p className="mb-2">
          I deliver to Liberty and Pleasant Valley (64068), Kearney (64060), Smithville (64089), Gladstone (64118
          and 64119), and the Kansas City Northland (64155, 64156, 64157, and 64158). Delivery is included in the
          price.
        </p>
        <p>
          Outside those ZIPs? Send me a message and I&apos;ll tell you if I can make it work. If nobody&apos;s home,
          I&apos;ll leave your flowers in a shaded spot by the door, or with the front desk, and text you a photo.
          Gate codes go in the notes box on the form.
        </p>
      </>
    ),
  },
  {
    question: 'Can I skip a week or cancel?',
    answer: (
      <>
        <p className="mb-2">
          Yes. Weekly Bloom is month to month, with no contract. To skip a week, text or email me by the Wednesday
          before. You can skip up to 2 weeks a quarter, and each skipped week is a $45 credit on your next bill. If
          I ever can&apos;t deliver on a Wednesday, you get the same credit. To cancel, let me know by the 25th and
          your flowers stop at the end of that month. The month you&apos;ve already paid for isn&apos;t refunded.
        </p>
        <p>
          For Milestones, you can change a date or address with 14 days&apos; notice. You can get a full refund
          until I order flowers for your first arrangement; after that, Milestones can&apos;t be refunded. Signing
          up after April 23, 2027? When I confirm, I&apos;ll swap Mother&apos;s Day for another date of your choice;
          just note it in &quot;Anything else I should know?&quot;
        </p>
      </>
    ),
  },
  {
    question: 'What does "billed monthly" mean for Weekly Bloom?',
    answer: (
      <p>
        Weekly Bloom is $45 a week, billed as a flat $195 a month plus tax. That&apos;s $45 a week over a full year:
        52 weeks divided into 12 equal payments. Some months have four Wednesdays and some have five, but your bill
        stays the same. On the 1st of each month I send one request for $195 plus tax, due by the 5th. If you start
        partway through a month, your first request is just $45 for each delivery left in that month, plus tax.
        Your total with tax is on every request, so there&apos;s no guessing.
      </p>
    ),
  },
  {
    question: 'Can I send a subscription as a gift?',
    answer: (
      <p>
        Yes. Check &quot;Is this a gift?&quot; on the form and add the recipient&apos;s name and address. You pay,
        and I&apos;ll keep in touch with you, not them, so the surprise stays a surprise. If it&apos;s okay for me to
        text them about delivery, tell me in the notes. Every gift comes with a handwritten card with your message.
        A Weekly Bloom gift is billed to you each month. Milestones is paid once, so it&apos;s the easy gift for a
        parent or grandparent. Sign up at least 14 days before the first date you&apos;d like.
      </p>
    ),
  },
  {
    question: 'What if someone has allergies?',
    answer: (
      <p>
        Tell me in the &quot;Anything else I should know?&quot; box. I&apos;ll leave out any flower you name and can
        choose low-scent, low-pollen flowers. I can&apos;t promise an arrangement that&apos;s completely
        allergen-free.
      </p>
    ),
  },
  {
    question: 'How do I pay?',
    answer: (
      <p>
        Cash or Venmo. Nothing is charged when you fill out the form; I&apos;ll send your total and payment details
        after I confirm your subscription. Venmo goes to {site.venmo}. Weekly Bloom is due by the 5th of each month,
        and deliveries pause if a payment is more than 5 days late. Cash is due by the 5th too; just let me know and
        I&apos;ll set up a time with you to hand it off. Milestones is paid in full within 7 days of confirming,
        which holds your dates. You&apos;ll get an emailed receipt for every payment.
      </p>
    ),
  },
]

export function Subscribe() {
  usePageTitle('Flower Subscriptions')

  return (
    <>
      <section className="mx-auto max-w-3xl px-5 pt-16 pb-10 text-center">
        <h1 className="mb-4 text-3xl text-wine-800 md:text-4xl">
          Fresh flowers from Liberty, every week or on the days that matter
        </h1>
        <p className="mb-4 text-lg text-ink-700">
          Flower subscriptions from BEST-KC, delivered around Liberty and the Kansas City Northland.
        </p>
        <p className="mx-auto max-w-2xl text-ink-700">
          I&apos;m Kristin Belcher, and I design wedding and event flowers here in Liberty. Now you can have my
          flowers on an ordinary week, not just on a wedding day. Choose fresh flowers every Wednesday for your home
          or business, or three arrangements in 2027 for someone you love. Either way, you sign up once and I take
          care of the rest.
        </p>
      </section>

      <section className="mx-auto max-w-2xl px-5 pb-16">
        <SubscriptionForm />
      </section>

      <section className="bg-cream-100 px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-3xl text-wine-800">Plan details</h2>

          <div className="mb-10">
            <h3 className="mb-1 text-xl font-bold text-ink-900">Weekly Bloom</h3>
            <p className="mb-1 text-ink-700">$45 a week, billed as a flat $195 a month plus tax.</p>
            <p className="mb-1 text-ink-700">Prepaid month: $175, plus tax. 4 weekly bouquets, paid upfront. Saves $5 vs the weekly rate.</p>
            <p className="mb-4 text-ink-700">Prepaid quarter: $525, plus tax. 12 weekly bouquets, paid upfront. Saves $15 vs the weekly rate.</p>
            <p className="mb-3 text-ink-700">A fresh arrangement delivered every Wednesday, from your start date through December 31, 2027.</p>
            <p className="mb-2 font-bold text-ink-900">What&apos;s included:</p>
            <ul className="space-y-2">
              {weeklyBloomIncludes.map((item) => (
                <li key={item} className="flex gap-3 text-ink-700">
                  <span className="mt-1 text-sage-700" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-1 text-xl font-bold text-ink-900">Milestones</h3>
            <p className="mb-4 text-ink-700">$250 one time, plus tax. Three arrangements.</p>
            <p className="mb-3 text-ink-700">Three arrangements in 2027: Mother&apos;s Day, a birthday, and an anniversary or a &quot;just because&quot; day you pick.</p>
            <p className="mb-2 font-bold text-ink-900">What&apos;s included:</p>
            <ul className="space-y-2">
              {milestonesIncludes.map((item) => (
                <li key={item} className="flex gap-3 text-ink-700">
                  <span className="mt-1 text-sage-700" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-3xl text-wine-800">How it works</h2>
          <ol className="space-y-4">
            <li className="text-ink-700">
              <strong>1.</strong> Pick a plan and fill out the form below. Tell me who the flowers are for, where
              they go, and the dates that matter.
            </li>
            <li className="text-ink-700">
              <strong>2.</strong> I&apos;ll confirm within 48 hours. I&apos;ll text or email to confirm your plan,
              your start date or dates, and your total with tax, along with how to pay by cash or Venmo.
            </li>
            <li className="text-ink-700">
              <strong>3.</strong> Your flowers arrive. Weekly Bloom starts on the Wednesday you pick, at least a
              week after you sign up. Milestones arrive on the dates you chose.
            </li>
          </ol>
        </div>
      </section>

      <section className="bg-cream-100 px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-3xl text-wine-800">Questions</h2>
          <Accordion items={faqItems} />
        </div>
      </section>

      <section className="px-5 py-16 text-center">
        <h2 className="mb-3 text-3xl text-wine-800">Ready for flowers?</h2>
        <p className="mb-2 text-ink-700">
          Fill out the form above and I&apos;ll be in touch within 48 hours to confirm. Nothing is charged until
          I&apos;ve confirmed everything with you.
        </p>
        <p className="text-ink-700">
          Questions first? Text me at{' '}
          <a href={site.phoneHref} className="text-wine-700 underline">
            {site.phone}
          </a>{' '}
          or email{' '}
          <a href={`mailto:${site.email}`} className="text-wine-700 underline">
            {site.email}
          </a>
          .
        </p>
      </section>
    </>
  )
}
