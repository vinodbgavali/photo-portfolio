@AGENTS.md

# Saurav — Photographer / Videographer Portfolio

A portfolio website for a photographer & videographer, built with **Next.js 16 (App
Router)**, **TypeScript**, **Tailwind CSS v4**, and deployed on **Vercel's free tier**.
The contact form emails the owner via **Resend** (free: 3,000 emails/month).

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-checks + lint + production build
npm run lint
```

## Project layout

```
app/            # App Router pages + the contact API route
  page.tsx          # Home
  gallery/          # /gallery
  services/         # /services  (services + pricing cards)
  pricing/          # /pricing   (pricing calculator)
  about/            # /about     (bio + testimonials)
  contact/          # /contact   (ContactForm)
  api/contact/      # route.ts   — serverless email handler (Resend)
  globals.css       # Tailwind v4 theme (dark, cinematic)
components/     # Navbar, Footer, ContactForm, GalleryGrid, PricingCalculator
lib/            # data + logic (see below)
public/images/  # your real photos / video thumbnails go here
```

## The two files the owner edits

Everything customisable lives in `lib/` so branding/content changes never touch
components:

- **`lib/site.ts`** — name, role, tagline, email/phone/socials, services,
  pricing packages, add-ons, testimonials. Single source of truth.
- **`lib/portfolio.ts`** — the gallery. Add a row per photo (`type: "photo"` +
  `image`) or video (`type: "video"` + optional `instagramUrl` + thumbnail `image`).
  Drop files into `public/images/`. Instagram Reel/Post links are embedded via
  `instagram.com/{reel|p}/{shortcode}/embed`, with a "Open in Instagram" fallback.

## Contact form → email flow

1. `components/ContactForm.tsx` (client) POSTs JSON to `/api/contact`.
   Fields: name, email, message, project type, location, preferred date, budget.
   Includes a hidden **honeypot** field to trap bots.
2. `app/api/contact/route.ts` (serverless, server-only) validates with **zod**
   (`lib/validation.ts`), then sends **two** emails via Resend:
   - the **lead** → `RESEND_TO_EMAIL` (owner inbox) with all fields;
   - an **auto-reply** → the sender's address.
3. If `RESEND_API_KEY` is missing, the route returns 500 rather than crashing the build
   (Resend client is lazy-initialised in `lib/resend.ts`).

### Required environment variables (`RESEND_API_KEY` is the only secret)

```
RESEND_API_KEY=re_...      # from resend.com — NEVER commit; set in Vercel too
RESEND_TO_EMAIL=you@...    # where leads are delivered (falls back to lib/site.ts email)
RESEND_FROM_EMAIL=         # sender. Use "<name> onboarding@resend.dev" until your domain is verified
```

Put these in `.env.local` (git-ignored) and in **Vercel → Project → Settings →
Environment Variables** before/after first deploy. Until a sending domain is
verified on resend.com, the `from` address must be `onboarding@resend.dev`.

## Deploy (Vercel free)

- Import this repo in Vercel → framework auto-detected as **Next.js** → add the
  env vars → **Deploy** (Hobby plan is free).
- Secrets live in Vercel env vars only — they never reach the browser bundle.

## Notes / gotchas

- **Next.js 16** has a few breaking changes vs older Next. Follow
  `node_modules/next/dist/docs/` (imported via AGENTS.md) before writing code —
  e.g. typed `LayoutProps`/`PageProps`, standard Web `Request`/`Response` in
  route handlers, App Router only.
- Tailwind **v4** is CSS-first — config lives in `app/globals.css` via `@theme`,
  no `tailwind.config.js`.
- The `from` for Resend must be a verified/sending address; use
  `onboarding@resend.dev` until then.