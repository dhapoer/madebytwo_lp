<script lang="ts">
  import type { PageData } from './$types';
  import Hero from '$lib/components/Hero.svelte';
  import About from '$lib/components/About.svelte';
  import Services from '$lib/components/Services.svelte';
  import Portfolio from '$lib/components/Portfolio.svelte';
  import Pricing from '$lib/components/Pricing.svelte';
  import Contact from '$lib/components/Contact.svelte';

  let { data }: { data: PageData } = $props();
</script>

<Hero />
<About />
<Services />
<Portfolio pins={data.pins} />
<Pricing />
<Contact />
