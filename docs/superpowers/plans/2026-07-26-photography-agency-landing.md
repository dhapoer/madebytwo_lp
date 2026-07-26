# Photography Agency Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A single-page SvelteKit landing site for photography agency "madebytwo" that shows its portfolio from a Pinterest board (build-time fetch, sample fallback) plus hero/about/services/pricing/WhatsApp-contact sections.

**Architecture:** SvelteKit app, statically prerendered. `+page.server.ts` loads Pinterest pins at build time via the v5 API when credentials are present, otherwise from a bundled `sample-pins.json`. Pins are normalized to `{id, imageUrl, link, alt}` and rendered in a masonry grid. All copy/pricing lives in one `content.ts`. Contact is a `wa.me` link, no backend.

**Tech Stack:** SvelteKit 2, Svelte 5, Tailwind CSS, Vitest, Node 22, adapter-static.

## Global Constraints

- Node 22, npm.
- Pinterest API v5, base `https://api.pinterest.com/v5`, Bearer auth.
- Server-only Pinterest code lives under `src/lib/server/` (never shipped to browser).
- Env vars: `PINTEREST_APP_ID`, `PINTEREST_APP_SECRET`, `PINTEREST_ACCESS_TOKEN`, `PINTEREST_BOARD_ID`. "Credentials present" = all four non-empty.
- Page is prerendered: `export const prerender = true`.
- Normalized pin shape is exactly `{ id: string, imageUrl: string, link: string, alt: string }`.
- All user-facing copy/pricing/agency info comes from `src/lib/content.ts` — components never hardcode copy.
- Reuse existing v5 client logic from the repo's `src/pinterest.ts` (do not reinvent the fetch/auth pattern).

---

### Task 1: Scaffold SvelteKit + Tailwind, static adapter, reorganize existing files

**Files:**
- Create: `package.json`, `svelte.config.js`, `vite.config.ts`, `tsconfig.json`, `src/app.html`, `src/app.css`, `src/routes/+layout.ts`, `.gitignore`
- Create: `scripts/list-boards.ts` (moved from `src/list-boards.ts`)
- Delete: `src/list-boards.ts`
- Keep: `src/pinterest.ts` (moved in Task 2), `.env.example`

**Interfaces:**
- Consumes: nothing.
- Produces: a runnable SvelteKit dev/build environment; `npm run dev`, `npm run build`, `npm test` all work.

- [ ] **Step 1: Scaffold SvelteKit non-interactively**

```bash
cd /Users/abimanyu/Documents/Work/Projects/madebytwo
npx sv create . --template minimal --types ts --no-add-ons --install npm
```
If `sv` prompts about a non-empty directory, choose to continue (existing `src/`, `docs/`, `.env.example`, `.git` must be preserved). If it refuses, scaffold into a temp dir and copy `package.json/svelte.config.js/vite.config.ts/tsconfig.json/src/app.html/src/app.css/src/routes` over, then delete the temp dir.

- [ ] **Step 2: Add Tailwind, static adapter, and vitest**

```bash
npm i -D @sveltejs/adapter-static tailwindcss @tailwindcss/vite vitest
```

- [ ] **Step 3: Wire Tailwind into vite.config.ts**

```ts
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss(), sveltekit()],
  test: { include: ['src/**/*.{test,spec}.{js,ts}'] }
});
```

- [ ] **Step 4: Set src/app.css to load Tailwind**

```css
@import 'tailwindcss';
```

- [ ] **Step 5: Configure static adapter in svelte.config.js**

```js
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/kit/vite';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: { adapter: adapter() }
};
export default config;
```

- [ ] **Step 6: Prerender the whole app in src/routes/+layout.ts**

```ts
export const prerender = true;
```

- [ ] **Step 7: Ensure src/app.html imports app.css via +layout, and move list-boards helper**

