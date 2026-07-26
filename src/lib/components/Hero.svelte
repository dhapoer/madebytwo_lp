<script lang="ts">
  import { content } from '$lib/content';
  const { agency, hero, whatsappMessage } = content;
  const wa = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
</script>

<section class="relative flex min-h-[80vh] items-center justify-center text-center text-white">
  <img src={hero.coverImage} alt="" class="absolute inset-0 h-full w-full object-cover" />
  <div class="absolute inset-0 bg-black/50"></div>
  <div class="relative z-10 px-6">
    <h1 class="text-5xl font-bold tracking-tight">{agency.name}</h1>
    <p class="mt-4 text-lg text-white/90">{agency.tagline}</p>
    <a href={wa} target="_blank" rel="noopener"
       class="mt-8 inline-block rounded-full bg-white px-8 py-3 font-medium text-black hover:bg-white/90">
      {hero.ctaLabel}
    </a>
  </div>
</section>
