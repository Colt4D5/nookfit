<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from './Logo.svelte';

	const home = resolve('/');
	const year = new Date().getFullYear();
	const columns = [
		{
			title: 'Product',
			links: [
				{ href: `${home}#features`, label: 'Features' },
				{ href: `${home}#how-it-works`, label: 'How it works' },
				{ href: `${home}#compare`, label: 'Compare' },
				{ href: `${home}#faq`, label: 'FAQ' }
			]
		},
		{
			title: 'Try it',
			links: [
				{ href: resolve('/login'), label: 'Log in or register' },
				{ href: resolve('/classify'), label: 'Chapter classifier (early preview)' }
			]
		}
	];
</script>

<footer class="site-footer" data-tone="dark">
	<div class="wrap">
		<div class="columns">
			<div class="about">
				<Logo />
				<p>
					Find the right shelf for your book. Genre and subgenre classification for indie authors.
				</p>
			</div>
			{#each columns as column (column.title)}
				<nav aria-label={column.title}>
					<h4>{column.title}</h4>
					<ul class="list-reset">
						{#each column.links as link (link.href)}
							<li><a href={link.href}>{link.label}</a></li>
						{/each}
					</ul>
				</nav>
			{/each}
		</div>
		<div class="legal">
			<p>&copy; {year} NookFit. Built for indie authors.</p>
			<p>Classifications are AI-generated suggestions. Results may vary.</p>
		</div>
	</div>
</footer>

<style>
	@layer components {
		@scope (.site-footer) {
			:scope {
				container-type: inline-size;
				padding-block: var(--space-2xl) var(--space-m);
			}

			.columns {
				display: block grid;
				grid-template-columns: minmax(0, 2fr) repeat(2, minmax(0, 1fr));
				gap: var(--space-xl);

				@container (width <= 40em) {
					grid-template-columns: minmax(0, 1fr);
					gap: var(--space-l);
				}
			}

			.about {
				display: block grid;
				align-content: start;
				justify-items: start;
				gap: var(--space-s);
				max-inline-size: 32ch;
				color: var(--ink-muted);
				font-size: var(--text-sm);
			}

			h4 {
				margin-block-end: var(--space-s);
				color: var(--ink-subtle);
				font-size: var(--text-xs);
				letter-spacing: var(--tracking-caps);
				text-transform: uppercase;
			}

			nav ul {
				display: block grid;
				gap: var(--space-xs);
			}

			nav a {
				color: var(--ink-muted);
				font-size: var(--text-sm);
				text-decoration: none;

				&:hover {
					color: var(--ink);
				}
			}

			.legal {
				display: block flex;
				flex-wrap: wrap;
				justify-content: space-between;
				gap: var(--space-xs);
				margin-block-start: var(--space-xl);
				padding-block-start: var(--space-m);
				border-block-start: var(--border-width) solid var(--border);
				color: var(--ink-subtle);
				font-size: var(--text-xs);
			}
		}
	}
</style>
