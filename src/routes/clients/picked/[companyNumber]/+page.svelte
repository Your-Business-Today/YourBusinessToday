<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FirmActions from '$lib/components/pipeline/FirmActions.svelte';
	import FirmCardView from '$lib/components/pipeline/FirmCardView.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PickedFirmDirectorsTable from '$lib/components/clients/PickedFirmDirectorsTable.svelte';
	import { describeEmailFinding } from '$lib/data/pickedProspects/pickedProspect';
	import { whyPicked } from '$lib/data/pickedProspects/whyPicked';
	import { mapSearchHref } from '$lib/data/mapSearch';
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';

	let { data, form } = $props();

	const { prospect, card, directors, unreadReason } = $derived(data);
	const firmName = $derived(prospect.name === '' ? prospect.companyNumber : prospect.name);
	const mapHref = $derived(mapSearchHref(prospect.registeredAddress));
	const noDirectors = $derived(unreadReason ?? 'Companies House lists no current directors.');
</script>

<svelte:head>
	<title>{firmName} — Pipeline</title>
</svelte:head>

<div class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href={card === null ? '/clients/pipeline' : pipelineHref(card.stage)} class="font-display text-sm text-chalk/50 hover:text-chalk">← Pipeline</a>
		<PageTitle>{firmName}</PageTitle>
		<p class="text-sm text-chalk-subtle">
			{prospect.companyNumber} · {prospect.registeredAddress}
			{#if mapHref !== null}
				· <a href={mapHref} target="_blank" rel="noopener noreferrer" class="text-go hover:underline">Show on map</a>
			{/if}
		</p>
		<p class="text-chalk/70">{whyPicked(prospect)} Email: {describeEmailFinding(prospect)}.</p>
		{#if prospect.clientId !== null}
			<a href={`/clients/${prospect.clientId}`} class="text-sm text-go hover:underline">Open it on the register</a>
		{/if}
	</div>
	<FormErrorNote message={form?.message ?? null} />

	{#if card !== null}
		<DashboardPanel>
			<FirmCardView {card}>
				{#snippet footer()}
					<FirmActions {card} />
				{/snippet}
			</FirmCardView>
		</DashboardPanel>
	{/if}

	<DashboardPanel title="Directors" count={directors.length}>
		<PickedFirmDirectorsTable {directors} emptyMessage={noDirectors} />
	</DashboardPanel>
</div>
