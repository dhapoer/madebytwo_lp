<script lang="ts">
  import { shared, copy, waHref } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section class="relative flex min-h-[80vh] items-center justify-center text-center text-white">
  <img src={shared.coverImage} alt="" class="absolute inset-0 h-full w-full object-cover" />
  <div class="absolute inset-0 bg-black/50"></div>
  <div class="relative z-10 px-6">
    <h1 class="text-5xl font-bold tracking-tight">{shared.name}</h1>
    <p class="mt-4 text-lg text-white/90">{t.tagline}</p>
    <a href={waHref(t.whatsappMessage)} target="_blank" rel="noopener"
       class="mt-8 inline-block rounded-full bg-clay-500 px-8 py-3 font-medium text-white hover:bg-clay-600">
      {t.hero.ctaLabel}
    </a>
  </div>
</section>
