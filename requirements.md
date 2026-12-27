# Requirements — Premium Florida Construction Company Website

Source: client brief (pasted_content.txt). All business identity, reviews, projects and service areas are **fictional demo content** and labelled as such on the site; no licensing/certification claims.

## Brand
- Company: **Apex Construction Group**, tagline "Building Better. Building Stronger."
- Custom SVG logo (apex-peak mark + wordmark), horizontal navbar version + standalone icon favicon; works on light/dark.
- Palette: deep navy, charcoal, concrete grey, white, construction amber/orange accent. Bold sans headings (Archivo), clean body (Inter), uppercase section labels.

## Sections (single page, smooth scroll)
1. Hero: full-screen **real construction video** (aerial steel-frame site with cranes, Mixkit free licence, locally hosted 720p, autoplay/muted/loop, poster fallback, dark overlay), label "FLORIDA'S TRUSTED CONSTRUCTION PARTNER", heading "Building Your Vision. Creating Your Future.", CTAs Explore Our Services / Request a Free Estimate, animated stats, scroll indicator.
2. Navbar: transparent → solid on scroll, animated underlines, mobile hamburger, "Get a Free Quote" button. Links: Home, About, Services, Projects, Our Process, Reviews, Contact.
3. About: "Built on Trust. Driven by Quality." overlapping images, badge "Committed to Building Excellence."
4. Services: 8 categories (Residential, Commercial, Remodeling, Roofing & Exterior, Concrete & Foundation, Flooring & Interiors, Outdoor, Storm & Hurricane) with filter tabs, photo cards, hover zoom/elevation, item chips, "Explore Service" → estimate form prefill.
5. Why Choose Us: "Quality Construction. Confidence That Lasts." numbered features.
6. Process: "From First Idea to Final Build." 6 steps, desktop horizontal timeline / mobile vertical, animated progress line.
7. Projects: "Built With Precision. Designed to Last." filterable gallery (All/Residential/Commercial/Renovations/Roofing/Concrete), masonry-ish grid, lightbox with prev/next + keyboard.
8. Florida Expertise: "Built for Florida. Built to Last." hurricane/moisture/code-aware content, no unsupported compliance guarantees.
9. Testimonials: "What Our Clients Say." — **continuous infinite right-to-left marquee**, pause on hover, prev/next controls, swipe, reduced-motion respected; realistic fictional names, labelled "Client Review" demo content.
10. Estimate form: all specified fields + project-type dropdown, validation, success/error states, file-upload affordance (demo), disclaimer that submission is an inquiry only. Persisted server-side (tRPC + DB) with graceful demo fallback.
11. Service Areas: Miami, Fort Lauderdale, Orlando, Tampa, Jacksonville, West Palm Beach, Naples, Sarasota, Fort Myers + stylised Florida map; labelled demo content.
12. Contact: fictional address/phone/email/hours, map embed (OpenStreetMap), socials, CTA.
13. Footer: logo, description, quick links, services, areas, contact, newsletter signup (persisted), copyright, back-to-top.

## Media rules
Every image/video must match its section (roofing→roofers, concrete→pouring, etc.). No unrelated stock. Optimised sizes, lazy loading, descriptive alt text.

## Tech & QA
React + TS + Vite + Tailwind + Framer Motion + Lucide; reusable components; responsive (dedicated mobile layouts); SEO meta + structured data; production build passes; Vercel-ready (`vercel.json`, `api/index.ts`, README).
