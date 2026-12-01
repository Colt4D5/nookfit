<script lang="ts">
	import Meter from '#lib/components/Meter.svelte';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<svelte:head>
	<title>Classify a chapter | NookFit</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="section" style:--section-space="var(--space-2xl)">
	<div class="wrap" data-width="narrow">
		<header class="section-header">
			<span class="badge" data-variant="muted">Early preview</span>
			<h1>Find your nook</h1>
			<p class="lede">
				A test of upcoming functionality. Add a chapter and NookFit suggests a genre and subgenre.
			</p>
		</header>

		<div class="stack" style:--stack-gap="var(--space-l)">
			<form class="stack" action="?/classify" method="POST" style:--stack-gap="var(--space-m)">
				<div class="field">
					<label for="title">Title</label>
					<input type="text" name="title" id="title" value={form?.title ?? ''} />
				</div>
				<div class="field">
					<label for="story">Story</label>
					<textarea
						name="story"
						id="story"
						value={typeof form?.story === 'string' ? form.story : ''}
					></textarea>
				</div>
				<div class="field">
					<label for="summary">Brief summary</label>
					<input type="text" name="summary" id="summary" value={form?.summary ?? ''} />
				</div>
				<div>
					<button class="button" data-size="lg" formaction="?/classify">Find your Nook</button>
				</div>
			</form>

			{#if form?.success}
				<article class="card" aria-labelledby="result-title">
					<h2 id="result-title">Successfully classified your story!</h2>
					<Meter
						label="Genre"
						choice={form.classification.genre.choice}
						confidence={form.classification.genre.confidence}
					/>
					<Meter
						label="Subgenre"
						choice={form.classification.subgenre.choice}
						confidence={form.classification.subgenre.confidence}
					/>
					<p><strong>Title:</strong> {form.title}</p>
					<p><strong>Story:</strong> {form.story}</p>
					<p><strong>Summary:</strong> {form.summary}</p>
				</article>
			{/if}
		</div>
	</div>
</section>
