<script lang="ts">
	let {
		label,
		choice,
		confidence
	}: {
		label: string;
		choice: string;
		/** A value between 0 and 1 */
		confidence: number;
	} = $props();

	const percent = $derived(Math.round(confidence * 100));
</script>

<div
	class="meter"
	style:--value={confidence}
	role="meter"
	aria-label="{label} confidence"
	aria-valuemin={0}
	aria-valuemax={100}
	aria-valuenow={percent}
	aria-valuetext="{choice}, {percent}% confidence"
>
	<div class="head">
		<span>{label}: <strong>{choice}</strong></span>
		<span class="pct">{percent}%</span>
	</div>
	<div class="track"><div class="fill"></div></div>
</div>
