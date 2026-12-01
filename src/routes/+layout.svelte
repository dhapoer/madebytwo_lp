<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { getLang, langPath } from '$lib/lang';
	import { copy, waHref } from '$lib/content';

	let { children } = $props();
	const lang = $derived(getLang());
	const t = $derived(copy[lang]);
	const otherLang = $derived(lang === 'id' ? 'en' : 'id');
	// Prerendered HTML already has the right lang; this keeps it right after client-side navigation.
	$effect(() => {
		document.documentElement.lang = lang;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header>
	<a class="brand" href="#top"><span class="cjk">二人共同</span> Made by two</a>
	<nav>
		<a href="#work">{t.nav.work}</a>
		<a href="#packages">{t.nav.packages}</a>
		<a href="#how">{t.nav.how}</a>
	</nav>
	<div class="end">
		<a class="lang" href={langPath(otherLang)} hreflang={otherLang} lang={otherLang} aria-label={copy[otherLang].langName}>{copy[otherLang].langLabel}</a>
		<a class="talk" href={waHref(t.whatsappMessage)} target="_blank" rel="noopener">{t.talk}</a>
	</div>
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
	.end { justify-self: end; display: flex; align-items: center; gap: 1.2rem; }
	.lang {
		font-weight: 600;
		text-decoration: none;
		border: 1px solid var(--line);
		border-radius: 999px;
		padding: 0.15rem 0.7rem;
	}
	.lang:hover { border-color: var(--o); }
	.talk {
		font-weight: 700;
		text-transform: uppercase;
		text-decoration: none;
		border-bottom: 3px solid var(--o);
		padding-bottom: 2px;
	}
	.talk:hover { border-bottom-color: var(--ink); }
	@media (max-width: 359px) {
		.cjk { display: none; }
	}
	@media (max-width: 760px) {
		nav { display: none; }
		header { grid-template-columns: 1fr auto; }
	}
</style>