Create `src/routes/+layout.svelte`:
```svelte
<script>
  import '../app.css';
  let { children } = $props();
</script>

{@render children()}
```
Then move the dev helper:
```bash
mkdir -p scripts && git mv src/list-boards.ts scripts/list-boards.ts
```
Update its import path inside `scripts/list-boards.ts` from `"./pinterest"` to `"../src/lib/server/pinterest"` (the target location after Task 2). Update the run comment to: `node --env-file=.env --experimental-strip-types scripts/list-boards.ts`.

- [ ] **Step 8: Add .gitignore**

```
node_modules
/build
/.svelte-kit
.env
```

- [ ] **Step 9: Verify build and dev tooling work**

Run: `npm run build`
Expected: SvelteKit builds the default page with no errors, output in `/build`.
Run: `npx vitest run`
Expected: "No test files found" (0 tests) — exits cleanly.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore: scaffold SvelteKit + Tailwind, static adapter, move list-boards helper"
```

---

### Task 2: Pinterest server module — move client, add normalizer with test

**Files:**
- Create: `src/lib/server/pinterest.ts` (moved + extended from `src/pinterest.ts`)
- Create: `src/lib/server/pinterest.test.ts`
- Delete: `src/pinterest.ts`

**Interfaces:**
- Consumes: `$env/static/private` for the four Pinterest env vars.
- Produces:
  - `type Pin = { id: string; imageUrl: string; link: string; alt: string }`
  - `export function normalizePins(rawItems: unknown[], fallbackAlt: string): Pin[]`
  - `export function hasCredentials(): boolean`
  - `export async function fetchPins(): Promise<Pin[]>` (calls the v5 board pins endpoint, then `normalizePins`)

- [ ] **Step 1: Write the failing test for normalizePins**

Create `src/lib/server/pinterest.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { normalizePins, type Pin } from './pinterest';

const raw = [
  {
    id: '1',
    title: 'Sunset shoot',
    description: '',
    link: 'https://pinterest.com/pin/1',
    media: { images: { '600x': { url: 'https://i.pinimg.com/600/a.jpg' }, '1200x': { url: 'https://i.pinimg.com/1200/a.jpg' } } }
  },
  {
    id: '2',
    title: '',
    description: 'Wedding',
    link: 'https://pinterest.com/pin/2',
    media: { images: { '600x': { url: 'https://i.pinimg.com/600/b.jpg' } } }
  },
  { id: '3', title: 'no image', description: '', link: 'https://pinterest.com/pin/3', media: { images: {} } }
];

