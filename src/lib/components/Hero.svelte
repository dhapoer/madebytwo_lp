<script lang="ts">
  import { shared, copy, waHref } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section class="relative flex min-h-[92vh] items-end overflow-hidden">
  <img src={shared.coverImage} alt="" class="absolute inset-0 h-full w-full object-cover object-center opacity-90" />
  <!-- editorial scrim: darker at the base where the type sits -->
  <div class="absolute inset-0 bg-gradient-to-t from-ground-950 via-ground-950/50 to-ground-950/20"></div>

  <div class="relative z-10 w-full px-6 pb-16 sm:px-10 sm:pb-24">
    <div class="mx-auto max-w-6xl">
      <p class="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-clay-300">Wedding · Portrait · Brand</p>
      <h1 class="max-w-[14ch] text-5xl font-normal leading-[0.95] text-ink-50 [overflow-wrap:anywhere] sm:text-7xl lg:text-8xl">
        {shared.name}
      </h1>
      <p class="mt-6 max-w-md text-lg leading-relaxed text-ink-300">{t.tagline}</p>
      <a href={waHref(t.whatsappMessage)} target="_blank" rel="noopener"
         class="mt-9 inline-flex items-center gap-2 rounded-full bg-clay-400 px-8 py-3.5 text-sm font-semibold text-ground-950 transition-colors hover:bg-clay-500">
        {t.hero.ctaLabel}
        <span aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</section>
