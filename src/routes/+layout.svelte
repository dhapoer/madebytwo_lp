<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { langState, toggleLang } from '$lib/lang.svelte';
	import { copy } from '$lib/content';

	let { children } = $props();
	const other = $derived(langState.current === 'id' ? copy.en : copy.id);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<button
	onclick={toggleLang}
	class="fixed top-5 right-5 z-50 rounded-full border border-ink-50/20 bg-ground-950/40 px-4 py-1.5 text-sm font-medium tracking-wide text-ink-50 backdrop-blur-md transition-colors hover:border-clay-300/60 hover:text-clay-300"
	aria-label="Switch language"
>
	{other.langLabel}
</button>

{@render children()}
