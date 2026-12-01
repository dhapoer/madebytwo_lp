<script lang="ts">
  import type { PageData } from './$types';
  import { shared, copy } from '$lib/content';
  import { getLang, langPath, alternates } from '$lib/lang';
  import Hero from '$lib/components/Hero.svelte';
  import Portfolio from '$lib/components/Portfolio.svelte';
  import Pricing from '$lib/components/Pricing.svelte';
  import Contact from '$lib/components/Contact.svelte';

  let { data }: { data: PageData } = $props();
  const lang = $derived(getLang());
  const t = $derived(copy[lang]);
  const url = $derived(shared.siteUrl + langPath(lang));
  const image = shared.siteUrl + shared.ogImage;

  // schema.org business entity. No telephone until the real WhatsApp number exists.
  const jsonLd = $derived.by(() => {
    const ld = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': shared.siteUrl + '/#business',
      name: shared.name,
      url,
      image,
      description: t.description,
      areaServed: { '@type': 'AdministrativeArea', name: 'Bali, Indonesia' },
      priceRange: '$$',
      sameAs: shared.sameAs,
      founder: shared.team.map((p) => ({
        '@type': 'Person',
        name: p.name,
        jobTitle: p.jobTitle,
        ...(p.sameAs.length ? { sameAs: p.sameAs } : {})
      })),
      makesOffer: t.packages.map((p) => {
        const price = Number(p.price.replace(/[^\d.]/g, ''));
        return {
          '@type': 'Offer',
          name: p.name,
          description: p.body,
          priceCurrency: 'USD',
          // "starting from" prices are a minimum, not a fixed price
          ...(p.before
            ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'USD' } }
            : { price })
        };
      })
    };
    // Escape "<" so copy can never close the script tag.
    return `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</` + `script>`;
  });
</script>

<svelte:head>
  <title>{t.title}</title>
  <meta name="description" content={t.description} />
  <link rel="canonical" href={url} />
  {#each alternates as a}
    <link rel="alternate" hreflang={a.hreflang} href={shared.siteUrl + a.path} />
  {/each}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={shared.name} />
  <meta property="og:title" content={t.title} />
  <meta property="og:description" content={t.description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={shared.ogImageAlt} />
  <meta property="og:locale" content={t.ogLocale} />
  <meta property="og:locale:alternate" content={lang === 'id' ? copy.en.ogLocale : copy.id.ogLocale} />
  <meta name="twitter:card" content="summary_large_image" />
  {@html jsonLd}
</svelte:head>

<Hero />
<Portfolio pins={data.pins} />
<Pricing />
<Contact />
