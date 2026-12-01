<script lang="ts">
	import Meter from './Meter.svelte';
</script>

<figure class="preview" data-tone="dark">
	<div class="chrome" aria-hidden="true">
		<span class="dots"><i></i><i></i><i></i></span>
		<span class="address">nookfit.app/classify</span>
	</div>
	<div class="body">
		<div class="chapter">
			<p class="eyebrow">Chapter 1</p>
			<p class="title">The Lantern Keeper of Alder Street</p>
			<p class="excerpt">
				A night-shift librarian discovers the streetlamps are lit by something that remembers her
				name.
			</p>
		</div>
		<div class="results">
			<Meter label="Genre" choice="Fantasy" confidence={0.87} />
			<Meter label="Subgenre" choice="Urban Fantasy" confidence={0.74} />
		</div>
	</div>
	<figcaption>Sample result, for illustration</figcaption>
</figure>

<style>
	@layer components {
		@scope (.preview) {
			:scope {
				overflow: hidden;
				border: var(--border-width) solid var(--border);
				border-radius: var(--radius-l);
				background: var(--surface);
				box-shadow: var(--shadow-l);

				@media (prefers-reduced-motion: no-preference) {
					animation: rise var(--duration-slow) var(--ease-out) both;
				}
			}

			.chrome {
				display: block flex;
				align-items: center;
				gap: var(--space-s);
				padding-block: var(--space-xs);
				padding-inline: var(--space-s);
				border-block-end: var(--border-width) solid var(--border);
				background: color-mix(in oklab, var(--surface), oklch(0% 0 0deg) 18%);
				color: var(--ink-subtle);
				font-size: var(--text-xs);
			}

			.dots {
				display: block flex;
				gap: var(--space-3xs);

				i {
					inline-size: 0.625rem;
					block-size: 0.625rem;
					border-radius: 50%;
					background: oklch(68% 0.2 25deg);

					&:nth-child(2) {
						background: oklch(82% 0.16 85deg);
					}

					&:nth-child(3) {
						background: oklch(72% 0.19 150deg);
					}
				}
			}

			.body {
				display: block grid;
				gap: var(--space-m);
				padding: var(--space-m);
			}

			.chapter {
				display: block grid;
				gap: var(--space-3xs);
			}

			.eyebrow {
				color: var(--brand-text);
				font-size: var(--text-xs);
				font-weight: 700;
				letter-spacing: var(--tracking-caps);
				text-transform: uppercase;
			}

			.title {
				font-family: var(--font-display);
				font-size: var(--text-lg);
				font-weight: 700;
				line-height: var(--leading-tight);
				text-wrap: balance;
			}

			.excerpt {
				padding-inline-start: var(--space-s);
				border-inline-start: 2px solid var(--brand);
				color: var(--ink-muted);
				font-size: var(--text-sm);
				font-style: italic;
			}

			.results {
				display: block grid;
				gap: var(--space-s);
				padding: var(--space-s);
				border-radius: var(--radius-m);
				background: color-mix(in oklab, var(--surface), oklch(0% 0 0deg) 18%);
			}

			figcaption {
				padding-block: var(--space-2xs);
				padding-inline: var(--space-m);
				border-block-start: var(--border-width) solid var(--border);
				color: var(--ink-subtle);
				font-size: var(--text-xs);
			}
		}

		@keyframes rise {
			from {
				opacity: 0;
				translate: 0 1.5rem;
			}
		}
	}
</style>
