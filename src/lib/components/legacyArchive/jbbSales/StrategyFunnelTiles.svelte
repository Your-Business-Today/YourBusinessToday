<script lang="ts">
	import StatTile from '$lib/components/workspace/StatTile.svelte';
	import { wholePoundsOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import type { StrategyFunnel } from '$lib/legacyArchives/jbb/sales/strategyFunnel';

	let { funnel }: { funnel: StrategyFunnel } = $props();

	const wonValue = $derived(funnel.lost > 0 ? `${funnel.won} · ${funnel.lost} lost` : `${funnel.won}`);
</script>

<div class="grid grid-cols-2 gap-4 lg:grid-cols-6">
	<StatTile label="Leads found" value={`${funnel.leads}`} />
	<StatTile label="Contacted" value={`${funnel.contacted}`} />
	<StatTile label="Engaged" value={`${funnel.engaged}`} />
	<StatTile label="Proposals" value={`${funnel.proposals}`} />
	<StatTile label="Won" value={wonValue} />
	<StatTile label="Open pipeline" value={wholePoundsOf(funnel.pipelineValue)} />
</div>
