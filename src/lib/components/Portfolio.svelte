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
