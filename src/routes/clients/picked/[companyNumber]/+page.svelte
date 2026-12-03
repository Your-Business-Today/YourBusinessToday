<script lang="ts">
	import ApproachDraft from '$lib/components/approaches/ApproachDraft.svelte';
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FirmCardView from '$lib/components/pipeline/FirmCardView.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PickedFirmDirectorsTable from '$lib/components/clients/PickedFirmDirectorsTable.svelte';
	import PickedProspectActions from '$lib/components/clients/PickedProspectActions.svelte';
	import { describeEmailFinding, pickedReason } from '$lib/data/pickedProspects/pickedProspect';
	import { pickedFirmContextPrompt } from '$lib/data/pickedProspects/pickedFirmContextPrompt';
	import { pipelineHref } from '$lib/data/pipeline/pipelineStages';

	let { data, form } = $props();

	const { prospect, card, directors, unreadReason, drafts } = $derived(data);
	const firmName = $derived(prospect.name === '' ? prospect.companyNumber : prospect.name);
	const contextPrompt = $derived(pickedFirmContextPrompt({ firmName, companyNumber: prospect.companyNumber, directors }));
	const noDirectors = $derived(unreadReason ?? 'Companies House lists no current directors.');
</script>

<svelte:head>
	<title>{firmName} — Pipeline</title>
</svelte:head>

<div class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-2">
		<a href={card === null ? '/clients/pipeline' : pipelineHref(card.stage)} class="font-display text-sm text-chalk/50 hover:text-chalk">← Pipeline</a>
		<PageTitle>{firmName}</PageTitle>
		<p class="text-sm text-chalk-subtle">{prospect.companyNumber} · {prospect.registeredAddress}</p>
		<p class="text-chalk/70">{pickedReason(prospect)} Email: {describeEmailFinding(prospect)}.</p>
		<div class="flex flex-wrap items-center gap-3">
			<PickedProspectActions {prospect} {firmName} />
			{#if prospect.clientId !== null}
				<a href={`/clients/${prospect.clientId}`} class="text-sm text-go hover:underline">Open it on the register</a>
			{/if}
		</div>
	</div>
	<FormErrorNote message={form?.message ?? null} />

	{#if card !== null}
		<DashboardPanel>
			<FirmCardView {card} />
		</DashboardPanel>
	{/if}

	<DashboardPanel title="Add context" isPadded>
		<div class="flex flex-col gap-3 text-sm text-chalk/70">
			<p>
				Copy this into a chat with your Claude, connected to Your Business Today, and drop in screenshots of the directors' profiles, mutual connections or team pages.
				It keeps each screenshot, reads the facts and who they know onto the director, and tells you the warmest way in. Nothing is fetched or scraped.
			</p>
			<div><CopyTextButton text={contextPrompt} label="Copy prompt to add context" /></div>
		</div>
	</DashboardPanel>

	<DashboardPanel title="Directors" count={directors.length}>
		<PickedFirmDirectorsTable {directors} emptyMessage={noDirectors} />
	</DashboardPanel>

	{#if drafts.length > 0}
		<DashboardPanel title="Drafts waiting to send" count={drafts.length}>
			{#each drafts as draft (draft.id)}
				<ApproachDraft approach={draft} />
			{/each}
		</DashboardPanel>
	{/if}
</div>
