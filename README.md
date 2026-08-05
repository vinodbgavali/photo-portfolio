# Portfolio — Photographer & Videographer

A portfolio website for a photographer/videographer, built with **Next.js 16**,
**TypeScript** and **Tailwind CSS v4**. Deployed on **Vercel's free tier**, with a
contact form that emails the owner via **Resend**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

## Contact form — set up your email (one-time)

The contact form sends via **Resend** (free: 3,000 emails/month).

1. Create a free account at [resend.com](https://resend.com) → **API Keys** → copy a key.
2. Copy `.env.example` to `.env.local` and fill in the values (see the file comments).
3. Done for local dev. For production, add the **same variables** in
   Vercel → Project → **Settings → Environment Variables**.

Until you verify a sending domain on Resend, the `from` address must stay
`onboarding@resend.dev`. Everything else is automatic — the form sends the lead to
your inbox **and** an auto-reply to the sender.

## Customising the site

Everything content lives in `lib/` — no component edits needed:

- **`lib/site.ts`** — name, tagline, email/phone/socials, services, pricing, testimonials.
- **`lib/portfolio.ts`** — the gallery. Add photos (`type: "photo"`) or videos
  (`type: "video"` + an Instagram Reel/Post link). Images go in `public/images/`.

## Deploy (Vercel free)

Import this repo at [vercel.com/new](https://vercel.com/new) → framework is auto-detected
as **Next.js** → add the three `RESEND_*` env vars → **Deploy**. The Hobby plan is free.

Full docs live in [CLAUDE.md](./CLAUDE.md).
