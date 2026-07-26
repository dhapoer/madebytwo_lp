<script lang="ts">
  import { copy } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section id="about" class="px-6 py-28 sm:px-10 sm:py-36">
  <div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
    <h2 class="text-3xl font-normal leading-tight [overflow-wrap:anywhere] sm:text-4xl lg:text-5xl">
      {t.about.heading}
    </h2>
    <p class="max-w-xl self-end text-lg leading-relaxed text-ink-300 sm:text-xl">{t.about.body}</p>
  </div>
</section>
