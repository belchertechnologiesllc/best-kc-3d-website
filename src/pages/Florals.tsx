import { Link } from 'react-router-dom'
import { usePageTitle } from '../lib/usePageTitle'

type Item = { name: string; price: string; description: string }
type Category = { id: string; label: string; items: Item[] }

const categories: Category[] = [
  {
    id: 'bridal-party',
    label: 'Bridal Party',
    items: [
      {
        name: 'Boutonniere - Pinned',
        price: 'Starting at $25',
        description:
          'Clean polished boutonniere with magnetic fastener — no pins no fuss. Premium flowers effortlessly worn.',
      },
      {
        name: 'Boutonniere - Pocket Square',
        price: 'Starting at $25',
        description:
          'Premium boutonniere with intricate detailed design. Perfect for grooms and groomsmen who want something distinctive.',
      },
      {
        name: 'Bridal Bouquet',
        price: 'Starting at $200',
        description:
          'Custom hand-tied bridal bouquet with premium blooms and seasonal greenery. Designed to complement your style dress and wedding palette.',
      },
      {
        name: 'Bridesmaid Bouquet',
        price: 'Starting at $75',
        description: 'Custom bouquet coordinated with the bridal bouquet. Available as a smaller version or completely custom design.',
      },
      {
        name: 'Flower Crown',
        price: 'Starting at $40',
        description: 'Custom fresh floral crown designed to complement your wedding aesthetic. Beautiful for brides bridesmaids or flower girls.',
      },
      {
        name: 'Flower Petals',
        price: 'Starting at $20',
        description: 'Fresh flower petals for flower girl basket or aisle decoration.',
      },
      {
        name: 'Mini Bouquet',
        price: 'Starting at $30',
        description:
          'Petite hand-tied arrangement of premium blooms and greenery. Perfect for flower girls junior bridesmaids or anyone who deserves something special.',
      },
      {
        name: 'Wrist Corsage',
        price: 'Starting at $30',
        description: 'Classic pearl elastic wrist corsage featuring premium blooms. Elegant and designed to coordinate with your wedding colors.',
      },
    ],
  },
  {
    id: 'ceremony',
    label: 'Ceremony',
    items: [
      {
        name: 'Arbor / Altar Arrangement',
        price: 'Starting at $800',
        description:
          'Lush mix of blooms and greenery designed to frame your ceremony backdrop. Whether arch pillars or altar this arrangement makes the moment unforgettable.',
      },
    ],
  },
  {
    id: 'reception',
    label: 'Reception',
    items: [
      {
        name: 'Small Arrangement',
        price: 'Starting at $55',
        description: 'Petite custom arrangement of premium blooms and greenery. Perfect as a gift or accent piece.',
      },
      {
        name: 'Medium Arrangement',
        price: 'Starting at $75',
        description: 'A smaller take on the large arrangement — equally thoughtful and beautiful. Meaningful for any table or accent space.',
      },
      {
        name: 'Large Arrangement',
        price: 'Starting at $95',
        description: 'Statement arrangement of premium blooms and seasonal greenery. Beautiful for sweetheart tables entryways or gift tables.',
      },
      {
        name: 'Centerpiece Arrangement',
        price: 'Starting at $150',
        description: 'Custom floral centerpieces coordinated with your overall wedding design for a cohesive intentional look throughout the room.',
      },
    ],
  },
  {
    id: 'events-extras',
    label: 'Events & Extras',
    items: [
      {
        name: 'Flower Bar',
        price: 'Starting at $125',
        description:
          'DIY floral experience for showers rehearsal dinners and corporate events. Guests design their own bouquets from curated premium stems. Includes setup and minimum 10 bouquets at $10 each.',
      },
    ],
  },
  {
    id: 'homecoming-prom',
    label: 'Homecoming & Prom',
    items: [
      {
        name: 'HS Boutonniere - Pinned',
        price: 'Starting at $25',
        description: 'Classic pinned boutonniere for homecoming prom or special events. Handcrafted in Liberty MO.',
      },
      {
        name: 'HS Corsage',
        price: 'Starting at $30',
        description:
          'Homecoming and prom wrist corsage featuring premium blooms. Handcrafted in Liberty MO and designed to coordinate with your outfit and colors.',
      },
      {
        name: 'HS Mini Bouquet',
        price: 'Starting at $30',
        description: 'Petite hand-tied bouquet for homecoming prom or special events. Handcrafted in Liberty MO.',
      },
      {
        name: 'HS Boutonniere - Pocket',
        price: 'Starting at $25',
        description: 'Pocket square boutonniere for homecoming prom or special events. Handcrafted in Liberty MO.',
      },
    ],
  },
]

export function Florals() {
  usePageTitle('Florals')

  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="mb-4 text-3xl text-wine-800 md:text-4xl">Floral Offerings</h1>
      <p className="mb-2 text-ink-700">Wedding florist in Liberty, MO, serving the Kansas City Northland.</p>

      <nav aria-label="Jump to category" className="my-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <a
            key={cat.id}
            href={`#${cat.id}`}
            className="rounded-full border border-wine-800 px-4 py-1.5 text-sm text-wine-800 hover:bg-wine-800 hover:text-cream-50"
          >
            {cat.label}
          </a>
        ))}
      </nav>

      {categories.map((cat) => (
        <div key={cat.id} id={cat.id} className="mb-14 scroll-mt-24">
          <h2 className="mb-6 border-b border-mauve-100 pb-2 text-2xl text-wine-800">{cat.label}</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {cat.items.map((item) => (
              <div key={item.name} className="rounded border border-mauve-100 bg-cream-100 p-5">
                <div className="mb-1 flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-bold text-ink-900">{item.name}</h3>
                  <span className="shrink-0 text-sm font-bold text-wine-700">{item.price}</span>
                </div>
                <p className="text-sm leading-relaxed text-ink-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <p className="mb-6 max-w-2xl text-ink-700">
        Every arrangement we design at BEST-KC starts with you — your colors, your style, your moment. Whether
        you&apos;re planning a wedding, getting ready for prom, or just want something beautiful on your table, each
        piece is handcrafted with premium, seasonal blooms right here in Liberty, MO. No two arrangements are alike,
        and that&apos;s exactly the point.
      </p>
      <p className="mb-8 text-ink-700">
        <strong>Wedding florals have a $250 minimum.</strong>
      </p>

      <Link to="/contact" className="btn btn-primary">
        Request a flower quote
      </Link>
    </section>
  )
}
