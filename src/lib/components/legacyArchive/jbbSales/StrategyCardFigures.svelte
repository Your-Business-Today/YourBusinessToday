<script lang="ts">
	import { wholePoundsOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import type { StrategyFunnel } from '$lib/legacyArchives/jbb/sales/strategyFunnel';

	let { funnel, hasPlan }: { funnel: StrategyFunnel; hasPlan: boolean } = $props();

	const figures = $derived([
		{ label: 'leads', count: funnel.leads, isWon: false },
		{ label: 'engaged', count: funnel.engaged, isWon: false },
		{ label: 'proposals', count: funnel.proposals, isWon: false },
		{ label: 'won', count: funnel.won, isWon: true }
	]);
	const openValue = $derived(funnel.pipelineValue > 0 ? `${wholePoundsOf(funnel.pipelineValue)} open` : 'No open value');
</script>

<div class="grid grid-cols-4 gap-2 border-t border-line pt-4 text-center">
	{#each figures as figure (figure.label)}
		<div>
			<p class={`text-xl font-medium ${figure.isWon && figure.count > 0 ? 'text-positive' : 'text-ink'}`}>{figure.count}</p>
			<p class="text-xs text-ink-subtle">{figure.label}</p>
		</div>
	{/each}
</div>
<p class="mt-3 text-xs text-ink-subtle">
	{openValue}{#if funnel.wonValue > 0}{' · '}{wholePoundsOf(funnel.wonValue)} won{/if}{#if !hasPlan}{' · '}no approach plan yet{/if}
</p>
