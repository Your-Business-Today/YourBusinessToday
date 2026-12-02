<script lang="ts">
	import AutomaticSendingPanel from '$lib/components/approaches/AutomaticSendingPanel.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import OpenBatchPanel from '$lib/components/approaches/OpenBatchPanel.svelte';
	import PickedProspectsTable from '$lib/components/clients/PickedProspectsTable.svelte';
	import ProspectingCountTiles from './ProspectingCountTiles.svelte';
	import { describeEmptyBatch } from '$lib/data/prospecting/prospectingCounts';
	import { panelButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import type { ProspectingPage } from '$lib/server/prospecting/loadProspectingPage';

	let { pipeline, isAdmin }: { pipeline: ProspectingPage; isAdmin: boolean } = $props();

	const { counts, prospects, openBatch, approaches, sending, sentToday, perDay } = $derived(pipeline);
	const { pickedCount } = $derived(counts);
	const isListCut = $derived(prospects.length < pickedCount);
</script>

<ProspectingCountTiles {counts} />
<OpenBatchPanel batch={openBatch} {approaches} emptyMessage={describeEmptyBatch(counts)} />
<AutomaticSendingPanel {sending} {sentToday} {perDay} {isAdmin} />
<DashboardPanel title="Firms YBT picked" count={pickedCount}>
	{#snippet actions()}
		{#if isListCut}
			<a href="/clients/picked" class={panelButtonClasses}>See all {pickedCount}</a>
		{/if}
	{/snippet}
	<PickedProspectsTable {prospects} />
</DashboardPanel>
