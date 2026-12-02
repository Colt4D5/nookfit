<script lang="ts">
	import { enhance } from '$app/forms';
	import Icon from '#lib/components/Icon.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const metrics = [
		{ label: 'Active projects', value: '4', detail: '+1 this month', icon: 'folder' as const },
		{ label: 'Chapters reviewed', value: '18', detail: '72% of this month', icon: 'book-open' as const },
		{ label: 'Average confidence', value: '86%', detail: '+4% from last month', icon: 'target' as const }
	];

	const projects = [
		{ title: 'The Lantern District', genre: 'Fantasy', status: 'In review', chapters: 8 },
		{ title: 'Borrowed Tide', genre: 'Romance', status: 'Draft', chapters: 5 },
		{ title: 'Northbound', genre: 'Adventure', status: 'Ready', chapters: 12 },
		{ title: 'Signal Loss', genre: 'Mystery', status: 'In review', chapters: 3 }
	];

	const genreData = [
		{ label: 'Fantasy', value: 38 },
		{ label: 'Mystery', value: 27 },
		{ label: 'Romance', value: 21 },
		{ label: 'Adventure', value: 14 }
	];
</script>

<svelte:head>
	<title>Dashboard - NookFit</title>
</svelte:head>

<section class="dashboard wrap" aria-labelledby="dashboard-title">
	<div class="dashboard-heading">
		<div>
			<p class="eyebrow">NookFit dashboard</p>
			<h1 id="dashboard-title">Welcome, {data.user.firstName}</h1>
		</div>
		<div class="dashboard-actions">
			<a class="button" data-variant="outline" href="/classify">
				Try classifier
				<Icon name="arrow-right" />
			</a>
			<form method="post" action="?/signOut" use:enhance>
				<button class="button" data-variant="link" type="submit">Sign out</button>
			</form>
		</div>
	</div>

	<div class="metric-grid">
		{#each metrics as metric (metric.label)}
			<article class="metric-card">
				<div class="metric-icon"><Icon name={metric.icon} /></div>
				<p>{metric.label}</p>
				<strong>{metric.value}</strong>
				<span>{metric.detail}</span>
			</article>
		{/each}
	</div>

	<div class="dashboard-grid">
		<article class="dashboard-card">
			<div class="card-heading">
				<div>
					<p class="eyebrow">Classification mix</p>
					<h2>Genre distribution</h2>
				</div>
				<span class="period">Last 30 days</span>
			</div>
			<div class="chart-layout">
				<div class="genre-donut" aria-label="Fantasy 38%, Mystery 27%, Romance 21%, Adventure 14%">
					<div>
						<strong>18</strong>
						<span>chapters</span>
					</div>
				</div>
				<ul class="chart-legend">
					{#each genreData as genre, index (genre.label)}
						<li>
							<span class={`legend-dot data-${index}`}></span>
							<span>{genre.label}</span>
							<strong>{genre.value}%</strong>
						</li>
					{/each}
				</ul>
			</div>
		</article>

		<article class="dashboard-card">
			<div class="card-heading">
				<div>
					<p class="eyebrow">Monthly volume</p>
					<h2>Classification activity</h2>
				</div>
				<span class="period">4 months</span>
			</div>
			<div class="bar-chart" aria-label="Monthly classification activity chart">
				<div class="bar" style:--bar-height="42%"><span>Sep</span></div>
				<div class="bar" style:--bar-height="58%"><span>Oct</span></div>
				<div class="bar" style:--bar-height="71%"><span>Nov</span></div>
				<div class="bar" style:--bar-height="88%"><span>Dec</span></div>
			</div>
		</article>
	</div>

	<article class="dashboard-card projects-card">
		<div class="card-heading">
			<div>
				<p class="eyebrow">Library</p>
				<h2>Recent projects</h2>
			</div>
			<button class="button" data-variant="link" type="button" disabled>View all</button>
		</div>
		<div class="project-list">
			{#each projects as project (project.title)}
				<div class="project-row">
					<div class="project-cover"><Icon name="book-open" /></div>
					<div class="project-name">
						<strong>{project.title}</strong>
						<span>{project.genre} · {project.chapters} chapters</span>
					</div>
					<span class="project-status">{project.status}</span>
				</div>
			{/each}
		</div>
	</article>
</section>
