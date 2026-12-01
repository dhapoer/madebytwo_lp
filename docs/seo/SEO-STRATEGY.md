# madebytwo · SEO strategy

_Drafted 2026-12-01. Site not launched yet. Template: local-service (adapted for a destination photo studio)._

> **Decision 2026-12-01: English first.** The site targets foreign couples for now. Indonesian pages (`/id`, rupiah pricing, ID location guides) are deferred; treat every ID item below as a later phase. The Indonesian copy draft is in git history (`70f2d6f`).

## 1. Discovery

**Business.** Two-person studio in Bali: photo by Christo (#bychrist), makeup and hair by Gabby (#bygabbyarenda), plus video. Prewedding, couple, maternity, family and wedding shoots. Booking happens on WhatsApp; there is no checkout.

**Who searches.** Two audiences, which need different languages and different pages:

| Segment | Searches in | Typical query shape | Decides on |
|---|---|---|---|
| Foreign couples travelling to Bali (SG, MY, AU, HK and others; **confirm which countries actually book**) | English | "bali prewedding photographer", "bali couple photoshoot with makeup", "bali pre wedding package price" | Portfolio, all-in price, makeup included, reviews |
| Indonesian couples flying in (Jakarta, Surabaya) | Indonesian | "prewedding bali", "foto prewedding bali harga", "paket prewedding bali", "spot foto prewedding bali" | Price in rupiah, locations, style |

**The pitch to rank on.** It's the one thing the competition doesn't offer together:
- **Makeup and hair are in the base price.** Most low-priced Airbnb photographers leave makeup out, and the studios that include it start around USD 1,500–2,100 (see COMPETITOR-ANALYSIS.md).
- **Prices are public.** Couple Session $300, Extra theme $150, Videographer $210, Wedding from $1,000. Many competitors hide prices behind a DM.
- **One small, consistent team** (Christo + Gabby), rather than a marketplace of rotating freelancers.
- **Signature styles** visible in the portfolio: playful and illustrated cover art, studio editorial, Chinese/Tionghoa wedding attire. The 二人共同 mark supports this.

**Goal.** Get WhatsApp enquiries from people who don't already follow @madebytwo.id. Instagram already covers the warm audience; search should bring the cold one.

**Constraints.** Two people, no content team. The plan has to fit roughly 2–4 hours a week. Anything that needs a weekly blog cadence is out.

## 2. Where the site stands today (code review of this repo)

| Area | Status | Impact |
|---|---|---|
| Prerendering | ✅ `prerender = true`, static HTML on Cloudflare | Good: crawlers get full HTML |
| Indonesian copy | ❌ **Client-side toggle only.** Crawlers only ever see English; the ID text is invisible to Google | High: the whole Indonesian audience is unreachable |
| URLs | ❌ One URL for everything | High: one page can't rank for prewedding, wedding, couple shoot *and* rupiah-price queries |
| `<title>` / description | ⚠️ Present (`Made by two · Bali prewedding & wedding photo`) | Fine to start; rewrite per page |
| H1 | ⚠️ "Made by two." is brand only; no service or place keyword anywhere above the fold | Medium |
| Structured data | ❌ None | Medium: no rich results, weaker entity signals for AI search |
| Canonical, hreflang, Open Graph | ❌ None | Medium: shares on WhatsApp/IG show no preview image |
| `sitemap.xml` | ❌ Missing; `robots.txt` allows everything but points nowhere | Low now, needed once there are multiple pages |
| Contact details (NAP) | ❌ WhatsApp number is a placeholder; no address or area served | **Blocker** for Google Business Profile and local ranking |
| Reviews / testimonials | ❌ None on the site | High: the top decision factor for this purchase |
| Images | ⚠️ Good alt text, but generic filenames (`shoot-1.jpg`), JPEG only, Instagram "1/5" badges baked in | Low–medium |
| Performance | ⚠️ three.js chunk is 528 KB raw (≈130 KB gzipped), loaded after paint. LCP is the headline text, so impact is small; worst case is low-end Android | Low |

## 3. Keyword map

Volumes and difficulty are **not measured**: the OpenSEO account has 0 credits. Re-run these through `get_keyword_metrics` (locations: Indonesia, Singapore, Australia) before committing writing time.

| Page | Primary target | Secondary targets | Language |
|---|---|---|---|
| `/` | bali prewedding photographer | bali couple photoshoot, bali photographer makeup included | EN |
| `/prewedding-bali` | bali prewedding photoshoot package | pre wedding photoshoot bali price, bali prewedding with makeup | EN |
| `/wedding-bali` | bali wedding photographer and videographer | intimate wedding photographer bali | EN |
| `/couple-photoshoot-bali` | bali couple photoshoot | honeymoon photoshoot bali, maternity photoshoot bali | EN |
| `/id` | prewedding bali | fotografer prewedding bali, foto prewedding bali | ID |
| `/id/harga-prewedding-bali` | harga prewedding bali | paket prewedding bali, paket prewedding bali termasuk makeup | ID |
| `/id/spot-foto-prewedding-bali` | spot foto prewedding bali | lokasi prewedding bali | ID |
| `/bali-prewedding-locations` | bali prewedding locations | best places for prewedding in bali | EN |

## 4. Technical foundation

- **Bilingual done properly.** Prerender `/` (EN) and `/id/…` (ID) as separate pages. Each gets `<html lang>`, `rel="canonical"`, and `hreflang="en"`, `"id"` and `"x-default"` links. The language button becomes a real link to the other version. **This is the single most valuable technical change.**
- **Per-page `<svelte:head>`:** title ≤ 60 chars, description ≤ 155 chars, canonical, `og:title`, `og:description`, `og:image` (a 1200×630 crop of a real shoot), `og:locale`, `twitter:card=summary_large_image`.
- **JSON-LD on every page:**
  - `ProfessionalService` (a LocalBusiness subtype) with `name`, `url`, `image`, `telephone` (the real WhatsApp number), `areaServed` as **specific cities** (Ubud, Canggu, Seminyak, Uluwatu, Denpasar, Nusa Dua; Google no longer accepts a whole province as a service area), `priceRange`, and `sameAs` (Instagram, Pinterest, Threads).
  - `makesOffer` → `Offer` per package, with `price` and `priceCurrency=USD`.
  - `Person` entries for Christo (photographer) and Gabby (makeup artist), linked through `employee` or `founder`.
  - `FAQPage` markup is allowed but no longer earns rich results for most sites. Add it for AI-answer extraction, not for SERP features.
- **`sitemap.xml`:** a prerendered `+server.ts` route listing every URL with its hreflang alternates, plus a `Sitemap:` line in `robots.txt`.
- **Images:** descriptive filenames (`bali-prewedding-daisy-balloons-canggu.jpg`), AVIF/WebP with `<picture>` fallbacks, a clean export without the "1/5" badge, and width/height kept (already done).
- **Performance budget:** LCP < 2.0 s on 4G mobile and CLS < 0.05. Load three.js only when the hero is on screen and the device isn't low-end (`navigator.hardwareConcurrency > 4` or `matchMedia('(pointer:fine)')`); otherwise draw the rings once as a static frame. Self-host Inter Tight (`@fontsource`) to cut the Google Fonts round trip.
- **AI search readiness:** clear, quotable sentences with the price and what it includes ("A 2-hour couple session in Bali costs USD 300 and includes makeup, hair and 75 edited photos"). Optionally add an `llms.txt` with packages, area served and contact.

## 5. Off-site: where these customers actually decide

The search results are dominated by **marketplaces and listicles**, not studio websites (details in COMPETITOR-ANALYSIS.md). Visibility there matters as much as the site does:

1. **Google Business Profile** (service-area business, Bali cities listed, WhatsApp as the messaging channel, real hours, 20+ real photos). The local pack is where "photographer near me" happens.
2. **Wedding marketplaces:** Bridestory and Weddingku for the Indonesian audience. They also rank on page 1 themselves.
3. **Airbnb Services:** a "Bali couple photoshoot with makeup" listing. It occupies most of page 1 for couple-shoot queries.
4. **"Best Bali prewedding photographers" listicles** (Finns Beach Club guide, Wezoree, Little Steps Asia, HerWorld real-weddings): pitch with a real shoot story. Being on curated lists is the top AI-visibility factor for local businesses.
5. **Reviews:** ask every couple for a Google review with photos, ideally the day the files arrive in Drive.

## 6. E-E-A-T plan

- **About section** with Christo and Gabby: real faces, years shooting, where in Bali they're based.
- **Shoot stories**, with each couple's written permission: Jabes, Michael & Jessica, Simson & Jemima and others. Each one covers the location, time of day, outfits and makeup look, with 8–12 photos. These are the strongest experience signal a photo studio can publish, and they double as long-tail pages.
- Testimonials on the site that match the Google reviews word for word (no invented quotes).

## 7. KPIs (proposed targets, not forecasts; reset after the first month of Search Console data)

| Metric | Baseline | 3 months | 6 months | 12 months |
|---|---|---|---|---|
| Indexed pages (GSC) | 0 (not launched) | 8 (EN + ID core) | 12–14 | 16–20 |
| Non-brand organic clicks / month | 0 | first clicks | measurable trend up | set from month 3 data |
| Queries in top 10 (GSC) | 0 | ID long-tail (spot/harga) | 1–2 EN "prewedding" variants | primary EN term on page 1 |
| Google reviews | 0 | 10 | 25 | 50 |
| WhatsApp enquiries from organic / GBP | 0 | tracked (UTM on wa.me links) | baseline set | +50% vs month 6 |
| Core Web Vitals (mobile) | untested | all green | all green | all green |
| Listicle / marketplace placements | 0 | 2 | 4 | 6+ |

## 8. Risks

| Risk | Mitigation |
|---|---|
| `.id` country domain tells Google the site is for Indonesia, which may weaken English rankings abroad | The queries say "Bali" anyway, so location intent matches. Fall back to a `.com` only if month-6 English data says so |
| Thin location or service pages | Hard limit: fewer than 10 location pages, each with original photos from an actual shoot there |
| No time to write | Shoot stories reuse delivered work; one story a month is the whole content plan |
| Placeholder WhatsApp number ships | Blocks launch. Every CTA, the schema and GBP depend on it |

Detail: see SITE-STRUCTURE.md, COMPETITOR-ANALYSIS.md, CONTENT-CALENDAR.md, IMPLEMENTATION-ROADMAP.md.
