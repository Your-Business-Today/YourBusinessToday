<script lang="ts">
	import BatchResearchPrompt from '$lib/components/pipeline/BatchResearchPrompt.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PickedFromNote from '$lib/components/pipeline/PickedFromNote.svelte';
	import PickMoreProspectsForm from '$lib/components/clients/PickMoreProspectsForm.svelte';
	import PipelineFilters from '$lib/components/pipeline/PipelineFilters.svelte';
	import PipelineFirmList from '$lib/components/pipeline/PipelineFirmList.svelte';
	import PipelineReadingPanel from '$lib/components/pipeline/PipelineReadingPanel.svelte';
	import ReadyRankingList from '$lib/components/pipeline/ReadyRankingList.svelte';
	import SalesSearchBox from '$lib/components/salesSearch/SalesSearchBox.svelte';
	import SendingStrip from '$lib/components/pipeline/SendingStrip.svelte';
	import SummariseReadyPrompt from '$lib/components/pipeline/SummariseReadyPrompt.svelte';
	import StageChips from '$lib/components/pipeline/StageChips.svelte';
	import { pipelineStageLabels, pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import { pipelineSummary } from '$lib/data/pipeline/pipelineCounts';
	import { fillWindowBelow } from '$lib/client/fillWindowBelow';
	import { roomLeftToday } from '$lib/data/approaches/sendingWarmUp';
	import { linedUpFirst } from '$lib/data/pipeline/readySections';
	import { PipelineFilter } from '$lib/client/pipelineFilter.svelte';
	import { steppingAt, type FirmStepping } from '$lib/data/pipeline/pipelineStepping';

	let { data, form } = $props();

	const { view, card, sending, nextSending, isAdmin, pickMoreRun } = $derived(data);
	const { stage, counts, countAtStage, narrowing } = $derived(view);
	const stageRows = $derived(stage === pipelineStages.readyToSend ? linedUpFirst(view.rows) : view.rows);
	const filter = new PipelineFilter();
	$effect(() => {
		if (stage) filter.clear();
	});
	const rows = $derived(filter.rowsShown(stageRows));
	const openCompanyNumber = $derived(card?.companyNumber ?? null);
	const isReadyStage = $derived(stage === pipelineStages.readyToSend);
	const isRankedList = $derived(isReadyStage && narrowing === null);
	const isResearchingStage = $derived(stage === pipelineStages.researching);
	const isListCut = $derived(stageRows.length < countAtStage);
	const roomToday = $derived(roomLeftToday(sending.limit, sending.sentToday));
	const openRanking = $derived(rows.find((row) => row.companyNumber === openCompanyNumber)?.ranking ?? null);
	const linedUpCount = $derived(stageRows.filter(({ ranking }) => ranking !== null && ranking.isLinedUp).length);
	const listWidth = $derived(isRankedList ? 'md:grid-cols-[22rem_minmax(0,1fr)]' : 'md:grid-cols-[16rem_minmax(0,1fr)]');
	let steppingBefore: FirmStepping | null = null;
	const stepping = $derived.by(() => {
		steppingBefore = openCompanyNumber === null ? null : steppingAt(rows, openCompanyNumber, steppingBefore);
		return steppingBefore;
	});
</script>

<svelte:head>
	<title>Pipeline — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex w-full max-w-[100rem] flex-col gap-3 px-6 py-4">
	<div class="flex flex-wrap items-center gap-x-5 gap-y-2">
		<PageTitle size="compact">Pipeline</PageTitle>
		<p class="min-w-0 flex-1 text-sm text-ink-muted">{pipelineSummary(counts)}</p>
		<div class="w-full sm:w-96"><SalesSearchBox /></div>
		<PickMoreProspectsForm run={pickMoreRun} />
	</div>
	<FormOutcomeNote message={form?.message} />

	<DashboardPanel>
		{#if narrowing !== null}
			<PickedFromNote {narrowing} {stage} />
		{/if}
		<StageChips current={stage} byStage={counts.byStage} />
		{#if isReadyStage}
			<SendingStrip {sending} readyCount={countAtStage} {linedUpCount} {nextSending} {isAdmin}>
				{#snippet tools()}
					<SummariseReadyPrompt rows={stageRows} />
				{/snippet}
			</SendingStrip>
		{/if}
		{#if isResearchingStage}
			<BatchResearchPrompt rows={stageRows} />
		{/if}
		{#if isReadyStage || isResearchingStage}
			<PipelineFilters rows={stageRows} {filter} />
		{/if}
		{#if stageRows.length === 0}
			<EmptyState message={`No firm is at ${pipelineStageLabels[stage]} now.`} />
		{:else if rows.length === 0}
			<EmptyState message="No firm here is in the fit and cash picked." />
		{:else}
			<div use:fillWindowBelow class={['grid grid-cols-1 divide-y divide-line md:grid-rows-[minmax(0,1fr)] md:divide-x md:divide-y-0', listWidth]}>
				{#if isRankedList}
					<ReadyRankingList {rows} {openCompanyNumber} {roomToday} {nextSending} />
				{:else}
					<PipelineFirmList {rows} {openCompanyNumber} />
				{/if}
				<PipelineReadingPanel {card} {stepping} ranking={openRanking} {nextSending} />
			</div>
		{/if}
		{#if isListCut}
			<p class="px-6 py-3 text-xs text-ink-subtle">Showing the first {stageRows.length} of {countAtStage}.</p>
		{/if}
	</DashboardPanel>
</div>
