<script lang="ts">
  import { copy } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section id="services" class="bg-sand-100 px-6 py-24">
  <div class="mx-auto max-w-5xl">
    <h2 class="text-center text-3xl font-semibold text-ink-900">{t.servicesHeading}</h2>
    <div class="mt-12 grid gap-8 sm:grid-cols-3">
      {#each t.services as s}
        <div class="rounded-2xl bg-sand-50 p-8 shadow-sm ring-1 ring-sand-200">
          <h3 class="text-xl font-medium text-ink-900">{s.title}</h3>
          <p class="mt-3 text-ink-700">{s.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
