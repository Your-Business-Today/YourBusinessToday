<script lang="ts">
	import BatchResearchPrompt from '$lib/components/pipeline/BatchResearchPrompt.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PickMoreProspectsForm from '$lib/components/clients/PickMoreProspectsForm.svelte';
	import PipelineFirmRow from '$lib/components/pipeline/PipelineFirmRow.svelte';
	import SendAllReady from '$lib/components/pipeline/SendAllReady.svelte';
	import StageChips from '$lib/components/pipeline/StageChips.svelte';
	import { pipelineStageLabels, pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import { pipelineSummary } from '$lib/data/pipeline/pipelineCounts';

	let { data, form } = $props();

	const { view, card, sending, isAdmin } = $derived(data);
	const { stage, counts, rows, countAtStage } = $derived(view);
	const openCompanyNumber = $derived(card?.companyNumber ?? null);
	const isReadyStage = $derived(stage === pipelineStages.readyToSend);
	const isResearchingStage = $derived(stage === pipelineStages.researching);
	const isListCut = $derived(rows.length < countAtStage);
</script>

<svelte:head>
	<title>Pipeline — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16">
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
			<ul class="flex flex-col">
				{#each rows as row (row.companyNumber)}
					<PipelineFirmRow {row} card={openCompanyNumber === row.companyNumber ? card : null} />
				{/each}
			</ul>
		{/if}
		{#if isListCut}
			<p class="px-6 py-3 text-xs text-chalk-subtle">Showing the newest {rows.length} of {countAtStage}.</p>
		{/if}
	</DashboardPanel>
</div>
