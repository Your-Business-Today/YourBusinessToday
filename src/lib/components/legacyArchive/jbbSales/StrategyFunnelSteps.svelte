<script lang="ts">
	import { funnelStepsOf, type StrategyFunnel } from '$lib/legacyArchives/jbb/sales/strategyFunnel';

	let { funnel }: { funnel: StrategyFunnel } = $props();

	const wholeWidth = 100;
	const widthOf = (count: number) => (funnel.leads === 0 ? 0 : Math.round((wholeWidth * count) / funnel.leads));
</script>

<ol class="space-y-2 px-6 py-4 text-sm">
	{#each funnelStepsOf(funnel) as step (step.label)}
		<li>
			<div class="mb-1 flex items-center justify-between">
				<span class="text-ink-subtle">{step.label}</span>
				<span class="font-medium text-ink">{step.count}</span>
			</div>
			<div class="h-1.5 overflow-hidden rounded bg-raised">
				<div class={`h-full ${step.isWon ? 'bg-positive' : 'bg-action'}`} style={`width: ${widthOf(step.count)}%`}></div>
			</div>
		</li>
	{/each}
</ol>
{#if funnel.lost + funnel.nurture > 0}
	<p class="px-6 pb-4 text-xs text-ink-subtle">{funnel.lost} lost · {funnel.nurture} in nurture</p>
{/if}
