# Implementation roadmap

> **Decision 2026-12-01: English first.** The site targets foreign couples for now. Indonesian pages (`/id`, rupiah pricing, ID location guides) are deferred; treat every ID item below as a later phase. The Indonesian copy draft is in git history (`70f2d6f`).

Owner key: **Dev** = code in this repo · **Studio** = Christo/Gabby · **Both**.

## Phase 0: launch blockers (before going live)

| Task | Owner | Done when |
|---|---|---|
| Real WhatsApp number in `shared.whatsapp` | Studio → Dev | Every wa.me link opens the real chat |
| Clean photo exports without the Instagram "1/5" badge, with descriptive filenames | Studio | Six replacements in `static/shoots/` |
| Decide service area (list of Bali cities) and whether there's a public address | Studio | List written into the content file |
| Production domain connected on Cloudflare (`madebytwo.id`), HTTPS, `www` → apex redirect | Dev | `curl -I` shows one canonical host |

## Phase 1: foundation (weeks 1–4)

| Task | Owner |
|---|---|
| Route-based i18n: `/` (EN) and `/id` (ID) prerendered; `<html lang>` per route; language toggle becomes a link | Dev |
| Per-page head: title, description, canonical, hreflang, Open Graph (1200×630 image), Twitter card | Dev |
| JSON-LD: `ProfessionalService` + `Offer` per package + `Person` (Christo, Gabby) + `sameAs` | Dev |
| `sitemap.xml` route + `Sitemap:` line in `robots.txt` | Dev |
| Home: add a keyword line near the H1 ("Bali prewedding & wedding photo, video and makeup") without changing the design | Dev |
| `/prewedding-bali` and `/id/harga-prewedding-bali` | Both |
| Google Search Console + Bing Webmaster (DNS verify on Cloudflare), submit sitemap | Dev |
| Analytics: Cloudflare Web Analytics (no cookie banner needed), plus a page tag in wa.me `?text=` | Dev |
| Google Business Profile: service-area business, cities listed, WhatsApp messaging, hours, 20+ photos | Studio |
| Validate: Rich Results Test, PageSpeed Insights (mobile), hreflang check | Dev |

## Phase 2: expansion (weeks 5–12)

| Task | Owner |
|---|---|
| `/couple-photoshoot-bali`, `/wedding-bali`, `/id/prewedding-bali` | Both |
| Stories template (`/stories/[slug]`) + Story #1 and #2 | Both |
| Internal links: package rows → service pages; services ↔ stories | Dev |
| Bridestory, Weddingku and Airbnb Services profiles linking to the site | Studio |
| Review routine: ask on delivery day; reply to every review | Studio |
| Image pipeline: AVIF/WebP via `<picture>` (or Cloudflare Images) | Dev |

## Phase 3: scale (weeks 13–24)

| Task | Owner |
|---|---|
| Location guides EN + ID (only shot locations) | Both |
| Listicle and feature outreach (Finns, Wezoree, Little Steps Asia, HerWorld, SG/MY wedding blogs) | Studio |
| Performance: load three.js only on capable devices, static frame otherwise; self-host Inter Tight | Dev |
| FAQ sections from real WhatsApp questions; `llms.txt` | Both |
| Keyword-metrics pass once OpenSEO has credits; prune or merge pages with no demand | Dev |

## Phase 4: authority (months 7–12)

| Task | Owner |
|---|---|
| One story a month; translate the top performers | Both |
| Quarterly refresh of service pages (new photos, current prices) | Studio |
| Press: one real-wedding feature a quarter | Studio |
| `AggregateRating` in schema **only** if reviews are first-party and shown on the page (Google ignores self-serving ratings for LocalBusiness otherwise) | Dev |
| Month-6 review: decide on the `.id` vs `.com` question from Search Console country data | Both |

## Dependencies

- Phase 1 schema and GBP both need the **real phone number** and the **service-area list** (Phase 0).
- Stories need **written couple permission**: collect it at booking from now on.
- hreflang needs both language routes live at the same time. Don't ship `/id` half-translated.

## Risks

| Risk | Mitigation |
|---|---|
| Duplicate content between EN and ID | Separate URLs + hreflang + genuinely translated copy (not machine-only) |
| Thin service pages | 800-word floor with real specifics (what's included, timeline, locations, FAQ); merge pages that can't reach it |
| Content stalls | The calendar is one piece a month, built from shoots already delivered |
| Fake-review temptation | Never. GBP removes them, and they break trust with this audience |
