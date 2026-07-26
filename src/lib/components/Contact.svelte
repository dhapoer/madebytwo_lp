<script lang="ts">
  import { content } from '$lib/content';
  const { agency, whatsappMessage } = content;
  const wa = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
</script>

<section id="contact" class="px-6 py-24 text-center">
  <h2 class="text-3xl font-semibold">Let's work together</h2>
  <a href={wa} target="_blank" rel="noopener"
     class="mt-8 inline-block rounded-full bg-green-600 px-8 py-3 font-medium text-white hover:bg-green-700">
    Chat on WhatsApp
  </a>
  <div class="mt-8 flex justify-center gap-6 text-neutral-500">
    {#each agency.socials as s}
      <a href={s.url} target="_blank" rel="noopener" class="hover:text-black">{s.label}</a>
    {/each}
  </div>
  <p class="mt-12 text-sm text-neutral-400">© {agency.name}</p>
</section>
