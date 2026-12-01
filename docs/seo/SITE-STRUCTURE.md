# Site structure

> **Decision 2026-12-01: English first.** The site targets foreign couples for now. Indonesian pages (`/id`, rupiah pricing, ID location guides) are deferred; treat every ID item below as a later phase. The Indonesian copy draft is in git history (`70f2d6f`).

Small on purpose: about 14 URLs in year one, every page backed by real shoots. Local-service quality gates apply: service pages 800+ unique words, location pages 500+ words with original photos only, and well under the 30-page location warning.

## URL hierarchy

```
/                                   EN home (today's page, keyword-aligned)
├── /prewedding-bali                EN service: prewedding package (makeup included)
├── /wedding-bali                   EN service: wedding photo + video + makeup
├── /couple-photoshoot-bali         EN service: couple / honeymoon / maternity / family
├── /bali-prewedding-locations      EN guide: locations madebytwo has actually shot
├── /stories                        EN index of shoot stories
│   └── /stories/<couple-slug>      one per published shoot (with permission)
├── /about                          Christo + Gabby (could stay a home section until there's more to say)
│
/id                                 ID home
├── /id/prewedding-bali             ID service
├── /id/harga-prewedding-bali       ID pricing in rupiah (paket, termasuk makeup)
├── /id/spot-foto-prewedding-bali   ID location guide
└── /id/cerita/<couple-slug>        ID shoot stories (translate the best ones, not all)

/sitemap.xml                        generated, with hreflang alternates
/robots.txt                         + Sitemap: line
/llms.txt                           optional; packages, area served, contact
```

Not planned: `/blog` with generic posts, `/locations/<city>` doorway pages, `/reviews` (reviews go on Google and are quoted on service pages).

## hreflang pairs

| EN | ID |
|---|---|
| `/` | `/id` |
| `/prewedding-bali` | `/id/prewedding-bali` |
| `/bali-prewedding-locations` | `/id/spot-foto-prewedding-bali` |
| `/stories/<slug>` | `/id/cerita/<slug>` (only where translated) |

`/id/harga-prewedding-bali` has no EN twin. English pricing lives on `/prewedding-bali`, so give it `hreflang="id"` + `x-default` → `/` only.

## Internal linking

- Header: Work · Packages · How, plus the language link to the same page in the other language (not `/`).
- Home → each service page via the package rows ("Couple Session → /couple-photoshoot-bali").
- Service pages → 2–3 relevant stories → back to the service page plus the WhatsApp CTA.
- Location guide → the story shot at each location.
- Every page ends in the WhatsApp CTA. Tag the link (`?text=` includes the page, e.g. "…from /prewedding-bali") so enquiries can be attributed.

## SvelteKit implementation notes

- Shared copy stays in `src/lib/content.ts`, keyed by language. Routes: `src/routes/[[lang=lang]]/…`, with a param matcher for `id`, so EN has no prefix. Every route keeps `export const prerender = true`.
- `<html lang>`: set from the route in `hooks.server.ts` with `transformPageChunk`, replacing `%lang%` in `app.html`.
- The language toggle becomes an `<a href>` to the hreflang twin. Delete the client-side `langState` once both languages are routes.
- `sitemap.xml/+server.ts`: prerendered, built from one route list that also feeds the hreflang tags, so the two can't drift.
