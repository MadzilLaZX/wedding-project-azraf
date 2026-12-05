> **Historical:** this is the original planning document for the engagement ceremony (Sept 2026). The site has since been updated for the Wedding Reception on Dec 29, 2026; current event details live in `lib/constants.ts` and the README.

# M & R — Digital Engagement Invitation
### Pre-Implementation Package

Groom: Meraj Hassan Esham · Bride: Raisa Khan Mahin
Engagement Ceremony · Friday, September 4, 2026 · Le Méridien Dhaka
Hosted by the Groom's family

Status: all 11 pre-implementation deliverables are complete. Inspiration site
audited (§1), venue confirmed (§11), photography/monogram will ship as tasteful
placeholders in the first build and get swapped in before launch. Ready to start
implementation.

---

## 1. UX Analysis of Inspiration Site

**Audited:** `events.qutum.store/234107` — a live demo invitation ("Waliur & Payel")
on Qutum, a template-based digital-invitation SaaS. Tested with Playwright on
mobile (390×844, iOS UA) and desktop (1440×900): loading behavior, full scroll-through
with screenshot-per-section, the envelope-open interaction, the RSVP CTA, console/
network logs (100 requests total), and a desktop pass.

### What works — keep these
- **Progress-percentage loader, not a spinner.** An "8%…" style bar reads as
  intentional rather than "stuck," and it's honest about wait time. We'll keep a
  determinate loader, capped hard at ~1.5s.
- **Envelope + wax-seal "Click to Open" gate.** This is a genuinely good ritual
  moment — it reframes the page load as an invitation being opened, not a website
  loading. Worth keeping the *idea*, with our own monogram seal instead of a
  generic floral stamp.
- **Link-out to Google Maps instead of an embedded iframe.** Lighter, faster, and
  opens the guest's own maps app with turn-by-turn directions already available —
  better than a heavy embedded map for a one-time-use page.
- **Vertical timeline for schedule** (dot-and-line, time left / label right) is a
  clean, scannable pattern for multi-event days — reusable for our Event Details
  section even though we only have one ceremony.

### What's broken or actively hurts the experience — do not repeat
- **A decorative canvas layer sits on top of the primary RSVP button and blocks
  clicks.** In testing, `<div data-section-canvas>` intercepted pointer events over
  the "RSVP" CTA — an automated click had to be forced through it. On a real phone
  this reads as "the button doesn't work," on the single most important
  interaction on the page. **Rule for our build:** decorative motion layers get
  `pointer-events: none` unconditionally; enforce this in code review, not just by
  convention.
- **RSVP is gated behind an extra tap that leads nowhere obvious.** There's no
  inline form — just a pill button labeled "RSVP." Clicking it took 6+ seconds to
  settle and never surfaced any actual input fields in three attempts. Whether
  that's a broken demo or a lazy-loaded step, the lesson is the same: **the RSVP
  form must be inline, on-page, always in the DOM** (progressively revealed by
  scroll, not gated behind a click-through that can stall or fail silently).
- **A full viewport of near-empty maroon space** appears between the hero and the
  first content section (confirmed by screenshot — scroll cue arrow, nothing else,
  for a full screen height even after settling). Reads as a broken/slow section on
  mobile, not "breathing room." Generous spacing is good; a blank screen with no
  content anchor is not — we'll cap inter-section space well short of a full
  viewport unless something (countdown digits, a line of text) is visibly there.
- **Three type families fighting each other**: a cursive script ("Dress code",
  "Confirm Your Attendance"), a serif, and a sans, sometimes two of them in the
  same section. This is the generic-template tell the brief explicitly calls out.
  Confirms our two-family rule (serif + sans, no script) is the right call, not
  just a stylistic preference.
- **Heavy realistic floral renders** (large photo-real rose/peony clusters) bleed
  into the RSVP and closing sections — exactly the "heavy floral decoration"
  pattern the brief says to avoid. Confirms: gold linework accents only, no photo
  florals.
