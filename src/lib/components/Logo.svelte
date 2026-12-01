<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from './Icon.svelte';
</script>

<a class="logo" href={resolve('/')}>
	<span class="glyph"><Icon name="book-open" /></span>
	NookFit
</a>

<style>
	@layer components {
		@scope (.logo) {
			:scope {
				display: inline flex;
				align-items: center;
				gap: var(--space-2xs);
				color: var(--ink);
				font-size: var(--text-md);
				font-weight: 700;
				letter-spacing: -0.01em;
				text-decoration: none;
			}

			.glyph {
				display: inline grid;
				place-items: center;
				inline-size: 2rem;
				block-size: 2rem;
				border-radius: var(--radius-s);
				background: linear-gradient(135deg, var(--brand), var(--brand-strong));
				color: var(--on-brand);
			}
		}
	}
</style>
