export const site = {
  name: 'BEST-KC',
  tagline: 'Kansas City Wedding Planning & Florals',
  subtitle: 'Belcher Event Services Team',
  owner: 'Kristin Belcher',
  phone: '816.398.8286',
  phoneHref: 'tel:18163988286',
  email: 'kristin@best-kc.com',
  address: '1402 Timber Ridge Drive, Liberty, MO 64068',
  venmo: '@KristinBelcher',
  facebook: 'https://facebook.com/belcherevents',
  instagram: 'https://instagram.com/belcherevents/',
} as const

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Planning', to: '/planning' },
  { label: 'Florals', to: '/florals' },
  { label: 'Dance Flowers', to: '/dance' },
  { label: 'About Us', to: '/our-story' },
  { label: 'Contact', to: '/contact' },
  { label: 'Flower Subscriptions', to: '/subscribe' },
] as const

export const footerLegalLinks = [
  { label: 'Portfolio', to: '/floral-portfolio' },
  { label: 'Privacy', href: 'https://www.best-kc.com/privacy' },
  { label: 'Terms', href: 'https://www.best-kc.com/termsandconditions' },
  { label: 'Accessibility', href: 'https://www.best-kc.com/accessibility' },
  { label: 'Returns', href: 'https://www.best-kc.com/returns' },
  { label: 'Cookies', href: 'https://www.best-kc.com/cookies' },
] as const

export const floralCategories = [
  'Bridal and wedding bouquets',
  'Ceremony arches and installations',
  'Centerpieces and reception',
  'Corsages and boutonnieres',
  'Everyday, seasonal and sympathy',
  'Events and pop-ups',
] as const

export const portfolioImages = Array.from({ length: 32 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  return `/images/portfolio/portfolio-${n}.webp`
})
