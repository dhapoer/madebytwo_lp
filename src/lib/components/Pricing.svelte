<script lang="ts">
  import { copy } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section id="pricing" class="bg-sand-100 px-6 py-24">
  <div class="mx-auto max-w-5xl">
    <h2 class="text-center text-3xl font-semibold text-ink-900">{t.pricingHeading}</h2>
    <div class="mt-12 grid gap-8 sm:grid-cols-3">
      {#each t.pricing as tier}
        <div class="flex flex-col rounded-2xl bg-sand-50 p-8 shadow-sm ring-1 ring-sand-200">
          <h3 class="text-xl font-medium text-ink-900">{tier.name}</h3>
          <p class="mt-2 text-2xl font-bold text-clay-600">{tier.price}</p>
          <ul class="mt-6 space-y-2 text-ink-700">
            {#each tier.features as f}
              <li>• {f}</li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>
