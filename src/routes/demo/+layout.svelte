<script lang="ts">
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<div class="section" style:--section-space="var(--space-xl)">
	<div class="wrap stack" data-width="narrow">
		{@render children()}
	</div>
</div>
