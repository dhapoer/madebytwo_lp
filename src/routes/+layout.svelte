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
	class="fixed top-4 right-4 z-50 rounded-full border border-white/40 bg-black/30 px-4 py-1.5 text-sm font-medium text-white backdrop-blur hover:bg-black/50"
	aria-label="Switch language"
>
	{other.langLabel}
</button>

{@render children()}
