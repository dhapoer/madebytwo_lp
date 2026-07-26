<script lang="ts">
  import { copy } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section id="services" class="border-t border-ground-800 px-6 py-28 sm:px-10 sm:py-32">
  <div class="mx-auto max-w-6xl">
    <h2 class="text-3xl font-normal sm:text-4xl">{t.servicesHeading}</h2>
    <div class="mt-14 border-t border-ground-800">
      {#each t.services as s, i}
        <div class="group grid grid-cols-[auto_1fr] gap-6 border-b border-ground-800 py-8 sm:grid-cols-[3rem_1fr_1.4fr] sm:gap-8 sm:py-10">
          <span class="font-display text-lg text-clay-300 sm:text-xl">{String(i + 1).padStart(2, '0')}</span>
          <h3 class="text-2xl font-normal text-ink-50 [overflow-wrap:anywhere] sm:text-3xl">{s.title}</h3>
          <p class="col-span-2 max-w-md text-ink-300 sm:col-span-1 sm:self-center">{s.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
