<script lang="ts">
	import BatchResearchPrompt from '$lib/components/pipeline/BatchResearchPrompt.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PickMoreProspectsForm from '$lib/components/clients/PickMoreProspectsForm.svelte';
	import PipelineFirmList from '$lib/components/pipeline/PipelineFirmList.svelte';
	import PipelineReadingPanel from '$lib/components/pipeline/PipelineReadingPanel.svelte';
	import SendAllReady from '$lib/components/pipeline/SendAllReady.svelte';
	import StageChips from '$lib/components/pipeline/StageChips.svelte';
	import { pipelineStageLabels, pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import { pipelineSummary } from '$lib/data/pipeline/pipelineCounts';
	import { steppingAt, type FirmStepping } from '$lib/data/pipeline/pipelineStepping';

	let { data, form } = $props();

	const { view, card, sending, isAdmin } = $derived(data);
	const { stage, counts, rows, countAtStage } = $derived(view);
	const openCompanyNumber = $derived(card?.companyNumber ?? null);
	const isReadyStage = $derived(stage === pipelineStages.readyToSend);
	const isResearchingStage = $derived(stage === pipelineStages.researching);
	const isListCut = $derived(rows.length < countAtStage);
	let steppingBefore: FirmStepping | null = null;
	const stepping = $derived.by(() => {
		steppingBefore = openCompanyNumber === null ? null : steppingAt(rows, openCompanyNumber, steppingBefore);
		return steppingBefore;
	});
</script>

<svelte:head>
	<title>Pipeline — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-16">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div class="flex flex-col gap-2">
			<PageTitle>Pipeline</PageTitle>
			<p class="text-chalk/70">{pipelineSummary(counts)}</p>
		</div>
		<PickMoreProspectsForm />
	</div>
	<FormErrorNote message={form?.message ?? null} />

	<DashboardPanel>
		<StageChips current={stage} byStage={counts.byStage} />
		{#if isReadyStage}
			<SendAllReady {sending} readyCount={countAtStage} {isAdmin} />
		{/if}
		{#if isResearchingStage}
			<BatchResearchPrompt {rows} />
		{/if}
		{#if rows.length === 0}
			<EmptyState message={`No firm is at ${pipelineStageLabels[stage]} now.`} />
		{:else}
			<div class="grid grid-cols-1 divide-y divide-hairline border-t border-hairline md:grid-cols-[16rem_minmax(0,1fr)] md:divide-x md:divide-y-0">
				<PipelineFirmList {rows} {openCompanyNumber} />
				<PipelineReadingPanel {card} {stepping} />
			</div>
		{/if}
		{#if isListCut}
			<p class="px-6 py-3 text-xs text-chalk-subtle">Showing the newest {rows.length} of {countAtStage}.</p>
		{/if}
	</DashboardPanel>
</div>
