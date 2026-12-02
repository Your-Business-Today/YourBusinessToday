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

	const isListCut = $derived(pipeline.prospects.length < pipeline.counts.pickedCount);
</script>

<ProspectingCountTiles counts={pipeline.counts} />
<OpenBatchPanel batch={pipeline.openBatch} approaches={pipeline.approaches} emptyMessage={describeEmptyBatch(pipeline.counts)} />
<AutomaticSendingPanel sending={pipeline.sending} sentToday={pipeline.sentToday} perDay={pipeline.perDay} {isAdmin} />
<DashboardPanel title="Firms YBT picked" count={pipeline.counts.pickedCount}>
	{#snippet actions()}
		{#if isListCut}
			<a href="/clients/picked" class={panelButtonClasses}>See all {pipeline.counts.pickedCount}</a>
		{/if}
	{/snippet}
	<PickedProspectsTable prospects={pipeline.prospects} />
</DashboardPanel>
