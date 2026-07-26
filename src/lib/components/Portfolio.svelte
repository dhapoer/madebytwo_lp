<script lang="ts">
  import type { Pin } from '$lib/server/pinterest';
  import { copy } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  let { pins }: { pins: Pin[] } = $props();
  const t = $derived(copy[langState.current]);
</script>

<section id="portfolio" class="border-t border-ground-800 px-6 py-28 sm:px-10 sm:py-32">
  <div class="mx-auto max-w-6xl">
    <div class="flex items-baseline justify-between gap-4">
      <h2 class="text-3xl font-normal sm:text-4xl">{t.portfolioHeading}</h2>
      <span class="text-sm text-ink-500">{pins.length} frames</span>
    </div>
    <div class="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>a]:mb-4 [&>a]:block">
      {#each pins as pin (pin.id)}
        <a href={pin.link} target="_blank" rel="noopener"
           class="group block break-inside-avoid overflow-hidden rounded-lg bg-ground-900 ring-1 ring-ground-800 transition-shadow hover:ring-clay-400/40">
          <img src={pin.imageUrl} alt={pin.alt} loading="lazy"
               class="w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
        </a>
      {/each}
    </div>
  </div>
</section>
