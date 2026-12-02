<script lang="ts">
	import { resolve } from '$app/paths';
	import { CLASSIFICATIONS } from '#lib/utils/genres.ts';
	import Icon, { type IconName } from '#lib/components/Icon.svelte';
	import ClassificationPreview from '#lib/components/ClassificationPreview.svelte';
	import type { PageProps } from './$types';

	type MarkState = 'yes' | 'no' | 'partial' | 'soon';

	let { data }: PageProps = $props();
	let accountHref = $derived(resolve(data.user ? '/dashboard' : '/login'));
	const list = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });

	const genres = Object.entries(CLASSIFICATIONS.genres).map(([key, { name }]) => ({
		name,
		subgenre: Object.values(CLASSIFICATIONS.subgenres).find(({ genre }) => genre === key)?.name
	}));

	const problems: {
		icon: IconName;
		accent: 'danger' | 'warning' | 'info';
		title: string;
		body: string;
		result: string;
	}[] = [
		{
			icon: 'search',
			accent: 'danger',
			title: "You're guessing at your genre",
			body: "You picked the genre that felt right. But your story may read differently than you imagined, and readers shop by what a book actually delivers.",
			result: "The result: your book is invisible to the readers who'd love it."
		},
		{
			icon: 'copy',
			accent: 'warning',
			title: "You're copying a bestseller's categories",
			body: "You borrowed the categories of a book you admire. But it's a different story, and a crowded shelf can bury a good book that doesn't truly belong there.",
			result: 'The result: you compete where your book was never going to fit.'
		},
		{
			icon: 'clock',
			accent: 'info',
			title: 'You find out too late',
			body: 'Only after you publish do reviews reveal that your book reads differently than you intended. By then, the wrong readers have already weighed in.',
			result: "The result: mismatched expectations you can't take back."
		}
	];

	const available = [
		'A primary genre and subgenre for every chapter you submit',
		'A confidence score alongside each answer',
		'Answers drawn from a known list, so results always map to a real shelf'
	];

	const roadmap: { icon: IconName; title: string; body: string }[] = [
		{
			icon: 'layers',
			title: 'Chapter-by-chapter uploads',
			body: 'Build up a book one chapter at a time and watch its genre signals change as the manuscript grows.'
		},
		{
			icon: 'book-open',
			title: 'Book-level classification',
			body: 'Roll your chapter results up into one refined, book-wide genre and subgenre recommendation.'
		},
		{
			icon: 'library',
			title: 'Platform-ready categories',
			body: 'Map your results to Amazon KDP categories and other self-publishing platforms.'
		},
		{
			icon: 'activity',
			title: 'Plot and structure charts',
			body: 'See your plotlines and story structure at a glance before you publish or submit to an agent.'
		},
		{
			icon: 'trending-up',
			title: 'Arcs, pacing, and mood',
			body: 'Chart character arcs, pacing and flow, and mood and tone to plot and polish with confidence.'
		},
		{
			icon: 'folder',
			title: 'Saved projects',
			body: 'Keep your books, chapters, and analysis history together in your account.'
		}
	];

	const gutFeel = [
		'Reflects how you remember the story, not what is on the page',
		'No second opinion before you commit to a shelf',
		"Easy to copy categories that don't fit your book",
		'You alone interpret what your book is'
	];

	const nookfit = [
		{ lead: 'Reads your chapter', rest: '(title, text, and summary together), not just a blurb' },
		{ lead: 'Shows its confidence', rest: 'so you can see how strongly the story signals each answer' },
		{ lead: 'Answers from a known list', rest: 'so there are no made-up categories to translate' },
		{ lead: 'Built to grow', rest: 'with book-level results, KDP-ready categories, and charts planned' }
	];

	const steps = [
		{
			title: 'Add a chapter',
			body: "Enter the chapter's title, its text, and a brief summary. No setup, no accounts to connect."
		},
		{
			title: 'Get your classification',
			body: 'NookFit answers constrained multiple-choice questions to pick a genre and subgenre, with a confidence score for each.'
		},
		{
			title: 'Refine as you write',
			body: 'Coming soon: add chapters one at a time and watch the book-level picture sharpen.'
		}
	];

	const stats = [
		{ value: '2', label: 'Levels of classification', hint: 'Genre and subgenre' },
		{ value: '3', label: 'Fields to fill in', hint: 'Title, story, and summary' },
		{
			value: String(genres.length),
			label: 'Genres supported',
			hint: 'Each with a matching subgenre'
		},
		{ value: '1', label: 'Chapter at a time', hint: 'Whole-book analysis is on the way' }
	];

	const markLabel: Record<MarkState, string> = {
		yes: 'Yes',
		no: 'No',
		partial: 'Limited',
		soon: 'Coming soon'
	};

	const markIcon: Record<Exclude<MarkState, 'soon'>, IconName> = {
		yes: 'check',
		no: 'x',
		partial: 'minus'
	};

	const comparison: {
		feature: string;
		nookfit: MarkState;
		gut: MarkState;
		bestseller: MarkState;
	}[] = [
		{ feature: 'Based on your actual text', nookfit: 'yes', gut: 'no', bestseller: 'no' },
		{ feature: 'Confidence score for each answer', nookfit: 'yes', gut: 'no', bestseller: 'no' },
		{ feature: 'Answers from a known genre list', nookfit: 'yes', gut: 'no', bestseller: 'yes' },
		{ feature: 'Genre and subgenre in one pass', nookfit: 'yes', gut: 'partial', bestseller: 'partial' },
		{ feature: 'Chapter-by-chapter analysis', nookfit: 'soon', gut: 'no', bestseller: 'no' },
		{ feature: 'Book-level recommendation', nookfit: 'soon', gut: 'partial', bestseller: 'no' },
		{ feature: 'Platform-ready categories', nookfit: 'soon', gut: 'no', bestseller: 'yes' },
		{ feature: 'Plot, arc, and pacing charts', nookfit: 'soon', gut: 'no', bestseller: 'no' }
	];

	const faqs = [
		{
			question: 'What does NookFit do today?',
			answer:
				"You submit a chapter's title, text, and a brief summary. NookFit returns a primary genre and subgenre, each with a confidence score, so you can see where the story fits."
		},
		{
			question: 'How does the classification work?',
			answer:
				'Classification runs through the TypeSafe SDK using constrained multiple-choice questions, so every result maps to a known genre and subgenre rather than a free-form guess.'
		},
		{
			question: 'Do I need to upload my whole manuscript?',
			answer:
				'No. Today you classify one chapter at a time. Chapter-by-chapter uploads and book-level classification are planned, so you can build up the full picture of your book.'
		},
		{
			question: 'Which genres does it support?',
			answer: `NookFit currently classifies into ${list.format(genres.map(({ name }) => name))}. Each genre has a matching subgenre: ${list.format(genres.flatMap(({ subgenre }) => subgenre ?? []))}.`
		},
		{
			question: 'Will it tell me which Amazon KDP categories to use?',
			answer:
				'Not yet. Mapping results to Amazon KDP categories and other self-publishing platforms is planned. For now, NookFit gives you a refined genre and subgenre to guide your choices.'
		},
		{
			question: 'How reliable is the result?',
			answer:
				'The classifier is an early test of upcoming functionality. Treat each result as a second opinion backed by a confidence score, not a verdict.'
		}
	];
