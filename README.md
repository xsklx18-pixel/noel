# Noel — online language school

Production-ready marketing site for **Noel**, an online school teaching English, Japanese, Korean, and Chinese to adult beginners (18+) in small Zoom groups.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- next-intl (English / Russian)
- Supabase (`trial_bookings`)
- Resend (student confirmation + admin notification)
- Deploy target: Vercel

## Features

- Magical midnight / violet / gold / cream design theme
- Four language course cards with level tracks
- Multi-teacher section (editable content file)
- Schedule with Moscow / Seoul / UTC times
- Pricing from a single config (`$250` / 10 lessons)
- Stripe card CTA (Payment Link when configured) + Bybit USDT via Telegram
- Free trial form → Supabase + Resend
- Privacy & Terms pages
- SEO meta + Open Graph

## Local setup

### 1. Install

```bash
npm install
cp .env.example .env.local
```

### 2. Configure env

Fill `.env.local` (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute URLs for OG / SEO |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server insert into `trial_bookings` |
| `RESEND_API_KEY` | Send emails |
| `RESEND_FROM_EMAIL` | From address (verified domain in Resend) |
| `ADMIN_EMAIL` | Admin notification recipient |
| `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` | Optional Stripe Payment Link |

Without Supabase keys, the trial API returns **503** and the form shows a graceful fallback. Without Resend keys, bookings still save and emails are skipped.

### 3. Supabase schema

In the Supabase SQL editor, run:

[`supabase/migrations/001_trial_bookings.sql`](./supabase/migrations/001_trial_bookings.sql)

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/en`).

```bash
npm run build
npm start
npm run lint
```

## Content you can edit without redesign

| File | What it controls |
| --- | --- |
| `src/content/pricing.ts` | Price amount & lesson count |
| `src/content/schedule.ts` | Group time slots (Moscow source times) |
| `src/content/teachers.ts` | Teacher roster + photo paths |
| `src/content/courses.ts` | Languages, levels, contact links |
| `messages/en.json` / `messages/ru.json` | All UI copy |

Teacher photos: replace SVGs in `public/teachers/`. Logo placeholder: `public/logo.svg` (header currently uses the text wordmark).

## Deploy to Vercel

1. Push this repo and import it in [Vercel](https://vercel.com/new).
2. Framework preset: **Next.js**.
3. Add the same env vars from `.env.example` in Project → Settings → Environment Variables.
4. Deploy. Set `NEXT_PUBLIC_SITE_URL` to your production domain.
5. Apply the Supabase migration and verify Resend domain / from-address.

## Payments notes

- **Stripe:** set `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` to a Payment Link or Checkout URL. Until then the card button is disabled with an on-page TODO.
- **USDT (Bybit):** CTA opens Telegram (`src/content/courses.ts` → `telegramUrl`) for manual settlement aimed at students in Russia.

## Project structure (high level)

```
messages/                 # en + ru copy
public/teachers/          # placeholder portraits
src/app/[locale]/         # localized pages
src/app/api/trial/        # booking API
src/components/           # landing sections + shadcn ui
src/content/              # pricing, schedule, teachers, courses
src/i18n/                 # next-intl routing
supabase/migrations/      # trial_bookings SQL
```
