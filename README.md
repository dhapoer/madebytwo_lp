# Made by two (二人共同)

Landing page for **madebytwo**, a two-person studio in Bali: photo by Christo Christian, makeup and hair by Gabby Arenda, plus video. Prewedding, couple and wedding shoots, booked over WhatsApp.

The site is one page in two languages (English at `/`, Indonesian at `/id`). It's built with SvelteKit, fully prerendered to static HTML, and served from Cloudflare.

> **Before launch:** the WhatsApp number in `src/lib/content.ts` (`shared.whatsapp`) is still a placeholder, so every booking button points to a fake number.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Prerender the site into `.svelte-kit/cloudflare` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | Type check (svelte-check) |
| `npm test` | Unit tests (Vitest) |

## Editing content

Almost everything you'd want to change lives in **`src/lib/content.ts`**:

- `shared`: studio name, WhatsApp number, site URL, link-preview image, social profiles, and the team (names, roles, Instagram).
- `copy.en` / `copy.id`: every piece of page text in each language, including page titles, descriptions, packages with prices, and booking steps. Both languages must have the same keys.

Prices in the business details that search engines read are generated from the package list, so a price only has to be changed in one place.

## Photos

The "Recent shoots" grid comes from a **Pinterest board** at build time. Without Pinterest credentials it falls back to the six photos in `static/shoots/` (listed in `src/lib/server/sample-pins.json`).

To use your live board:

1. Create a Pinterest developer app at https://developers.pinterest.com and note the App ID and secret.
2. Generate an access token with the `boards:read` and `pins:read` scopes.
3. Copy `.env.example` to `.env` and fill in all four values.
4. Find your board ID:
   ```bash
   node --env-file=.env --experimental-strip-types scripts/list-boards.ts
   ```
   Put the printed ID into `PINTEREST_BOARD_ID`.
5. Run `npm run build`. The grid now uses the board.

If the Pinterest API fails during a build, the build stops with an error instead of shipping an empty grid.

The link-preview image for WhatsApp, Instagram and other link previews is `static/og.jpg` (1200×630).

## Project layout

```
src/
├── app.css                     colour/type variables and base styles (Hallmark stamp at the top)
├── app.html                    HTML shell; <html lang="%lang%"> is filled in per page
├── hooks.server.ts             writes en/id into <html lang> at build time
├── params/lang.ts              only "id" is a valid language prefix
├── lib/
│   ├── content.ts              all copy, prices, contact and team data
│   ├── lang.ts                 getLang() from the URL + the hreflang list
│   ├── components/             Hero (three.js rings), Portfolio, Pricing, Contact
│   └── server/                 Pinterest fetch + sample fallback (+ test)
└── routes/
    ├── +layout.svelte          fixed header + language link
    ├── [[lang=lang]]/          the page itself, at / and /id
    │   └── +page.svelte        head tags: canonical, hreflang, Open Graph, JSON-LD
    └── sitemap.xml/+server.ts  sitemap with language alternates
static/                         robots.txt, og.jpg, shoots/
docs/seo/                       SEO strategy, competitors, site structure, roadmap
```

## SEO

Each page ships with:
- a canonical URL;
- hreflang links between `/` and `/id`;
- Open Graph and Twitter tags;
- a `ProfessionalService` JSON-LD block listing the packages with prices and Christo and Gabby with their Instagram profiles.

`sitemap.xml` is generated at build time from the same language list as the hreflang links, so the two can't drift.

The full plan and roadmap are in [`docs/seo/`](docs/seo/SEO-STRATEGY.md).

## Deployment

Built with `@sveltejs/adapter-cloudflare` and configured in `wrangler.jsonc`. Deploys run through Cloudflare's Git integration. Set the four `PINTEREST_*` variables as build environment variables in Cloudflare if you want the live board in production.

## Design

The design is a port of `web_madebytwo.html`:
- white background, near-black text, one orange accent;
- Inter Tight;
- a headline-led hero with two interlocking wireframe rings (a nod to wedding rings).

Orange has two variables: `--o` (`#ff5a0a`) for fills, lines and the rings, and `--o-text` (`#cc4200`) for orange text, which keeps text above WCAG AA contrast. Motion respects `prefers-reduced-motion`.
