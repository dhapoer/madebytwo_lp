<script lang="ts">
  import { shared, copy, waHref } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  import SocialIcon from './SocialIcon.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section id="contact" class="border-t border-ground-800 px-6 py-28 sm:px-10 sm:py-36">
  <div class="mx-auto max-w-6xl">
    <h2 class="max-w-[16ch] text-4xl font-normal leading-[1.05] text-ink-50 [overflow-wrap:anywhere] sm:text-6xl lg:text-7xl">
      {t.contactHeading}
    </h2>
    <div class="mt-10 flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
      <a href={waHref(t.whatsappMessage)} target="_blank" rel="noopener"
         class="inline-flex items-center gap-2.5 rounded-full bg-clay-400 px-8 py-3.5 text-sm font-semibold text-ground-950 transition-colors hover:bg-clay-500">
        <SocialIcon name="whatsapp" />
        {t.whatsappLabel}
      </a>
      <div class="flex gap-6 text-ink-500">
        {#each shared.socials as s}
          <a href={s.url} target="_blank" rel="noopener" aria-label={s.label} title={s.label} class="transition-colors hover:text-clay-300">
            <SocialIcon name={s.icon} />
          </a>
        {/each}
      </div>
    </div>
    <p class="mt-20 border-t border-ground-800 pt-8 text-sm text-ink-500">© {new Date().getFullYear()} {shared.name}</p>
  </div>
</section>
