<script lang="ts">
  import { shared, copy, waHref } from '$lib/content';
  import { langState } from '$lib/lang.svelte';
  import SocialIcon from './SocialIcon.svelte';
  const t = $derived(copy[langState.current]);
</script>

<section id="contact" class="px-6 py-24 text-center">
  <h2 class="text-3xl font-semibold text-ink-900">{t.contactHeading}</h2>
  <a href={waHref(t.whatsappMessage)} target="_blank" rel="noopener"
     class="mt-8 inline-flex items-center gap-2 rounded-full bg-green-600 px-8 py-3 font-medium text-white hover:bg-green-700">
    <SocialIcon name="whatsapp" />
    {t.whatsappLabel}
  </a>
  <div class="mt-8 flex justify-center gap-6 text-ink-500">
    {#each shared.socials as s}
      <a href={s.url} target="_blank" rel="noopener" aria-label={s.label} title={s.label} class="transition-colors hover:text-clay-500">
        <SocialIcon name={s.icon} />
      </a>
    {/each}
  </div>
  <p class="mt-12 text-sm text-ink-500">© {new Date().getFullYear()} {shared.name}</p>
</section>
