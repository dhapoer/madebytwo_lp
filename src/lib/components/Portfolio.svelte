<script lang="ts">
  import type { Pin } from '$lib/server/pinterest';
  import { copy } from '$lib/content';
  import { getLang } from '$lib/lang';
  let { pins }: { pins: Pin[] } = $props();
  const t = $derived(copy[getLang()]);
</script>

<section class="pad" id="work">
  <h2>{t.workHeading}</h2>
  <div class="shots">
    {#each pins as pin (pin.id)}
      <a href={pin.link} target="_blank" rel="noopener"><img src={pin.imageUrl} alt={pin.alt} width={pin.width} height={pin.height} loading="lazy" /></a>
    {/each}
  </div>
</section>

<style>
  .shots { columns: 3 260px; column-gap: 1rem; }
  a { display: block; margin: 0 0 1rem; break-inside: avoid; }
  a:hover { opacity: 0.88; }
  img { display: block; width: 100%; height: auto; background: var(--tint); }
</style>