</script>

<svelte:head>
	<title>NookFit: Find the right shelf for your book</title>
	<meta
		name="description"
		content="NookFit analyzes what you actually wrote and tells indie authors which genre and subgenre their book belongs in, so you can publish on the right shelf."
	/>
	<meta property="og:title" content="NookFit: Find the right shelf for your book" />
	<meta
		property="og:description"
		content="Genre and subgenre classification for indie authors, based on what you actually wrote."
	/>
</svelte:head>

{#snippet mark(state: MarkState)}
	{#if state === 'soon'}
		<span class="badge" data-variant="muted">Soon</span>
		<span class="visually-hidden">{markLabel.soon}</span>
	{:else}
		<span class="mark" data-state={state}>
			<Icon name={markIcon[state]} />
			<span class="visually-hidden">{markLabel[state]}</span>
		</span>
	{/if}
{/snippet}

<!-- Hero -->
<section
	class="section"
	data-tone="dark"
	data-glow
	style:--section-space="var(--space-2xl)"
	aria-labelledby="hero-title"
>
	<div class="wrap split" style:--split-columns="minmax(0, 1.1fr) minmax(0, 0.9fr)">
		<div class="stack" style:--stack-gap="var(--space-m)">
			<p class="badge">Genre intelligence for indie authors</p>
			<h1 id="hero-title">
				Your book has a shelf. <span class="accent">Stop guessing which one.</span>
			</h1>
			<p class="lede">
				Indie authors guess their genre, copy a bestseller's categories, or find out too late that
				their book reads differently than they intended. NookFit analyzes what you actually wrote
				and <strong>tells you where it fits</strong>.
			</p>
			<div class="cluster">
				<a class="button" data-size="lg" href={accountHref}>
					{data.user ? 'Open dashboard' : 'Get started'} <Icon name="arrow-right" />
				</a>
				<a class="button" data-variant="outline" data-size="lg" href="#how-it-works">
					See how it works
				</a>
			</div>
			<p class="fine-print">
				Chapter classification available now <span aria-hidden="true">&middot;</span> More tools on
				the way
			</p>
		</div>
		<ClassificationPreview />
	</div>
</section>

<!-- Problem -->
<section class="section" aria-labelledby="problem-title">
	<div class="wrap">
		<header class="section-header">
			<h2 id="problem-title">Your book deserves the right shelf, not a guess.</h2>
			<p class="lede">
				Readers shop by genre. When a book lands on the wrong shelf, the readers who would love it
				never see it.
			</p>
			<p class="muted"><em>Here's what usually goes wrong:</em></p>
		</header>
		<div class="stack" style:--stack-gap="var(--space-xl)">
			<div class="grid" style:--grid-min="18rem">
				{#each problems as problem (problem.title)}
					<article class="card" data-accent={problem.accent}>
						<span class="icon-box"><Icon name={problem.icon} /></span>
						<h3>{problem.title}</h3>
						<p>{problem.body}</p>
						<p class="result">{problem.result}</p>
					</article>
				{/each}
			</div>
			<div class="cluster" data-align="center">
				<p class="callout" data-tone="dark">
					<Icon name="target" />
					NookFit reads what you wrote and tells you where it fits.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Features -->
<section class="section" id="features" data-tone="alt" aria-labelledby="features-title">
	<div class="wrap">
		<header class="section-header">
			<p class="badge">What you get</p>
			<h2 id="features-title">Everything you need to place, polish, and publish.</h2>
			<p class="lede">
				Start with chapter classification today. Charts, saved projects, and platform-ready
				categories are on the way.
			</p>
		</header>
		<div class="stack" style:--stack-gap="var(--space-xl)">
			<div class="panel" data-tone="dark">
				<div class="split">
					<div class="stack" style:--stack-gap="var(--space-m)">
						<span class="badge" data-variant="success">
							<Icon name="check" /> Available now
						</span>
						<h3>Chapter classification</h3>
						<p class="lede">
							Submit a chapter and get a refined genre and subgenre back, so you know exactly how to
							categorize your book when you publish.
						</p>
						<ul class="checklist">
							{#each available as item (item)}
								<li><Icon name="check" /><span>{item}</span></li>
							{/each}
						</ul>
						<div>
							<a class="button" data-variant="link" href={accountHref}>
								{data.user ? 'Open dashboard' : 'Create your account'} <Icon name="arrow-right" />
							</a>
						</div>
					</div>
					<div class="card">
						<h3>The shelves it can place you on</h3>
						<ul class="rows">
							{#each genres as { name, subgenre } (name)}
								<li>
									<span class="key">{name}</span>
									<span class="value">{subgenre}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</div>

			<div class="divider" role="separator" aria-label="Coming soon"><span>Coming soon</span></div>

			<div class="grid" style:--grid-min="17rem">
				{#each roadmap as item (item.title)}
					<article class="card" data-interactive>
						<span class="icon-box"><Icon name={item.icon} /></span>
						<h3>{item.title}</h3>
						<p>{item.body}</p>
						<span class="badge" data-variant="muted">Coming soon</span>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- Difference -->
<section class="section" aria-labelledby="difference-title">
	<div class="wrap" data-width="medium">
		<header class="section-header">
			<p class="badge">The NookFit difference</p>
			<h2 id="difference-title">
				Instinct tells you what you hoped to write.
				<span class="accent">NookFit tells you what you wrote.</span>
			</h2>
			<p class="lede">
				Gut feel and borrowed categories are a snapshot of your assumptions. NookFit gives you a
				second opinion grounded in the text itself.
			</p>
		</header>
		<div class="stack" style:--stack-gap="var(--space-l)">
			<div class="grid" style:--grid-min="20rem">
				<article class="card">
					<div class="cluster">
						<h3>Going with your gut</h3>
						<span class="badge" data-variant="muted">The usual way</span>
					</div>
					<p>Fast and free, but it only reflects what you remember and hope.</p>
					<ul class="checklist" data-variant="cross">
						{#each gutFeel as item (item)}
							<li><Icon name="x" /><span>{item}</span></li>
						{/each}
					</ul>
				</article>
				<article class="card" data-tone="dark" data-featured>
					<div class="cluster">
						<h3>NookFit</h3>
						<span class="badge">Reads your text</span>
					</div>
					<p>A refined genre and subgenre, grounded in what you actually wrote.</p>
					<ul class="checklist">
						{#each nookfit as item (item.lead)}
							<li><Icon name="check" /><span><strong>{item.lead}</strong> {item.rest}</span></li>
						{/each}
					</ul>
				</article>
			</div>
			<article class="card" data-accent="warning">
				<h3>"Can't I just pick my own categories?"</h3>
				<p>
					You can, and many authors do. NookFit gives you something to check that choice against: a
					classification based on the text itself, with a confidence score, so you can compare your
					gut with what the story signals before you publish.
				</p>
			</article>
			<div class="cluster" data-align="center">
				<a class="button" data-size="lg" href={accountHref}>
					{data.user ? 'Open dashboard' : 'Get started'} <Icon name="arrow-right" />
				</a>
			</div>
		</div>
	</div>
</section>

<!-- How it works -->
<section class="section" id="how-it-works" data-tone="warm" aria-labelledby="how-title">
	<div class="wrap">
		<header class="section-header">
			<h2 id="how-title">Up and running in minutes.</h2>
			<p class="lede">No manuscript upload and no complicated setup. Paste a chapter and see where it fits.</p>
		</header>
		<ol class="steps">
			{#each steps as step (step.title)}
				<li>
					<h3>{step.title}</h3>
					<p>{step.body}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- At a glance -->
<section class="section" style:--section-space="var(--space-2xl)" aria-label="NookFit at a glance">
	<div class="wrap grid" style:--grid-min="12rem">
		{#each stats as stat (stat.label)}
			<div class="stat">
				<span class="number">{stat.value}</span>
				<span class="label">{stat.label}</span>
				<span class="hint">{stat.hint}</span>
			</div>
		{/each}
	</div>
</section>

<!-- Comparison table -->
<section class="section" id="compare" data-tone="alt" aria-labelledby="compare-title">
	<div class="wrap" data-width="medium">
		<header class="section-header">
			<h2 id="compare-title">How NookFit compares.</h2>
			<p class="lede">See what you get that guesswork and borrowed categories don't offer.</p>
		</header>
		<div class="stack" style:--stack-gap="var(--space-s)">
			<!-- Scrollable regions must be keyboard focusable so narrow screens can reach every column -->
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<div class="table-wrap" role="region" aria-labelledby="compare-title" tabindex="0">
				<table class="compare-table">
					<caption class="visually-hidden">
						NookFit compared with going with your gut and copying a bestseller's categories
					</caption>
					<thead>
						<tr>
							<th scope="col">Feature</th>
							<th scope="col" data-highlight>NookFit</th>
							<th scope="col">Gut feel</th>
							<th scope="col">Copying a bestseller</th>
						</tr>
					</thead>
					<tbody>
						{#each comparison as row (row.feature)}
							<tr>
								<th scope="row">{row.feature}</th>
								<td data-highlight>{@render mark(row.nookfit)}</td>
								<td>{@render mark(row.gut)}</td>
								<td>{@render mark(row.bestseller)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<p class="fine-print">
				<Icon name="minus" /> = limited. &ldquo;Soon&rdquo; = on the roadmap, not available yet.
			</p>
		</div>
	</div>
</section>

<!-- FAQ -->
<section class="section" id="faq" aria-labelledby="faq-title">
	<div class="wrap" data-width="narrow">
		<header class="section-header">
			<h2 id="faq-title">Frequently asked questions</h2>
		</header>
		<div class="faq">
			{#each faqs as faq (faq.question)}
				<details name="faq">
					<summary>{faq.question}</summary>
					<p class="answer">{faq.answer}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<!-- Final call to action -->
<section class="section cta" data-tone="dark" aria-labelledby="cta-title">
	<div
		class="wrap stack"
		data-width="narrow"
		data-align="center"
		style:--stack-gap="var(--space-m)"
	>
		<h2 id="cta-title">Your readers are looking for a shelf. Will they find yours?</h2>
		<p class="lede">
			Every book belongs somewhere. Find out where yours fits before you publish.
		</p>
		<a class="button" data-variant="inverse" data-size="lg" href={accountHref}>
			{data.user ? 'Open dashboard' : 'Create your account'} <Icon name="arrow-right" />
		</a>
		<p class="fine-print">An early preview of chapter classification</p>
	</div>
</section>
