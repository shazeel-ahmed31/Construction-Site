# Apex Construction Group — Florida

A premium single-page website for a fictional Florida general contractor: cinematic construction-video hero, custom SVG logo, filterable services and project gallery with lightbox, animated process timeline, continuously scrolling client reviews, Florida-specific expertise, a working free-estimate form, service areas and contact — built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

> **Demo content notice:** the company name, address, phone, reviews, projects and service areas are fictional/illustrative and labelled as such on the site. Replace them (see "Making it yours") before using this for a real business. No licensing or certification claims are made.

## Quick start (local)

Prerequisites: Node.js 20+, pnpm 10 (`packageManager` is pinned; Corepack works).

```bash
pnpm install
pnpm dev            # full-stack dev server (Vite + tRPC API) on http://localhost:3000
```

Static-only preview (no API/database needed — the estimate form falls back to a demo acknowledgement):

```bash
pnpm dev:static     # Vite only on http://localhost:3000
```

## Production builds

```bash
pnpm build          # Manus/full-stack build: Vite client + bundled Express server → dist/
pnpm build:static   # client only → dist/public (used by Vercel)
pnpm check          # TypeScript typecheck
```

## Deploying to Vercel

The repo is Vercel-ready out of the box (`vercel.json` + `api/index.ts`):

1. Push this folder to a Git repository and import it in Vercel (or run `npx vercel`).
2. Framework preset: **Other**. Build command and output directory are already set in `vercel.json` (`pnpm build:static` → `dist/public`); `/api/*` requests are rewritten to the serverless function in `api/index.ts`, and all other routes fall back to the SPA `index.html`.
3. **Database (optional but recommended):** estimate and newsletter submissions persist to MySQL via Drizzle. Set `DATABASE_URL` in Vercel → Settings → Environment Variables (any MySQL-compatible host works, e.g. PlanetScale, Neon, Railway, Supabase MySQL proxy). Then run migrations once:
   ```bash
   DATABASE_URL=<your-url> pnpm db:migrate
   ```
   Without `DATABASE_URL` the site still works — submissions return a demo acknowledgement instead of being stored.
4. Deploy. Custom domains, analytics and headers (long-lived caching for images/videos) are configured in `vercel.json`.

### How the Vercel routing works

- `api/index.ts` wraps the shared Express app (`server/_core/app.ts`) that also powers local development — same tRPC routers, same `/api/health` endpoint.
- Static assets in `client/public` (images, videos, favicon, logo) are copied to `dist/public` by Vite and served directly; the SPA fallback rewrite excludes those paths.

## Deploying on Manus

This project was built in Manus with the full-stack template: `pnpm dev` serves the API and client together, `pnpm build` produces the container build, and publishing uses hybrid routing (`/api/*` → server, `/*` → static). Estimate submissions are stored in the managed database (`estimate_requests`, `newsletter_subscribers`).

## Project structure

```
client/
  index.html                  SEO meta, Open Graph, JSON-LD structured data
  public/
    images/                   optimised construction photography (section-matched)
    videos/hero.mp4           licensed construction footage (Mixkit free licence), poster in images/
    videos/concrete.mp4       concrete-pour clip for the Florida expertise section
    logo.svg / favicon.svg    Apex-peak brand marks
  src/
    pages/Home.tsx            page assembly
    components/site/          Navbar, Hero, About, Services, WhyUs, Process,
                              Projects (+lightbox), FloridaExpertise, Testimonials,
                              EstimateForm, ServiceAreas, Contact, Footer, Logo, data.ts
server/
  routers.ts                  tRPC: estimates.create, newsletter.subscribe
  db.ts                       Drizzle helpers (graceful no-DB fallback)
  _core/app.ts                shared Express app (local dev + Vercel function)
drizzle/                      MySQL schema + migrations
api/index.ts                  Vercel serverless entry
vercel.json                   Vercel build/output/rewrites/headers
architecture.md               design system and technical decisions
requirements.md               product requirements from the brief
```

## Making it yours

Everything editable lives in `client/src/components/site/data.ts` (services, projects, reviews, process steps, service areas, contact details) plus `COMPANY` at the top of that file. Swap the phone/email/address there and in `client/index.html` (JSON-LD), replace photos in `client/public/images/`, and drop your own hero clip at `client/public/videos/hero.mp4` (keep a poster at `images/hero-poster.jpg`). Video footage ships under the Mixkit free licence — keep the attribution note in your own records if you reuse it commercially.

## Notes

- The estimate form's file attachment records the file name only in demo mode; connect secure upload (e.g. S3 presigned URLs) before collecting real project documents.
- Testimonial auto-scroll pauses on hover/focus/touch and honours `prefers-reduced-motion`.
- All images are lazy-loaded with descriptive alt text; the hero video has a poster fallback for mobile and slow connections.
