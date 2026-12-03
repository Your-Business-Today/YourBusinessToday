<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PickMoreProspectsForm from '$lib/components/clients/PickMoreProspectsForm.svelte';
	import PickedProspectsTable from '$lib/components/clients/PickedProspectsTable.svelte';
	import ProspectingCountTiles from './ProspectingCountTiles.svelte';
	import ReviewBatchPanel from './ReviewBatchPanel.svelte';
	import { describeEmptyBatch } from '$lib/data/prospecting/prospectingCounts';
	import { draftsByFirm, draftsForFirmsNotListed } from '$lib/data/approaches/draftsByFirm';
	import { panelButtonClasses } from '$lib/components/workspace/workspaceStyles';
	import { pickMoreExplained } from '$lib/data/pickedProspects/pickedProspectAnswer';
	import { salesJourneySteps } from '$lib/data/salesJourney';
	import type { ProspectingPage } from '$lib/server/prospecting/loadProspectingPage';

	let { pipeline }: { pipeline: ProspectingPage } = $props();

	const [pickedStep] = salesJourneySteps;
	const { counts, prospects, openBatch, approaches, sending } = $derived(pipeline);
	const { pickedCount } = $derived(counts);
	const isListCut = $derived(prospects.length < pickedCount);
	const drafts = $derived(draftsByFirm(approaches));
	const waitingCount = $derived([...drafts.values()].flat().length);
	const unlistedDrafts = $derived(draftsForFirmsNotListed(approaches, prospects.map((prospect) => prospect.companyNumber)));
</script>

<ProspectingCountTiles {counts} />
<DashboardPanel title={pickedStep.label} count={pickedCount}>
	{#snippet actions()}
		<PickMoreProspectsForm />
		{#if isListCut}
			<a href={pickedStep.href} class={panelButtonClasses}>See all {pickedCount}</a>
		{/if}
	{/snippet}
	{#snippet toolbar()}
		<p class="text-xs text-chalk-subtle">{pickMoreExplained} Open a firm for its directors, what we know of them and the warmest way in.</p>
	{/snippet}
	<PickedProspectsTable {prospects} {drafts} />
</DashboardPanel>
<ReviewBatchPanel batch={openBatch} {waitingCount} {unlistedDrafts} {sending} emptyMessage={describeEmptyBatch(counts)} />
