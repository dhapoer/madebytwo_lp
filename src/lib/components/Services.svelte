<script lang="ts">
  import { content } from '$lib/content';
  const { services } = content;
</script>

<section id="services" class="bg-neutral-50 px-6 py-24">
  <div class="mx-auto max-w-5xl">
    <h2 class="text-center text-3xl font-semibold">What we shoot</h2>
    <div class="mt-12 grid gap-8 sm:grid-cols-3">
      {#each services as s}
        <div class="rounded-2xl bg-white p-8 shadow-sm">
          <h3 class="text-xl font-medium">{s.title}</h3>
          <p class="mt-3 text-neutral-600">{s.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
