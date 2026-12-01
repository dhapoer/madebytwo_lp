<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { t, waHref } from '$lib/content';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<a class="brand" href="#top">二人共同 Made by two</a>
	<nav>
		<a href="#work">{t.nav.work}</a>
		<a href="#packages">{t.nav.packages}</a>
		<a href="#how">{t.nav.how}</a>
	</nav>
	<a class="talk" href={waHref(t.whatsappMessage)} target="_blank" rel="noopener">{t.talk}</a>
</header>

{@render children()}

<style>
	header {
		position: fixed;
		inset: 0 0 auto;
		z-index: 20;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		padding: 1.1rem clamp(1.2rem, 5vw, 4rem);
		background: color-mix(in oklab, var(--paper) 80%, transparent);
		backdrop-filter: blur(8px);
		font-size: 0.85rem;
	}
	.brand { font-weight: 600; text-decoration: none; }
	nav { display: flex; gap: 2.2rem; text-transform: uppercase; letter-spacing: 0.02em; }
	nav a { text-decoration: underline 2px transparent; text-underline-offset: 6px; }
	nav a:hover { text-decoration-color: var(--o); }
	.talk {
		justify-self: end;
		font-weight: 700;
		text-transform: uppercase;
		text-decoration: none;
		border-bottom: 3px solid var(--o);
		padding-bottom: 2px;
	}
	.talk:hover { border-bottom-color: var(--ink); }
	@media (max-width: 760px) {
		nav { display: none; }
		header { grid-template-columns: 1fr auto; }
	}
</style>