describe('normalizePins', () => {
  it('maps pins to the normalized shape, largest image, title/description/fallback alt', () => {
    const pins = normalizePins(raw, 'madebytwo');
    expect(pins).toEqual<Pin[]>([
      { id: '1', imageUrl: 'https://i.pinimg.com/1200/a.jpg', link: 'https://pinterest.com/pin/1', alt: 'Sunset shoot' },
      { id: '2', imageUrl: 'https://i.pinimg.com/600/b.jpg', link: 'https://pinterest.com/pin/2', alt: 'Wedding' }
    ]);
  });

  it('drops pins with no usable image', () => {
    const pins = normalizePins(raw, 'madebytwo');
    expect(pins.find((p) => p.id === '3')).toBeUndefined();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npx vitest run src/lib/server/pinterest.test.ts`
Expected: FAIL — cannot import `normalizePins` from `./pinterest` (module/exports don't exist yet).

- [ ] **Step 3: Write src/lib/server/pinterest.ts**

```ts
import {
  PINTEREST_APP_ID,
  PINTEREST_APP_SECRET,
  PINTEREST_ACCESS_TOKEN,
  PINTEREST_BOARD_ID
} from '$env/static/private';

export type Pin = { id: string; imageUrl: string; link: string; alt: string };

const API_BASE = 'https://api.pinterest.com/v5';

export function hasCredentials(): boolean {
  return Boolean(
    PINTEREST_APP_ID && PINTEREST_APP_SECRET && PINTEREST_ACCESS_TOKEN && PINTEREST_BOARD_ID
  );
}

// Pick the largest image by pixel width from a v5 pin's media.images map.
function largestImageUrl(images: Record<string, { url?: string }> | undefined): string | undefined {
  if (!images) return undefined;
  let best: { width: number; url: string } | undefined;
  for (const [key, val] of Object.entries(images)) {
    const width = parseInt(key, 10); // keys look like "600x", "1200x"
    if (!val?.url || Number.isNaN(width)) continue;
    if (!best || width > best.width) best = { width, url: val.url };
  }
  return best?.url;
}

export function normalizePins(rawItems: unknown[], fallbackAlt: string): Pin[] {
  const pins: Pin[] = [];
  for (const item of rawItems) {
    const p = item as {
      id?: string;
      title?: string;
      description?: string;
      link?: string;
      media?: { images?: Record<string, { url?: string }> };
    };
    const imageUrl = largestImageUrl(p.media?.images);
    if (!p.id || !imageUrl) continue; // skip unusable pins
    pins.push({
      id: p.id,
      imageUrl,
      link: p.link ?? `https://pinterest.com/pin/${p.id}`,
      alt: p.title?.trim() || p.description?.trim() || fallbackAlt
    });
  }
  return pins;
}

export async function fetchPins(): Promise<Pin[]> {
  const res = await fetch(`${API_BASE}/boards/${PINTEREST_BOARD_ID}/pins`, {
    headers: { Authorization: `Bearer ${PINTEREST_ACCESS_TOKEN}` }
  });
  if (!res.ok) {
    throw new Error(`Pinterest ${res.status}: ${await res.text()}`);
  }
  const { items } = (await res.json()) as { items: unknown[] };
  return normalizePins(items ?? [], 'madebytwo');
}
```

- [ ] **Step 4: Delete the old client**

```bash
git rm src/pinterest.ts
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `npx vitest run src/lib/server/pinterest.test.ts`
Expected: PASS — both tests green.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: pinterest v5 server module with pin normalizer + tests"
```

---

### Task 3: Sample pins fallback + page loader

**Files:**
- Create: `src/lib/server/sample-pins.json`
- Create: `src/lib/server/load-pins.ts`
- Create: `src/routes/+page.server.ts`

**Interfaces:**
- Consumes: `Pin`, `hasCredentials`, `fetchPins` from `./pinterest`.
- Produces:
  - `export async function loadPins(): Promise<Pin[]>` — returns `fetchPins()` when credentials present, else the sample JSON.
  - `+page.server.ts` exports `load` returning `{ pins: Pin[] }` and `export const prerender = true`.

- [ ] **Step 1: Create sample-pins.json (bundled fallback portfolio)**

`src/lib/server/sample-pins.json` — 8 entries already in normalized `Pin` shape, using picsum placeholder images:
```json
[
  { "id": "s1", "imageUrl": "https://picsum.photos/seed/mbt1/600/800", "link": "https://pinterest.com", "alt": "Portfolio sample 1" },
  { "id": "s2", "imageUrl": "https://picsum.photos/seed/mbt2/600/600", "link": "https://pinterest.com", "alt": "Portfolio sample 2" },
  { "id": "s3", "imageUrl": "https://picsum.photos/seed/mbt3/600/900", "link": "https://pinterest.com", "alt": "Portfolio sample 3" },
  { "id": "s4", "imageUrl": "https://picsum.photos/seed/mbt4/600/700", "link": "https://pinterest.com", "alt": "Portfolio sample 4" },
  { "id": "s5", "imageUrl": "https://picsum.photos/seed/mbt5/600/850", "link": "https://pinterest.com", "alt": "Portfolio sample 5" },
  { "id": "s6", "imageUrl": "https://picsum.photos/seed/mbt6/600/600", "link": "https://pinterest.com", "alt": "Portfolio sample 6" },
  { "id": "s7", "imageUrl": "https://picsum.photos/seed/mbt7/600/750", "link": "https://pinterest.com", "alt": "Portfolio sample 7" },
  { "id": "s8", "imageUrl": "https://picsum.photos/seed/mbt8/600/950", "link": "https://pinterest.com", "alt": "Portfolio sample 8" }
]
```

- [ ] **Step 2: Create load-pins.ts**

```ts
import type { Pin } from './pinterest';
import { hasCredentials, fetchPins } from './pinterest';
import samplePins from './sample-pins.json';

export async function loadPins(): Promise<Pin[]> {
  if (hasCredentials()) return fetchPins(); // throws loudly on API failure — no silent empty grid
  return samplePins as Pin[];
}
```

- [ ] **Step 3: Create +page.server.ts**

```ts
import type { PageServerLoad } from './$types';
import { loadPins } from '$lib/server/load-pins';

export const prerender = true;

export const load: PageServerLoad = async () => {
  const pins = await loadPins();
  return { pins };
};
```

- [ ] **Step 4: Verify the loader wires up (build with no credentials → sample pins)**

Run: `npm run build`
Expected: build succeeds; no Pinterest network calls (no `.env` present), page prerendered with 8 sample pins in its data.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: pin loader with sample fallback and prerendered page load"
```

---

### Task 4: Content config

**Files:**
- Create: `src/lib/content.ts`

**Interfaces:**
- Produces: `export const content` with this exact shape, consumed by all section components:
  - `agency: { name: string; tagline: string; whatsapp: string; socials: { label: string; url: string }[] }`
  - `hero: { coverImage: string; ctaLabel: string }`
  - `about: { heading: string; body: string }`
  - `services: { title: string; description: string }[]`
  - `pricing: { name: string; price: string; features: string[] }[]`
  - `whatsappMessage: string` (prefilled inquiry text)

- [ ] **Step 1: Create content.ts with placeholder copy**

```ts
export const content = {
  agency: {
    name: 'madebytwo',
    tagline: 'A photography studio for weddings, portraits & brands.',
    whatsapp: '15551234567', // E.164 digits only, no +
    socials: [
      { label: 'Instagram', url: 'https://instagram.com/madebytwo' },
      { label: 'Pinterest', url: 'https://pinterest.com/madebytwo' }
    ]
  },
  hero: {
    coverImage: 'https://picsum.photos/seed/mbthero/1600/900',
    ctaLabel: 'Book a shoot'
  },
  about: {
    heading: 'Two photographers, one vision',
    body: 'We are a two-person studio capturing weddings, portraits, and brand stories with a natural, editorial style. Every shoot is shot and edited by us — no handoffs, no filler.'
  },
  services: [
    { title: 'Weddings', description: 'Full-day coverage, two shooters, a story-driven edit.' },
    { title: 'Portraits', description: 'Individuals, couples, and families — on location or in studio.' },
    { title: 'Brand & Product', description: 'Commercial imagery for menus, lookbooks, and campaigns.' }
  ],
  pricing: [
    { name: 'Essentials', price: 'from $600', features: ['2-hour session', '1 location', '40 edited photos', 'Online gallery'] },
    { name: 'Signature', price: 'from $1,400', features: ['Half-day coverage', '2 locations', '120 edited photos', 'Two photographers'] },
    { name: 'Full Story', price: 'from $2,800', features: ['Full-day coverage', 'Unlimited locations', '400+ edited photos', 'Highlight album'] }
  ],
  whatsappMessage: "Hi madebytwo! I'd like to ask about a photography booking."
};

export type Content = typeof content;
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: content config with placeholder copy and pricing"
```

---

### Task 5: Section components + page composition

**Files:**
- Create: `src/lib/components/Hero.svelte`, `About.svelte`, `Services.svelte`, `Portfolio.svelte`, `Pricing.svelte`, `Contact.svelte`
- Create: `src/routes/+page.svelte`

**Interfaces:**
- Consumes: `content` from `$lib/content`; `Pin[]` via `data.pins` from `+page.server.ts` (Task 3).
- Produces: the rendered landing page. `Portfolio.svelte` takes `{ pins }: { pins: Pin[] }` as a prop. `Contact.svelte` builds `https://wa.me/{whatsapp}?text={encoded message}`.

- [ ] **Step 1: Hero.svelte**

```svelte
<script lang="ts">
  import { content } from '$lib/content';
  const { agency, hero, whatsappMessage } = content;
  const wa = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
</script>

<section class="relative flex min-h-[80vh] items-center justify-center text-center text-white">
  <img src={hero.coverImage} alt="" class="absolute inset-0 h-full w-full object-cover" />
  <div class="absolute inset-0 bg-black/50"></div>
  <div class="relative z-10 px-6">
    <h1 class="text-5xl font-bold tracking-tight">{agency.name}</h1>
    <p class="mt-4 text-lg text-white/90">{agency.tagline}</p>
    <a href={wa} target="_blank" rel="noopener"
       class="mt-8 inline-block rounded-full bg-white px-8 py-3 font-medium text-black hover:bg-white/90">
      {hero.ctaLabel}
    </a>
  </div>
</section>
```

- [ ] **Step 2: About.svelte**

```svelte
<script lang="ts">
  import { content } from '$lib/content';
  const { about } = content;
</script>

<section id="about" class="mx-auto max-w-3xl px-6 py-24 text-center">
  <h2 class="text-3xl font-semibold">{about.heading}</h2>
  <p class="mt-6 text-lg leading-relaxed text-neutral-600">{about.body}</p>
</section>
```

- [ ] **Step 3: Services.svelte**

```svelte
<script lang="ts">
  import { content } from '$lib/content';
  const { services } = content;
</script>

<section id="services" class="bg-neutral-50 px-6 py-24">
  <div class="mx-auto max-w-5xl">
    <h2 class="text-center text-3xl font-semibold">What we shoot</h2>
    <div class="mt-12 grid gap-8 sm:grid-cols-3">
      {#each services as s}
        <div class="rounded-2xl bg-white p-8 shadow-sm">
          <h3 class="text-xl font-medium">{s.title}</h3>
          <p class="mt-3 text-neutral-600">{s.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
```

- [ ] **Step 4: Portfolio.svelte**

```svelte
<script lang="ts">
  import type { Pin } from '$lib/server/pinterest';
  let { pins }: { pins: Pin[] } = $props();
</script>

<section id="portfolio" class="px-6 py-24">
  <div class="mx-auto max-w-6xl">
    <h2 class="text-center text-3xl font-semibold">Portfolio</h2>
    <div class="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>a]:mb-4 [&>a]:block">
      {#each pins as pin (pin.id)}
        <a href={pin.link} target="_blank" rel="noopener" class="block break-inside-avoid overflow-hidden rounded-xl">
          <img src={pin.imageUrl} alt={pin.alt} loading="lazy" class="w-full transition-transform duration-300 hover:scale-105" />
        </a>
      {/each}
    </div>
  </div>
</section>
```
Note: `Pin` is imported as a type only from a server module. Since it's `import type`, no server code is bundled into the client — this is safe.

- [ ] **Step 5: Pricing.svelte**

```svelte
<script lang="ts">
  import { content } from '$lib/content';
  const { pricing } = content;
</script>

<section id="pricing" class="bg-neutral-50 px-6 py-24">
  <div class="mx-auto max-w-5xl">
    <h2 class="text-center text-3xl font-semibold">Pricing</h2>
    <div class="mt-12 grid gap-8 sm:grid-cols-3">
      {#each pricing as tier}
        <div class="flex flex-col rounded-2xl bg-white p-8 shadow-sm">
          <h3 class="text-xl font-medium">{tier.name}</h3>
          <p class="mt-2 text-2xl font-bold">{tier.price}</p>
          <ul class="mt-6 space-y-2 text-neutral-600">
            {#each tier.features as f}
              <li>• {f}</li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>
```

- [ ] **Step 6: Contact.svelte**

```svelte
<script lang="ts">
  import { content } from '$lib/content';
  const { agency, whatsappMessage } = content;
  const wa = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
</script>

<section id="contact" class="px-6 py-24 text-center">
  <h2 class="text-3xl font-semibold">Let's work together</h2>
  <a href={wa} target="_blank" rel="noopener"
     class="mt-8 inline-block rounded-full bg-green-600 px-8 py-3 font-medium text-white hover:bg-green-700">
    Chat on WhatsApp
  </a>
  <div class="mt-8 flex justify-center gap-6 text-neutral-500">
    {#each agency.socials as s}
      <a href={s.url} target="_blank" rel="noopener" class="hover:text-black">{s.label}</a>
    {/each}
  </div>
  <p class="mt-12 text-sm text-neutral-400">© {agency.name}</p>
</section>
```

- [ ] **Step 7: +page.svelte — compose all sections in order**

```svelte
<script lang="ts">
  import type { PageData } from './$types';
  import Hero from '$lib/components/Hero.svelte';
  import About from '$lib/components/About.svelte';
  import Services from '$lib/components/Services.svelte';
  import Portfolio from '$lib/components/Portfolio.svelte';
  import Pricing from '$lib/components/Pricing.svelte';
  import Contact from '$lib/components/Contact.svelte';

  let { data }: { data: PageData } = $props();
</script>

<Hero />
<About />
<Services />
<Portfolio pins={data.pins} />
<Pricing />
<Contact />
```

- [ ] **Step 8: Build and verify the full page renders**

Run: `npm run build`
Expected: build succeeds, page prerendered with all six sections and 8 sample pins.
Run: `npm run preview` then open the served URL.
Expected: hero with cover + CTA, about, services (3 cards), portfolio masonry (8 images), pricing (3 tiers), WhatsApp contact button + socials. The WhatsApp button links to `https://wa.me/15551234567?text=...`.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: landing page sections and composition"
```

---

### Task 6: README with Pinterest go-live + content-edit instructions

**Files:**
- Create: `README.md`

**Interfaces:**
- Consumes: nothing.
- Produces: docs for the handoff — how to add credentials, find the board ID, edit content.

- [ ] **Step 1: Write README.md**

````markdown
# madebytwo — photography agency landing page

SvelteKit landing page. Portfolio is pulled from a Pinterest board at build
time; without credentials it shows bundled sample images.

## Develop
```bash
npm install
npm run dev
```

## Go live with your real Pinterest board
1. Create a Pinterest developer app at https://developers.pinterest.com → get App ID + secret.
2. Generate an access token with `boards:read` and `pins:read` scopes.
3. Copy `.env.example` to `.env` and fill in all four values.
4. Find your board ID:
   ```bash
   node --env-file=.env --experimental-strip-types scripts/list-boards.ts
   ```
   Put the printed ID into `PINTEREST_BOARD_ID` in `.env`.
5. `npm run build` — the portfolio now uses your live board.

## Edit the copy
All text, pricing, WhatsApp number, and social links live in
`src/lib/content.ts`. Edit that one file.
````

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "docs: README with Pinterest go-live and content-edit instructions"
```

---

## Self-Review

**Spec coverage:**
- Pinterest v5 API build-time fetch → Task 2 (`fetchPins`) + Task 3 (`loadPins` behind `prerender`). ✓
- Sample fallback when no creds → Task 3 (`load-pins.ts`, `sample-pins.json`). ✓
- Build fails loudly on API error → Task 2 `fetchPins` throws; Task 3 does not catch. ✓
- Reuse existing `src/pinterest.ts` → Task 2 moves + extends it. ✓
- `list-boards.ts` kept as dev helper → Task 1 moves to `scripts/`. ✓
- Normalizer `{id,imageUrl,link,alt}` + drop image-less pins → Task 2 with tests. ✓
- Sections Hero/About/Services/Portfolio/Pricing/Contact → Task 5. ✓
- WhatsApp contact, no form → Task 5 Contact.svelte + Hero CTA. ✓
- Content in one config file, placeholders → Task 4. ✓
- One test (the normalizer) → Task 2. ✓
- Server-only Pinterest code under `lib/server/` → Tasks 2–3. ✓

**Placeholder scan:** No TBD/TODO; all code blocks are complete. ✓

**Type consistency:** `Pin` shape identical across Tasks 2/3/5. `loadPins`/`fetchPins`/`hasCredentials`/`normalizePins` names consistent between definition (Task 2/3) and use (Task 3/5). ✓
