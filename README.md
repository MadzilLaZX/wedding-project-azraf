# Meraj & Raisa — Engagement Ceremony

A premium, editorial digital invitation for the engagement ceremony of
**Meraj Hassan Esham** & **Raisa Khan Mahin** — Friday, September 4, 2026,
Le Méridien Dhaka.

Full creative direction, design system, architecture, and the inspiration-site
UX audit live in [`PLANNING.md`](./PLANNING.md).

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion
- Zod (shared client/server validation)
- Google Sheets API (`googleapis`), server-only, for RSVP storage

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## RSVP → Google Sheets

The RSVP form posts to `app/api/rsvp/route.ts`, which validates and rate-limits
the submission server-side, then appends a row to a private Google Sheet via a
service account. See [`.env.example`](./.env.example) for the three variables
required (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`,
`GOOGLE_SHEET_ID`) — **share the target Sheet with the service account email as
Editor**, scoped to that sheet only.

Without those variables set, the endpoint still returns success end-to-end and
logs the submission to the server console instead — useful for local dev and
preview deployments before the Sheet is wired up.

## Placeholder assets

Photography and the monogram mark are currently tasteful abstract placeholders
(see `components/ui/PlaceholderPanel.tsx` and `components/ui/Monogram.tsx`) —
swap in real photography via the `src` prop once available, and replace the
inline SVG monogram if the client provides an existing mark.

## Project structure

```
app/            routes, layout, globals.css, api/rsvp
components/
  sections/     the 13 story beats (Loading → Closing)
  rsvp/         the RSVP form
  motion/       shared motion primitives (reveal, mask, parallax, stagger)
  ui/           buttons, inputs, monogram, placeholder panel
hooks/          useCountdown
lib/            constants, zod schemas, sanitize, rate limit, Sheets writer
```
