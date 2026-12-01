<script lang="ts">
  import { shared, copy, waHref } from '$lib/content';
  import { getLang } from '$lib/lang';
  const t = $derived(copy[getLang()]);
</script>

<footer class="pad">
  <h2>{t.endHeading}</h2>
  <a class="btn" href={waHref(t.whatsappMessage)} target="_blank" rel="noopener">{t.whatsappLabel}</a>
  <p><a href={shared.instagram} target="_blank" rel="noopener">@madebytwo.id</a> · madebytwo.id · Bali, Indonesia</p>
</footer>

<style>
  footer { background: var(--o); color: var(--paper); text-align: center; display: grid; justify-items: center; gap: 2rem; }
  h2 { font-size: clamp(3rem, 12vw, 11rem); margin: 0; }
  .btn { background: var(--paper); color: var(--o-text); padding: 1rem 2rem; border-radius: 999px; font-weight: 700; text-decoration: none; font-size: 1.1rem; }
  /* Small text: ink on orange (6.2:1); white would be 3.1:1. */
  p { color: var(--ink); }
  p a { text-decoration: none; }
  .btn:hover { background: var(--ink); color: var(--paper); }
  :focus-visible { outline-color: var(--paper); }
</style>
