<script lang="ts">
  import { copy } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section id="pricing" class="border-t border-ground-800 px-6 py-28 sm:px-10 sm:py-32">
  <div class="mx-auto max-w-6xl">
    <h2 class="text-3xl font-normal sm:text-4xl">{t.pricingHeading}</h2>
    <div class="mt-14 grid gap-5 sm:grid-cols-3">
      {#each t.pricing as tier, i}
        <div class="flex flex-col rounded-xl bg-ground-900 p-8 ring-1 {i === 1 ? 'ring-clay-400/50' : 'ring-ground-800'}">
          <h3 class="font-body text-sm font-semibold uppercase tracking-widest text-ink-500">{tier.name}</h3>
          <p class="mt-3 font-display text-3xl text-ink-50">{tier.price}</p>
          <ul class="mt-7 space-y-3 border-t border-ground-800 pt-6 text-ink-300">
            {#each tier.features as f}
              <li class="flex gap-3">
                <span class="text-clay-300" aria-hidden="true">—</span>
                <span>{f}</span>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>
