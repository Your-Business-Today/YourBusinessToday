<script lang="ts">
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import SummaryPoints from './SummaryPoints.svelte';
	import { summaryPointsOf } from '$lib/data/prospectSummary/prospectSummary';
	import { summaryPromptOf } from '$lib/data/prospectSummary/summaryPrompt';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';

	let { card }: { card: FirmCard } = $props();

	const summaryPoints = $derived(card.summary === null ? [] : summaryPointsOf(card.summary));
	const hasSummary = $derived(card.summary !== null);
	const isResearched = $derived(card.research.every(({ kept }) => kept !== null));
</script>

<div class="flex min-w-0 flex-col gap-3 p-6">
	{#if hasSummary}
		<SummaryPoints points={summaryPoints} />
	{:else if isResearched}
		<p class="text-sm text-ink-subtle">Not summed up yet. A Claude keeps it from the five findings, in the same points as every other firm.</p>
		<div><CopyTextButton text={summaryPromptOf([card])} label="Copy prompt to summarise it" /></div>
	{:else}
		<p class="text-sm text-ink-subtle">Not summed up yet. It is written once all five findings are kept.</p>
	{/if}
</div>
