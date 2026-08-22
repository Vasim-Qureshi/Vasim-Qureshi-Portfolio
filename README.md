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

## Forms, email & admin panel

The Contact form (`/`, `#contact`) and the Hire Me form (`/hire`) both post to real API routes that save the submission to MongoDB and send two emails via Nodemailer — a notification to you and an auto-reply to the person who submitted the form. A password-protected admin panel at `/admin` lets you read and manage everything that comes in.

**1. Copy the env file and fill it in**

```bash
cp .env.example .env.local
```

| Variable | What it's for |
| --- | --- |
| `MONGODB_URI` | Connection string (local or MongoDB Atlas) — stores Contact and Hire submissions |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` / `SMTP_USER` / `SMTP_PASS` | SMTP credentials Nodemailer uses to send mail (Gmail App Password, Zoho, etc.) |
| `MAIL_FROM_NAME` / `MAIL_FROM_EMAIL` | The "From" identity on outgoing mail |
| `ADMIN_NOTIFY_EMAIL` | Where new submissions get emailed to |
| `ADMIN_EMAIL` | Login email for `/admin` |
| `ADMIN_PASSWORD_HASH` | A **bcrypt hash** of your admin password — generate with `node -e "console.log(require('bcryptjs').hashSync('yourPassword', 10))"` |
| `ADMIN_JWT_SECRET` | Long random string signing the admin session cookie — generate with `openssl rand -base64 48` |

**2. Run it**

```bash
npm install
npm run dev
```

**3. Log in**

Visit `/admin/login`, sign in with `ADMIN_EMAIL` + the plaintext password you hashed into `ADMIN_PASSWORD_HASH`. From there you can browse Contact messages and Hire requests, mark them read, move Hire requests through a status pipeline (unread → read → in-discussion → closed), and delete entries.

**How it's wired**

```
app/api/contact/route.ts     POST — validate, save Contact, email admin + auto-reply
app/api/hire/route.ts        POST — validate, save Hire, email admin + auto-reply
app/api/admin/login/route.ts POST — verify email+password, issue signed session cookie
app/api/admin/contacts/route.ts   GET/PATCH/DELETE — list/update/remove Contact docs
app/api/admin/hires/route.ts      GET/PATCH/DELETE — list/update/remove Hire docs
middleware.ts                 guards /admin/* pages and /api/admin/* routes
lib/db/                       mongoose connection + Contact/Hire models
lib/mail/                     nodemailer transporter + branded HTML email templates
lib/auth/session.ts           jose-based JWT sign/verify for the admin cookie
components/sections/Contact.tsx   the short contact form (home page)
components/sections/HireMe.tsx    the detailed hiring intake form (/hire)
app/admin/                    login page + dashboard UI
```

Both forms include a hidden honeypot field and a simple per-IP rate limit (`lib/rateLimit.ts`) to cut down on spam/bot submissions. The rate limiter is in-memory and per-server-instance — fine for a single Node server or Docker deploy; swap in Redis/Upstash if you deploy across multiple serverless instances.

## Folder structure

```
app/                  routes, layout, metadata, sitemap, robots
  api/contact/         Contact form submission endpoint
  api/hire/            Hire Me form submission endpoint
  api/admin/           admin auth + data endpoints (protected by middleware.ts)
  admin/               admin login page + dashboard
  hire/                Hire Me page
components/
  layout/             header, footer, theme provider, loading screen, cursor glow
  sections/           one file per page section (incl. Contact.tsx, HireMe.tsx)
  ui/                 reusable primitives (Button, Badge, GlassCard, SectionHeading, ThemeToggle)
lib/
  data/               all editable content (projects, skills, services, experience, testimonials)
  db/                 mongoose connection + Contact/Hire models
  mail/               nodemailer transporter + email templates
  auth/               admin session (JWT) helpers
  rateLimit.ts        basic per-IP rate limiting for public API routes
  utils.ts            className merge helper
constants/site.ts      site-wide config (name, links, SEO keywords)
types/index.ts          shared TypeScript types
middleware.ts           protects /admin and /api/admin routes
```
