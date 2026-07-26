<script lang="ts">
  import { content } from '$lib/content';
  const { pricing } = content;
</script>

<section id="pricing" class="bg-neutral-50 px-6 py-24">
  <div class="mx-auto max-w-5xl">
    <h2 class="text-center text-3xl font-semibold">Pricing</h2>
    <div class="mt-12 grid gap-8 sm:grid-cols-3">
      {#each pricing as tier}
        <div class="flex flex-col rounded-2xl bg-white p-8 shadow-sm">
          <h3 class="text-xl font-medium">{tier.name}</h3>
          <p class="mt-2 text-2xl font-bold">{tier.price}</p>
          <ul class="mt-6 space-y-2 text-neutral-600">
            {#each tier.features as f}
              <li>• {f}</li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>
