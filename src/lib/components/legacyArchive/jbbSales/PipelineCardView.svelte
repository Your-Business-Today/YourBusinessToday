<script lang="ts">
	import { daysAtStageTextOf, type PipelineCard } from '$lib/legacyArchives/jbb/sales/pipelineCards';
	import { wholePoundsOf } from '$lib/legacyArchives/jbb/sales/salesPipeline';

	let { card }: { card: PipelineCard } = $props();

	const edgeClasses = $derived(card.needsAttention ? 'bg-negative' : 'bg-line');
	const nextActionClasses = $derived(card.needsAttention ? 'font-medium text-negative' : 'text-ink-subtle');
</script>

<a href={card.href} title="Open this lead" class="relative block rounded border border-line bg-surface py-2 pr-3 pl-4 hover:border-line-strong">
	<span class="absolute inset-y-0 left-0 w-1.5 rounded-l {edgeClasses}" aria-hidden="true"></span>
	<span class="flex items-baseline justify-between gap-2">
		<span class="font-mono text-xs text-ink-subtle">{card.reference}</span>
		<span class="text-sm font-medium whitespace-nowrap text-ink" title={card.valueTitle}>{card.value === null ? '—' : wholePoundsOf(card.value)}</span>
	</span>
	<span class="mt-0.5 block text-sm font-medium break-words text-ink">{card.name}</span>
	<span class="mt-1 flex flex-wrap gap-x-3 text-xs text-ink-subtle">
		<span>{card.ownerName}</span>
		<span>{daysAtStageTextOf(card.daysAtStage)}</span>
	</span>
	<span class="mt-1 block text-xs {nextActionClasses}">{card.nextActionText}</span>
</a>
