<script lang="ts">
	import { wholePoundsOf, type PipelineOutcome } from '$lib/legacyArchives/jbb/sales/salesPipeline';

	let { outcome }: { outcome: PipelineOutcome } = $props();
</script>

<div class="rounded border border-line bg-canvas p-2.5">
	<div class="mb-1.5 flex items-center justify-between gap-2 px-0.5" title={outcome.meaning}>
		<p class="text-sm font-semibold text-ink">{outcome.name} <span class="ml-1 text-ink-subtle">{outcome.cards.length}</span></p>
		<span class="text-sm font-medium text-ink">{wholePoundsOf(outcome.total)}</span>
	</div>
	<ul class="flex flex-col gap-1 text-xs">
		{#each outcome.cards as card (card.leadId)}
			<li>
				<a href={card.href} class="text-action hover:underline">{card.reference} {card.name}</a>
				<span class="text-ink-subtle">· {card.value === null ? '—' : wholePoundsOf(card.value)}</span>
				{#if card.lostReason !== ''}<span class="text-ink-subtle">· {card.lostReason}</span>{/if}
			</li>
		{:else}
			<li class="px-0.5 text-ink-subtle italic">{outcome.emptyText}</li>
		{/each}
	</ul>
</div>
