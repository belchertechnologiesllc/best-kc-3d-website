# BEST-KC — Kansas City Wedding Planning & Florals

The website for BEST-KC (Belcher Event Services Team), Kristin Belcher's
wedding planning and floral design studio based in Liberty, MO, serving the
Kansas City Northland. Built to match the real best-kc.com brand, content,
and page structure.

## Pages

- `/` — Home
- `/planning` — Full-service wedding planning package
- `/florals` — Itemized floral price list
- `/dance` — Homecoming/prom flower order form
- `/our-story` — About Kristin
- `/contact` — General inquiry form
- `/subscribe` — Weekly Bloom / Milestones flower subscriptions
- `/floral-portfolio` — Photo gallery

## Stack

- Vite + React + TypeScript
- React Router (client-side routing)
- Tailwind CSS v4, with the real BEST-KC brand palette/fonts in
  `src/styles/tokens.css` (Libre Baskerville, Lato, Lobster)
- Forms submit via [Web3Forms](https://web3forms.com) — see below

## Forms / Web3Forms setup

The Contact, Dance order, and Flower Subscription forms post to Web3Forms,
a free form-backend service that emails submissions straight to
kristin@best-kc.com — no custom backend required.

1. Go to https://web3forms.com and enter `kristin@best-kc.com` to get a
   free access key emailed to that inbox (no account needed).
2. Copy `.env.example` to `.env` and set:
   ```
   VITE_WEB3FORMS_KEY=your-access-key-here
   ```
3. Restart the dev server / redeploy. Until this key is set, forms show a
   friendly error asking people to call or email instead, rather than
   failing silently.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # tsc -b && vite build, outputs to dist/
npm run preview # serve the production build locally
```

## Deploy

`dist/` is a static build with no server-side requirements. `vercel.json`
rewrites all paths to `index.html` so direct links to routes like
`/florals` work with client-side routing. Set `VITE_WEB3FORMS_KEY` as an
environment variable on the host so forms work in production.
