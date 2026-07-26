<script lang="ts">
  import { content } from '$lib/content';
  const { about } = content;
</script>

<section id="about" class="mx-auto max-w-3xl px-6 py-24 text-center">
  <h2 class="text-3xl font-semibold">{about.heading}</h2>
  <p class="mt-6 text-lg leading-relaxed text-neutral-600">{about.body}</p>
</section>