- **A floating circular audio-player button is pinned on top of content in every
  section** (it overlaps body copy in the dress-code section, sits right next to
  the couple's names in the closing section). Even though autoplay is correctly
  disabled, the persistent floating control competes with content it should stay
  clear of. If we offer a music toggle at all, it lives in a fixed corner with
  guaranteed clearance from text/CTAs, not floating mid-content.
- **Desktop is just the mobile card centered in a fixed-width column** with solid
  color bars filling the rest of the screen (confirmed via 1440×900 screenshot) —
  not a real desktop layout, and there's an unstyled black bar at the very bottom
  of the viewport (likely an unhandled overflow/footer bug). Since the brief
  already prioritizes mobile-first, we don't need Qutum's approach of *ignoring*
  desktop — a calm, slightly wider single-column layout with more generous margins
  at desktop widths is cheap to do properly and avoids this "obviously unfinished"
  tell.
- **Page weight:** ~100 network requests (24 scripts, 17 fonts, 18 images, 13
  stylesheets, GA4 analytics) to render what is fundamentally a static single-page
  story. One console error (`409`) was thrown during normal load. Our build should
  come in well under this — no analytics beyond what's necessary, fonts
  self-hosted and subset, images served as responsive AVIF/WebP.

### Net takeaway for creative direction
The envelope-open ritual and the determinate loader are worth keeping as *ideas*.
Everything else in this reference site is the generic-template pattern the brief
told us to avoid — florals, competing fonts, decorative-over-functional motion,
gated RSVP, mobile-only thinking. That validates the design system already drafted
below rather than changing it; the sections that follow proceed as originally
planned, now with a concrete "don't" list instead of a hypothetical one.

---

## 2. Creative Direction

**Concept: "A Quiet Vow."** The site behaves like a handwritten letter opened in low
evening light, not a product landing page. Every section is a single held breath —
one idea, generous space, then a deliberate transition to the next. Nothing competes
for attention at the same time.

**Tone words:** hushed, tailored, warm, unhurried, editorial.

**Motif:** the "M & R" monogram is the one recurring visual anchor — on the loading
screen, as a wax-seal-style mark on the envelope interaction, and as a section
divider glyph. It is drawn once as a clean line-mark (thin gold stroke), not
re-rendered as a decorative flourish everywhere.

**What to avoid (per brief, reinforced by category-wide failure patterns):**
- No autoplay background music (guests open this in offices, mosques, on transit —
  forced audio is a top complaint in this category and an accessibility problem).
- No mandatory multi-second unskippable intro animation — the "open invitation"
  interaction should be skippable/tappable-through for repeat visitors.
- No literal floral clipart, no gold gradient text, no sparkle/glitter particle
  effects — gold is a stroke and accent color, never a fill or a gradient.
- No modal-heavy RSVP (Typeform-style single-question-per-screen) — it's slower on
  mobile than one well-laid-out form and breaks the calm pacing of the story.

---

## 3. Design System

### Color

| Token | Hex | Use |
|---|---|---|
| `--color-ivory` | `#FAF7F1` | primary background |
| `--color-champagne` | `#F1E6D2` | secondary surface / section alternation |
| `--color-beige` | `#E4D6BE` | warm surface, cards, dividers |
| `--color-baby-blue` | `#B9D3E4` | primary accent (headers, active states, countdown) |
| `--color-baby-blue-deep` | `#7FA5C2` | text-on-blue, links, focus rings |
| `--color-gold` | `#B08D57` | hairline strokes, monogram, icon accents — capped at ~5% of any viewport |
| `--color-ink` | `#22282B` | primary text (near-black, warm undertone, not pure #000) |
| `--color-ink-soft` | `#5B6467` | secondary text / captions |

Rule: no two accent colors (blue + gold) touch directly without ivory/beige space
between them — prevents the "festive template" look the brief explicitly rejects.

### Typography

- **Serif (display):** Fraunces (variable, optical size + soft/wght axes) — names,
  section titles, the opening "Assalamu Alaikum." Set with generous letter-spacing
  at large sizes, tight leading.
- **Sans (body/UI):** Manrope — body copy, form labels, buttons, dates/times. Chosen
  over Inter for slightly warmer letterforms that read as premium rather than
  "default app font."
- Two families only, per brief. No script/calligraphy font — names are set large in
  Fraunces instead, which reads as more editorial and avoids the "wedding template
  cursive" cliché.
- Minimum body size 16px mobile; line-length capped ~60ch; WCAG AA contrast minimum
  everywhere (baby-blue-on-ivory text is checked against AA, not just accent use).

### Spacing / Grid
8pt base scale (8/16/24/32/48/64/96/128). Mobile section padding starts at 24px
horizontal, 96–128px vertical between story beats — space itself is the luxury cue.

### Motion Tokens
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (soft-out) for reveals; `cubic-bezier(0.65,0,0.35,1)` for section transitions.
- Durations: micro 150–200ms, reveal 500–700ms, section transition 800–1000ms.
- Everything wrapped so `prefers-reduced-motion: reduce` collapses to opacity-only, ≤150ms.

### Surfaces
No drop shadows for "elevation." Depth comes from hairline 1px gold/beige borders,
subtle background-color shifts between sections, and occasional soft blur (backdrop
blur on sticky nav/RSVP summary only). Corners: 2–4px radius — sharp enough to feel
tailored, not soft/app-like.

---

## 4. Component Tree

```
app/
  layout.tsx                 — fonts, metadata, viewport, prefers-reduced-motion hook wiring
  page.tsx                   — composes sections in story order
  api/rsvp/route.ts          — server-only Sheets write
components/
  sections/
    LoadingScreen.tsx
    Envelope.tsx              — "open invitation" interaction
    Hero.tsx
    Intro.tsx                 — romantic intro copy
    Couple.tsx                — names, monogram reveal
    Family.tsx                — hosted-by + parents
    Countdown.tsx
    EventDetails.tsx          — date/day/ceremony
    Venue.tsx                 — Le Méridien + map
    DressCode.tsx
    RSVP.tsx
    Confirmation.tsx
    Closing.tsx
  rsvp/
    RSVPForm.tsx
    GuestCounter.tsx          — adults/children stepper, large touch targets
    AdditionalGuestFields.tsx — dynamic name inputs, count-driven
    AttendingToggle.tsx
  ui/
    Button.tsx  Input.tsx  Select.tsx  Divider.tsx  Monogram.tsx  FieldLabel.tsx
  motion/
    RevealOnScroll.tsx  MaskReveal.tsx  StaggerText.tsx  ParallaxImage.tsx  SectionTransition.tsx
hooks/
  useReducedMotion.ts  useScrollProgress.ts  useInView.ts  useCountdown.ts
lib/
  validators.ts (zod schemas, shared client+server)
  googleSheets.ts (server-only)
  rateLimit.ts
  sanitize.ts (formula-injection guard)
  constants.ts (event data, colors as JS tokens if needed)
types/
  rsvp.ts
public/
  fonts/ images/ og-image.png favicon
```

---

## 5. Folder Structure (Next.js App Router)

```
meraj-raisa-invitation/
├─ app/
│  ├─ api/rsvp/route.ts
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/            (see tree above)
├─ hooks/
├─ lib/
├─ types/
├─ public/
├─ .env.local              (gitignored — service account creds)
├─ .env.example
├─ next.config.ts
├─ tailwind.config.ts
├─ tsconfig.json
└─ package.json
```

---

## 6. Animation Plan (mapped to the 13-step story)

| # | Beat | Technique | Trigger | Notes |
|---|---|---|---|---|
| 1 | Loading | Monogram line-draw + fade, 1–1.5s max | on-load | Skippable after 600ms tap; never blocks >2s |
| 2 | Open invitation | Envelope/seal tap → mask-reveal wipe | on-interaction | The one "wow" moment — spend the animation budget here, not elsewhere |
| 3 | Hero reveal | Staggered text reveal + slow image parallax | on-load after open | Names + date, 700ms |
| 4 | Romantic intro | Line-by-line text reveal on scroll | on-scroll (IntersectionObserver) | Short copy, no image movement competing with text |
| 5 | Couple reveal | Cross-fade portrait swap + monogram | on-scroll | Parallax ≤10% travel, never more |
| 6 | Family | Simple fade/slide-up, staggered by 80ms per name | on-scroll | Restrained — this section is informational, not spectacle |
| 7 | Countdown | Digit roll/flip on interval tick | continuous, low-frequency repaint | Pause when tab hidden; respects reduced-motion by showing static text |
| 8 | Event details | Mask reveal on card | on-scroll | |
| 9 | Venue | Static image parallax + map embed lazy-loaded | on-scroll, map on-visible only | Map iframe deferred to avoid perf hit |
| 10 | Dress code | Icon-led fade-in, swatch chips for theme colors | on-scroll | |
| 11 | RSVP | Form fields fade in as a group, no per-field animation (motion shouldn't slow data entry) | on-scroll | |
| 12 | Confirmation | Gentle success mask reveal + monogram | on-submit | No confetti/sparkle — stays in the premium register |
| 13 | Closing | Slow fade to closing line + monogram | on-scroll (end) | |

Global rules: only one large motion event per section; parallax max 10–15% of
element height; all scroll-triggered reveals fire once (no re-trigger thrash on
scroll-up/down); 60fps target via transform/opacity-only animation (no
layout-triggering properties); every purely decorative motion layer gets
`pointer-events: none` by default — the inspiration-site audit (§1) found a
decorative canvas blocking clicks on its RSVP button, and that class of bug is
cheap to prevent by convention from day one.

---

## 7. RSVP Architecture

```
RSVPForm (client)
  → zod-validate client-side (instant feedback)
  → POST /api/rsvp
       → re-validate with the SAME zod schema server-side (never trust client)
       → honeypot field check (silently 200 + drop if filled)
       → rate-limit by IP (see security section)
       → sanitize all string fields (formula-injection guard for Sheets)
       → append row to Google Sheet via service account
       → return { ok: true, referenceId }
  ← Confirmation state renders using referenceId, no page navigation
```

**Fields → Sheet columns:** Timestamp · Reference ID · Name · Phone · Attending
(Yes/No) · Adults · Children · Total Guests (server-computed = adults+children,
never trust a client-sent total) · Additional Guest Names (joined) · Message ·
User-Agent (spam triage only, not shown in UI).

Total Guests is always recalculated server-side from Adults + Children — the client
value is display-only.

---

## 8. Google Sheets Architecture

- Google Cloud service account, scoped to **one sheet only** (share the target
  Sheet with the service account email as Editor — do not grant domain-wide or
  Drive-wide access).
- Credentials (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`)
  live in Vercel Environment Variables, referenced only inside
  `app/api/rsvp/route.ts` (a server-only Route Handler) via the `googleapis`
  package's `sheets.spreadsheets.values.append`.
- Nothing Sheets-related ships to the client bundle — the client only ever calls
  `/api/rsvp`, never touches Google APIs directly.
- Sheet has one tab (`RSVPs`) with a locked header row; a second tab can hold a
  simple running count/summary via `=COUNTIF` for the family to check headcount at
  a glance.

---

## 9. Security Considerations

- **No secrets client-side.** Only the Route Handler touches Google credentials;
  confirmed via `NEXT_PUBLIC_*` audit — nothing Sheets-related gets that prefix.
- **Input validation:** shared zod schema, enforced server-side regardless of
  client state (client validation is UX only, never trusted).
- **Formula-injection guard:** any field written to Sheets that starts with
  `= + - @` gets a leading `'` prepended before append, per OWASP CSV/spreadsheet
  injection guidance.
- **Rate limiting:** simple IP+time-window limit on `/api/rsvp` (guest list is
  small/known, so a lightweight in-memory or Vercel KV limiter is sufficient — no
  need for a heavyweight WAF).
- **Honeypot field:** hidden field real guests never fill; bots that do get a fake
  success response so they don't retry.
- **Transport/headers:** HTTPS-only via Vercel, CSP disallowing inline scripts and
  unapproved origins, `X-Frame-Options`/`frame-ancestors` locked down (the map
  embed is the only intentional iframe).
- **Dependency hygiene:** `googleapis` and any form libs pinned, no wildcard
  dependency ranges in package.json.
- **PII handling:** RSVP data (names, phone numbers) only ever lands in the private
  Google Sheet — no analytics tool receives form field contents, only anonymous
  page/section-view events if analytics is added later.

---

## 10. Wireframes (mobile-first, text form — pending real photography for final layout)

```
[LOADING]            centered monogram, ivory bg, single fade

[ENVELOPE]            "Assalamu Alaikum" + tap-to-open affordance,
                       full-bleed champagne bg, monogram seal center

[HERO]                 full-height, portrait/venue image (parallax bg)
                       M & R names (serif, large) + date, overlaid bottom-third
                       scroll-cue chevron

[INTRO]                 centered short copy block, generous margins, ivory bg

[COUPLE]                 stacked portrait(s) → monogram → short line about the couple

[FAMILY]                "Hosted by the Groom's Family" heading
                       two columns collapse to stacked on mobile:
                       Groom's parents / Bride's parents

[COUNTDOWN]              4 stat blocks (days/hrs/min/sec), baby-blue accent digits

[EVENT DETAILS]          Ceremony name, Friday · Sept 4 2026, time (TBC), card w/ gold hairline border

[VENUE]                  Le Méridien Dhaka, address, lazy-loaded map embed,
                       "Get Directions" button (large touch target)

[DRESS CODE]              Gentlemen: Sherwani / Ladies: Saree
                       theme swatches: Baby Blue + Beige chips

[RSVP]                   Name, Phone, Attending (segmented control),
                       Adults (stepper), Children (stepper), Total (auto, read-only),
                       Additional Guest Names (appears if total > 1),
                       Message (optional textarea), large submit button

[CONFIRMATION]            monogram + thank-you line + reference id

[CLOSING]                monogram + closing line, ends on the same calm note it opened on
```

Once real photography and the inspiration audit are in, this gets refined into
actual annotated wireframes (Figma or a Framer Motion prototype) rather than text.

---

## 11. Asset Checklist — needed from the client before/while building

- [x] Inspiration website URL — audited, see §1
- [x] Google Maps link for Le Méridien Dhaka — resolved: **Le Méridien Dhaka, 79/A
      Commercial Area Road, Dhaka 1229** (`ftid=0x3755c700023fd427:0x641522159780e7e2`).
      Directions button will deep-link to `https://www.google.com/maps/dir/?api=1&destination=Le+M%C3%A9ridien+Dhaka,+79%2FA+Commercial+Area+Road,+Dhaka+1229&destination_place_id=...` (place ID to confirm from Places API, or the plain query link above works as-is).
- [ ] Couple photography — placeholder imagery for first build (client confirmed);
      swap in real portraits before launch. At least one portrait-orientation hero
      image, ideally 2–3 more for the Couple section (high-res, min. 2000px on the
      long edge) when available.
- [ ] Existing monogram/logo, if one already exists — otherwise I design the M & R mark
- [ ] Ceremony start time (brief has date/day/venue but no time yet)
- [ ] RSVP deadline date, and a contact phone/WhatsApp number for guest queries
- [ ] Confirmed spelling of all names (couple + both sets of parents) against ID/invitation card
- [ ] Google account email to create/share the destination Google Sheet with (or an existing Sheet to write into)
- [ ] Preferred domain / whether this deploys under an existing Vercel team

---

## Open Questions — resolved
1. ~~Inspiration site URL~~ — audited, see §1
2. ~~Google Maps link~~ — resolved, see §11
3. Existing brand assets — none; placeholders for photography, I design the monogram

## Remaining before/during build
- Ceremony start time (date/day/venue confirmed, time still TBC)
- RSVP deadline date + a contact phone/WhatsApp number for guest queries
- Confirmed spelling of all names against ID/invitation card
- Google account email to share the destination Sheet with (or an existing Sheet)
- Preferred domain / Vercel team for deployment
