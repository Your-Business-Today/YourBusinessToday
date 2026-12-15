<script lang="ts">
	import PipelineCardView from './PipelineCardView.svelte';
	import { wholePoundsOf, type PipelineColumn } from '$lib/legacyArchives/jbb/sales/salesPipeline';

	let { column }: { column: PipelineColumn } = $props();
</script>

<div class="flex flex-col rounded border border-line bg-canvas p-2.5">
	<div class="mb-2 px-0.5" title={column.meaning}>
		<div class="flex items-center justify-between gap-2">
			<p class="text-sm font-semibold text-ink">{column.name} <span class="ml-1 text-ink-subtle">{column.cards.length}</span></p>
			<span class="text-sm font-medium text-ink">{wholePoundsOf(column.total)}</span>
		</div>
		<p class="text-right text-xs text-ink-subtle">{wholePoundsOf(column.weightedTotal)} weighted at {column.weightText}</p>
	</div>
	<div class="flex flex-1 flex-col gap-2">
		{#each column.cards as card (card.leadId)}
			<PipelineCardView {card} />
		{:else}
			<p class="px-0.5 py-1 text-xs text-ink-subtle italic">No leads at this stage.</p>
		{/each}
	</div>
</div>
