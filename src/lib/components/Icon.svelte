<script lang="ts" module>
	export type IconName =
		| 'activity'
		| 'arrow-right'
		| 'book-open'
		| 'check'
		| 'clock'
		| 'copy'
		| 'eye'
		| 'eye-off'
		| 'folder'
		| 'layers'
		| 'library'
		| 'minus'
		| 'search'
		| 'moon'
		| 'target'
		| 'trending-up'
		| 'sun'
		| 'x';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SVGAttributes } from 'svelte/elements';

	let { name, ...rest }: { name: IconName } & SVGAttributes<SVGSVGElement> = $props();

	const icons: Record<IconName, Snippet> = {
		activity,
		'arrow-right': arrowRight,
		'book-open': bookOpen,
		check,
		clock,
		copy,
		eye,
		'eye-off': eyeOff,
		folder,
		layers,
		library,
		minus,
		search,
		moon,
		target,
		'trending-up': trendingUp,
		sun,
		x
	};
</script>

<!-- Stroke icons on a 24x24 grid, Lucide-style geometry -->
{#snippet activity()}
	<path
		d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
	/>
{/snippet}
{#snippet arrowRight()}
	<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
{/snippet}
{#snippet bookOpen()}
	<path d="M12 7v14" />
	<path
		d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
	/>
{/snippet}
{#snippet check()}
	<path d="M20 6 9 17l-5-5" />
{/snippet}
{#snippet clock()}
	<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
{/snippet}
{#snippet copy()}
	<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
	<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
{/snippet}
{#snippet eye()}
	<path
		d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
	/>
	<circle cx="12" cy="12" r="3" />
{/snippet}
{#snippet eyeOff()}
	<path
		d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"
	/>
	<path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
	<path
		d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"
	/>
	<path d="m2 2 20 20" />
{/snippet}
{#snippet folder()}
	<path
		d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"
	/>
{/snippet}
{#snippet layers()}
	<path
		d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"
	/>
	<path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
	<path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
{/snippet}
{#snippet library()}
	<path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" />
{/snippet}
{#snippet minus()}
	<path d="M5 12h14" />
{/snippet}
{#snippet search()}
	<circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
{/snippet}
{#snippet moon()}
	<path d="M20.985 12.486A9 9 0 1 1 11.514 3.015 7 7 0 0 0 20.985 12.486Z" />
{/snippet}
{#snippet target()}
	<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
{/snippet}
{#snippet trendingUp()}
	<path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" />
{/snippet}
{#snippet sun()}
	<circle cx="12" cy="12" r="4" />
	<path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.42 1.42" />
	<path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" />
	<path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
{/snippet}
{#snippet x()}
	<path d="M18 6 6 18" /><path d="m6 6 12 12" />
{/snippet}

<svg
	class="icon"
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	{...rest}
>
	{@render icons[name]()}
</svg>
