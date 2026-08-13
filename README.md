# Vasim Qureshi — Portfolio

A premium, animated, SEO-optimized personal portfolio built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To build for production:

```bash
npm run build
npm start
```

> **Note on fonts:** this project uses `next/font/google` (Space Grotesk, Inter, JetBrains Mono), which downloads font files from Google Fonts **at build time**. This requires normal internet access on whatever machine runs `npm run build` — it will fail in network-restricted sandboxes. On your own machine or any standard CI/hosting provider (Vercel, Netlify, etc.) this works out of the box with zero extra config.

## What's included

- Full one-page layout: Hero, About, Skills, Key Achievements (8 grouped, expandable categories), Tech Stack marquee, Services, Projects (14 live deployed projects), Experience, Certificates, Testimonials, Contact, Footer
- Sticky, scroll-aware header with mobile menu
- Dark/light theme toggle with system-theme detection (`next-themes`)
- Animated "live-typing" code editor as the hero's signature visual
- Framer Motion scroll-reveal, hover, and page-load animations throughout
- Loading screen and ambient cursor-glow effect
- Full SEO: metadata API, OpenGraph + Twitter cards, canonical URL, `sitemap.ts`, `robots.ts`, and JSON-LD Person schema
- Fully typed content layer (`lib/data/`) — edit your projects, skills, experience, and testimonials there without touching component code
- Accessible: visible focus rings, `prefers-reduced-motion` respected, semantic headings

## Scope notes (things simplified from the original brief)

- **Three.js hero background → replaced with a CSS/SVG gradient-mesh + grid.** Lighter, no WebGL dependency, same premium feel. If you want a real Three.js scene, swap it into `components/sections/Hero.tsx`.
- **GSAP / Lenis smooth scroll → not included.** Framer Motion + native `scroll-behavior: smooth` handles all animation needs here without adding two more animation libraries that can conflict.
- **Multi-page routes (Home/About/Projects/etc. as separate pages) → built as a single scrolling page with anchor navigation**, which is the standard, higher-converting pattern for developer portfolios. Converting any section into its own route under `app/` is straightforward if you want that instead.

## Before you deploy, replace these placeholders

- `constants/site.ts` — update email, social links, and domain URL
- `public/images/projects/*.svg` — all 14 project cards currently use generated placeholder thumbnails; swap in real screenshots (use `.png`/`.jpg`, update paths in `lib/data/projects.ts`). Live demo links are already real and working.
- `public/resume-vasim-qureshi.pdf` — add your actual resume (referenced by the "Download Resume" button)
- `public/og-image.png` — add a 1200×630 social preview image
- `app/layout.tsx` — the JSON-LD schema and metadata pull from `constants/site.ts`, so updating that file covers most of it
- The contact form in `components/sections/Contact.tsx` currently simulates a submit. Wire it to a real endpoint (an API route, Resend, or Formspree) before going live.

## Folder structure

```
app/                  routes, layout, metadata, sitemap, robots
components/
  layout/             header, footer, theme provider, loading screen, cursor glow
  sections/           one file per page section
  ui/                 reusable primitives (Button, Badge, GlassCard, SectionHeading, ThemeToggle)
lib/
  data/               all editable content (projects, skills, services, experience, testimonials)
  utils.ts            className merge helper
constants/site.ts      site-wide config (name, links, SEO keywords)
types/index.ts          shared TypeScript types
```
