<script lang="ts">
  import { copy } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section id="about" class="mx-auto max-w-3xl px-6 py-24 text-center">
  <h2 class="text-3xl font-semibold text-ink-900">{t.about.heading}</h2>
  <p class="mt-6 text-lg leading-relaxed text-ink-700">{t.about.body}</p>
</section>
