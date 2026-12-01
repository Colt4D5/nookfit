<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from './Logo.svelte';

	const home = resolve('/');
	const links = [
		{ href: `${home}#features`, label: 'Features' },
		{ href: `${home}#how-it-works`, label: 'How it works' },
		{ href: `${home}#compare`, label: 'Compare' },
		{ href: `${home}#faq`, label: 'FAQ' }
	];
</script>

<header class="site-header" data-tone="dark">
	<div class="wrap bar">
		<Logo />
		<nav aria-label="Primary">
			<ul class="list-reset">
				{#each links as link (link.href)}
					<li><a href={link.href}>{link.label}</a></li>
				{/each}
			</ul>
		</nav>
		<a class="button" data-variant="primary" data-size="sm" href={resolve('/classify')}>
			Try the classifier
		</a>
	</div>
</header>

<style>
	@layer components {
		@scope (.site-header) {
			:scope {
				position: sticky;
				inset-block-start: 0;
				z-index: var(--z-header);
				container-type: inline-size;
				border-block-end: var(--border-width) solid var(--border);
				background: color-mix(in oklab, var(--night), transparent 8%);
				backdrop-filter: blur(0.75rem);
			}

			.bar {
				display: block flex;
				align-items: center;
				gap: var(--space-m);
				min-block-size: var(--header-height);
			}

			nav {
				margin-inline-start: auto;

				@container (width <= 48em) {
					display: none;
				}
			}

			ul {
				display: block flex;
				gap: var(--space-m);
			}

			nav a {
				color: var(--ink-muted);
				font-size: var(--text-sm);
				font-weight: 550;
				text-decoration: none;

				&:hover {
					color: var(--ink);
				}
			}

			/* Keep the call to action at the end when the nav is hidden */
			.button {
				@container (width <= 48em) {
					margin-inline-start: auto;
				}
			}
		}
	}
</style>
