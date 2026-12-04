# River Region Relocation Planner

An interactive neighborhood matching tool for **Living in Montgomery** (Britt Dowling, REALTOR®). Buyers answer a short quiz and get 2–3 personalized neighborhood recommendations across Montgomery, Prattville, Pike Road, and Wetumpka.

## What it does

- Collects budget, household, home type, commute priority, amenities, and military status
- Scores curated River Region neighborhood profiles
- Returns a tailored shortlist with median prices, school pulse, local spots, HOA notes, and listing/map links
- Ends with a clear CTA to book a consult with Britt

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3417](http://localhost:3417) if you start the server with that port, or the port printed by Next.js.

```bash
npm run dev -- --port 3417
```

## Project notes

- Neighborhood data lives in `src/data/neighborhoods.ts` (sample market snapshots — refresh from MLS / local knowledge before promoting widely)
- Matching logic lives in `src/lib/match.ts`
- UI is Next.js + TypeScript + Tailwind + shadcn/ui

## Brand

Built for [Living in Montgomery](https://www.livinginmontgomeryal.com/) / [Britt Dowling](https://brittdowling.com/).
