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

The Contact, Dance order, and Flower Subscription forms each post to their
own Web3Forms access key, a free form-backend service that emails
submissions straight to kristin@best-kc.com — no custom backend required.
Each form has its own key so submissions can be filtered/routed separately.

1. Copy `.env.example` to `.env` and set each form's access key:
   ```
   VITE_WEB3FORMS_CONTACT_KEY=...
   VITE_WEB3FORMS_DANCE_KEY=...
   VITE_WEB3FORMS_SUBSCRIBE_KEY=...
   ```
2. Restart the dev server / redeploy. A form shows a friendly error asking
   people to call or email instead — rather than failing silently — if its
   key isn't set.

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
`/florals` work with client-side routing. Set the three
`VITE_WEB3FORMS_*_KEY` variables above as environment variables on the
host so forms work in production.
