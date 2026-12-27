# Architecture — Apex Construction Group (Florida)

## Stack
React 19 + TypeScript + Vite + Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion (`motion/react`), Lucide React, tRPC + Express + Drizzle/MySQL (managed DB) for estimate submissions. Single-page site (`/` → `client/src/pages/Home.tsx`) with anchored sections; no client routing beyond the starter catch-all.

## Structure
- `client/src/components/site/` — Logo (SVG), Navbar, Hero, About, Services, WhyUs, Process, Projects (filter + lightbox), FloridaExpertise, Testimonials (infinite marquee), EstimateForm, ServiceAreas, Contact, Footer, Reveal helpers, data (`data.ts`).
- `client/public/images/`, `client/public/videos/hero.mp4` (Mixkit free licence, re-encoded 720p), `concrete.mp4`; poster `hero-poster.jpg`. Favicon + logo SVGs in `client/public/`.
- `server/routers.ts` — `estimates.create` (public, zod-validated, DB insert) + `estimates.listMine` not exposed; owner reads rows in DB. `server/db.ts` — `insertEstimate`, `insertNewsletter`.
- `drizzle/schema.ts` — `estimate_requests`, `newsletter_subscribers` (+ starter `users`).

## Design
- **Movement:** Architectural blueprint modernism — structured grids, dimension lines, measured type.
- **Palette:** Deep navy `#0A1F33`, charcoal `#14181D`, concrete greys, white; signature safety amber `#F59E0B`→`#F97316` gradient accent. Amber on navy = ownable brand colour.
- **Typography:** Archivo (headings, tight tracking, uppercase labels) + Inter (body) via Google Fonts in `index.html`.
- **Signature elements:** custom Apex-peak SVG logo, blueprint grid backgrounds, numbered architectural sections, animated counters.
- **Motion:** Framer Motion scroll reveals, parallax hero, infinite testimonial marquee (CSS, pause-on-hover, reduced-motion aware), lightbox, filters.

## Config / deployment
- Features: `server:true, database:true` (revision 2). Dev command must be updated to `pnpm dev` (server) — currently `pnpm dev:static`.
- Manus publish: hybrid — build `pnpm build` (vite + esbuild server), output `dist/public`, routes `/api/*` → server, `/*` → static SPA fallback.
- Vercel: `vercel.json` rewrites `/api/*` to `api/index.ts` (Vercel function wrapping the Express app exported from `server/_core/index.ts` app factory — see `api/index.ts`), SPA fallback to `index.html`, `outputDirectory: dist/public`. README documents both paths. Note: Vercel needs `DATABASE_URL` (or Neon/Supabase) set as env var; code degrades gracefully if DB absent (returns `stored:false` demo receipt).

## SEO
Title/meta/OG/JSON-LD (`GeneralContractor`) in `index.html`, semantic headings, descriptive alt text, demo-content disclaimers (fictional company/reviews/service areas).

## Docs delivered
`README.md` (run + Vercel deploy), this file, `requirements.md`.
