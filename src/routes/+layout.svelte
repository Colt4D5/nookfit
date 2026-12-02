<script lang="ts">
	// Keep the stylesheet first so its @layer order is declared before any component styles
	import '#lib/assets/styles/app.css';
	import favicon from '#lib/assets/favicon.svg';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<SiteHeader user={data.user} />
<main id="main">
	{@render children()}
</main>
<SiteFooter />
