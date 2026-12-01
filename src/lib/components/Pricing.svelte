<script lang="ts">
  import { copy } from '$lib/content';
  import { getLang } from '$lib/lang';
  const t = $derived(copy[getLang()]);
</script>

<section class="pad" id="packages">
  <h2 class="tight">{t.packagesHeading}</h2>
  <p class="note">{t.packagesNote}</p>
  <div class="rows">
    {#each t.packages as p}
      <div class="row">
        <h3>{p.name}</h3>
        <p>{p.body}</p>
        <b>{#if p.before}<small class="before">{p.before}</small>{/if}{p.price}{#if p.after}<small>{p.after}</small>{/if}</b>
      </div>
    {/each}
  </div>
</section>

<section class="pad tinted" id="how">
  <h2>{t.howHeading}</h2>
  <div class="how">
    {#each t.steps as step, i}
      <p><b>{i + 1}</b>{step}</p>
    {/each}
  </div>
</section>

<style>
  h2.tight { margin-bottom: 1rem; }
  .note { margin-bottom: 2rem; opacity: 0.7; }
  .tinted { background: var(--tint); }
  .rows { border-top: 1px solid var(--ink); }
  .row {
    display: grid;
    /* Fixed price column so every row's description starts at the same x. */
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 2fr) 11rem;
    gap: 1.5rem;
    padding: 1.6rem 0;
    border-bottom: 1px solid var(--line);
    align-items: baseline;
  }
  .row h3 { font-size: 1.9rem; }
  .row p { opacity: 0.8; }
  .row b { justify-self: end; font-size: 1.4rem; letter-spacing: -0.02em; white-space: nowrap; }
  .row small { font-weight: 400; opacity: 0.6; font-size: 0.8rem; margin-left: 0.4rem; }
  .row small.before { margin: 0 0.4rem 0 0; }
  .how { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 2.5rem; }
  .how p { font-size: 1.15rem; }
  .how b { display: block; font-size: 2.6rem; color: var(--o-text); letter-spacing: -0.04em; }
  @media (max-width: 760px) {
    .row { grid-template-columns: 1fr; gap: 0.4rem; }
    .row b { justify-self: start; }
  }
</style>
