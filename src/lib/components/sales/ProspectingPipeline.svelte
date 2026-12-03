<script lang="ts">
	import AutomaticSendingPanel from '$lib/components/approaches/AutomaticSendingPanel.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import OpenBatchPanel from '$lib/components/approaches/OpenBatchPanel.svelte';
	import PickMoreProspectsForm from '$lib/components/clients/PickMoreProspectsForm.svelte';
	import PickedProspectsTable from '$lib/components/clients/PickedProspectsTable.svelte';
	import ProspectingCountTiles from './ProspectingCountTiles.svelte';
	import { describeEmptyBatch } from '$lib/data/prospecting/prospectingCounts';
	import { numberedStepTitle, salesJourneySteps } from '$lib/data/salesJourney';
	import { panelButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import type { ProspectingPage } from '$lib/server/prospecting/loadProspectingPage';

	let { pipeline, isAdmin }: { pipeline: ProspectingPage; isAdmin: boolean } = $props();

	const [pickedStep, approachesStep] = salesJourneySteps;
	const { counts, prospects, openBatch, approaches, sending, sentToday, perDay } = $derived(pipeline);
	const { pickedCount } = $derived(counts);
	const isListCut = $derived(prospects.length < pickedCount);
</script>

<ProspectingCountTiles {counts} />
<DashboardPanel title={numberedStepTitle(pickedStep)} count={pickedCount}>
	{#snippet actions()}
		<PickMoreProspectsForm />
		{#if isListCut}
			<a href={pickedStep.href} class={panelButtonClasses}>See all {pickedCount}</a>
		{/if}
	{/snippet}
	<PickedProspectsTable {prospects} />
</DashboardPanel>
<OpenBatchPanel title={numberedStepTitle(approachesStep)} batch={openBatch} {approaches} emptyMessage={describeEmptyBatch(counts)} />
<AutomaticSendingPanel {sending} {sentToday} {perDay} {isAdmin} />
