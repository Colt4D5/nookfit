<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';
	import type { User } from 'better-auth';

	type Theme = 'light' | 'dark';

	let { user = null }: { user?: User | null } = $props();

	const storageKey = 'nookfit-theme';
	let theme = $state<Theme>('light');

	const home = resolve('/');
	const links = [
		{ href: `${home}#features`, label: 'Features' },
		{ href: `${home}#how-it-works`, label: 'How it works' },
		{ href: `${home}#compare`, label: 'Compare' },
		{ href: `${home}#faq`, label: 'FAQ' }
	];

	function applyTheme(nextTheme: Theme, persist = true) {
		theme = nextTheme;
		document.documentElement.dataset.theme = nextTheme;

		if (persist) {
			try {
				localStorage.setItem(storageKey, nextTheme);
			} catch {
				// Theme state still works for this page if storage is unavailable.
			}
		}
	}

	onMount(() => {
		const savedTheme = (() => {
			try {
				return localStorage.getItem(storageKey);
			} catch {
				return null;
			}
		})();

		const initialTheme =
			savedTheme === 'light' || savedTheme === 'dark'
				? savedTheme
				: document.documentElement.dataset.theme === 'dark'
					? 'dark'
					: 'light';

		applyTheme(initialTheme, false);

		const systemTheme = matchMedia('(prefers-color-scheme: dark)');
		const followSystemTheme = (event: MediaQueryListEvent) => {
			let hasSavedTheme = false;

			try {
				hasSavedTheme = localStorage.getItem(storageKey) !== null;
			} catch {
				hasSavedTheme = false;
			}

			if (!hasSavedTheme) {
				applyTheme(event.matches ? 'dark' : 'light', false);
			}
		};

		systemTheme.addEventListener('change', followSystemTheme);
		return () => systemTheme.removeEventListener('change', followSystemTheme);
	});

	function toggleTheme() {
		applyTheme(theme === 'dark' ? 'light' : 'dark');
	}
</script>

<header class="site-header" data-tone="dark">
	<div class="wrap bar" data-authenticated={user ? '' : undefined}>
		<Logo />
		{#if !user}
			<nav aria-label="Primary">
				<ul class="list-reset">
					{#each links as link (link.href)}
						<li><a href={link.href}>{link.label}</a></li>
					{/each}
				</ul>
			</nav>
		{/if}
		<button
			class="theme-toggle"
			type="button"
			aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
			aria-pressed={theme === 'dark'}
			onclick={toggleTheme}
		>
			<Icon name={theme === 'dark' ? 'sun' : 'moon'} />
		</button>
		<a class="button" data-variant="primary" data-size="sm" href={resolve(user ? '/dashboard' : '/login')}>
			{user ? 'Dashboard' : 'Log in'}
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

			.theme-toggle {
				display: inline grid;
				place-items: center;
				flex: 0 0 auto;
				inline-size: 2.5rem;
				block-size: 2.5rem;
				border: var(--border-width) solid var(--night-border);
				border-radius: var(--radius-pill);
				background: transparent;
				color: var(--ink-muted);
				cursor: pointer;

				&:hover {
					border-color: color-mix(in oklab, var(--night-border), var(--ink) 20%);
					color: var(--ink);
				}

				&:focus-visible {
					outline: 3px solid var(--focus-ring);
					outline-offset: 2px;
				}

				:global(.icon) {
					inline-size: 1.125rem;
					block-size: 1.125rem;
				}
			}

			[data-authenticated] .theme-toggle {
				margin-inline-start: auto;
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
