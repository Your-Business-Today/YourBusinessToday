<script lang="ts">
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import type { CallFailureOverview } from '$lib/data/phoneLines/alerts/callFailureSummary';
	import { shortHangUpSeconds } from '$lib/data/phoneLines/alerts/callFailures';

	let { overview }: { overview: CallFailureOverview } = $props();

	const notKnown = 'n/a';
	const tiles = $derived([
		{ label: 'Calls', value: String(overview.calls) },
		{ label: 'Normal', value: String(overview.normal) },
		{ label: 'Failed', value: String(overview.failed) },
		{ label: 'Failure rate', value: overview.failurePercent === null ? notKnown : `${overview.failurePercent}%` },
		{ label: 'Median length (s)', value: overview.medianSeconds === null ? notKnown : String(overview.medianSeconds) },
		{ label: 'Nothing said', value: String(overview.emptyTranscripts) },
		{ label: `Hung up under ${shortHangUpSeconds} s`, value: String(overview.shortHangUps) }
	]);
</script>

<div class="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
	{#each tiles as tile (tile.label)}
		<StatTile label={tile.label} value={tile.value} />
	{/each}
</div>
