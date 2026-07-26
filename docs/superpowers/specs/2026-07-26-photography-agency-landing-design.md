# Photography Agency Landing Page — Design

**Date:** 2026-07-26
**Status:** Approved (design), pending spec review

## Goal

A single-page SvelteKit landing site for a photography agency ("madebytwo") that
presents its portfolio from a Pinterest board, plus the usual agency sections
(hero, about, services, pricing, contact). Fast, static, no runtime backend.

## Decisions (from brainstorming)

| Question | Decision |
|---|---|
| Pinterest source | Official Pinterest API (v5) |
| Fetch timing | Build-time (prerender) — pins baked into static pages |
| Sections | Hero, About, Services, Portfolio, Pricing, Contact |
| Contact | WhatsApp `wa.me` link with prefilled message — no form, no backend |
| Content | Hardcoded in one config file (`content.ts`), seeded with placeholders |
| Credentials | None yet → build real API code but fall back to bundled sample pins when creds absent |

## Architecture

Single prerendered page. Pinterest pins fetched during the build; nothing hits
Pinterest at runtime. Deploy = fresh portfolio.

```
Build time:  Pinterest API ──> lib/server/pinterest ──> pins baked into page
             (no creds)     ──> sample-pins.json ──────> pins baked into page
Runtime:     visitor ──> static HTML + images   (no API, no server)
Contact:     "Chat on WhatsApp" ──> wa.me link (prefilled message)
```

SvelteKit app scaffolded with Tailwind. `export const prerender = true`.

## Existing code to build on

The repo already has (plain Node, not yet SvelteKit):

- `src/pinterest.ts` — v5 API client: `pinterest` config from `process.env`,
  `getBoard()` sanity fetch. **Note:** it throws on *import* if env vars are
  missing, so it must NOT be imported eagerly on the SvelteKit side.
- `src/list-boards.ts` — dev helper: prints board IDs. Keep as-is (dev-only tool,
  run manually to find `PINTEREST_BOARD_ID`).
- `.env.example` — `PINTEREST_APP_ID / APP_SECRET / ACCESS_TOKEN / BOARD_ID`.

These move into the SvelteKit structure. The v5 endpoints and Bearer-auth
pattern are reused; env access switches to SvelteKit's `$env/static/private`.

## File layout (target)

```
src/
  lib/
    content.ts               # ALL copy + pricing tiers + agency info (edit this)
    server/
      pinterest.ts           # v5 client: getBoard(), NEW getPins() → normalized pins
      pinterest.test.ts      # unit test for the pin normalizer
      sample-pins.json       # bundled fallback portfolio (works with no creds)
    components/
      Hero.svelte
      About.svelte
      Services.svelte
      Portfolio.svelte       # masonry grid of pins
      Pricing.svelte
      Contact.svelte
  routes/
    +page.server.ts          # prerender=true; loads pins (API or sample), passes down
    +page.svelte             # composes the sections in order
scripts/
  list-boards.ts             # moved from src/ — dev helper, unchanged behavior
.env.example                 # unchanged
```

## Pinterest data flow

1. `+page.server.ts` runs at build (`prerender = true`).
2. It calls `loadPins()`. "Credentials present" = all four env vars
   (`PINTEREST_APP_ID`, `PINTEREST_APP_SECRET`, `PINTEREST_ACCESS_TOKEN`,
   `PINTEREST_BOARD_ID`) non-empty.
   - If present → call the v5 API, fetch the board's pins, normalize.
   - If any absent → read `sample-pins.json`.
3. Pins normalized to: `{ id, imageUrl, link, alt }`.
4. Passed to `Portfolio.svelte` for the masonry grid; each pin links to its
   Pinterest URL (`link`), opens in a new tab.

### Normalizer (the one non-trivial unit)

`getPins()` maps a raw v5 pin to `{ id, imageUrl, link, alt }`:
- `imageUrl` from the pin's largest available `media.images` size.
- `link` = the pin's Pinterest URL.
- `alt` = pin title/description, falling back to the agency name.
- Pins with no usable image are skipped (not rendered as broken tiles).

## Content config (`content.ts`)

One typed object, seeded with realistic placeholder copy:
- `agency`: name, tagline, WhatsApp number (E.164), social links.
- `about`: heading + paragraph(s).
- `services`: array of `{ title, description }`.
- `pricing`: array of tiers `{ name, price, features[] }`.
- Hero cover image: a placeholder asset (or the first portfolio pin).

You edit this file to make the site real; components read from it.

## Contact (WhatsApp)

A "Chat on WhatsApp" button builds a `https://wa.me/<number>?text=<prefilled>`
link from `content.agency.whatsapp` plus a prefilled inquiry message. Plus
social links. No form, no third-party service, no backend.

## Error handling

- **Credentials present but API fails at build** → build fails loudly (throw).
  Never ship a silently empty portfolio.
- **No credentials** → intentional, silent fallback to `sample-pins.json`
  (this is the expected dev/first-deploy state).
- **Individual pin missing an image** → skipped, logged, not a broken tile.
- `src/pinterest.ts`'s import-time `required()` throw is avoided on the
  SvelteKit path by gating the API call behind a credentials check in
  `loadPins()` before touching the client.

## Testing

One unit test: `pinterest.test.ts` feeds a sample raw v5 API response to the
normalizer and asserts it yields correct `{ id, imageUrl, link, alt }` objects,
including that an image-less pin is dropped. Everything else is static markup —
no tests (YAGNI).

## Out of scope (YAGNI)

- No CMS, no markdown content, no admin UI.
- No runtime/serverless Pinterest fetching, no caching layer, no revalidation.
- No contact form, no email service, no booking calendar.
- No multi-page routing, no blog.
- No auth.

## What the user provides later

- Pinterest developer app + access token + board ID → drop into env, portfolio
  goes live (use `scripts/list-boards.ts` to find the board ID).
- Real content → edit `content.ts`.
- Real WhatsApp number + socials → edit `content.ts`.
