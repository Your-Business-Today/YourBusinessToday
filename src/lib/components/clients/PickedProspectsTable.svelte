<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import PickedDraftsToggle from './PickedDraftsToggle.svelte';
	import PickedFirmCell from './PickedFirmCell.svelte';
	import PickedFirmDrafts from './PickedFirmDrafts.svelte';
	import PickedProspectActions from './PickedProspectActions.svelte';
	import ProjectPagination from '$lib/components/projects/ProjectPagination.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { emailStateLabels, emailStateOf, emailStates, pickedReason, type EmailState, type PickedProspect } from '$lib/data/pickedProspects/pickedProspect';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { itemsOnPage, pageCountOf } from '$lib/data/paging';
	import { nothingPickedYet } from '$lib/data/prospecting/prospectingCounts';
	import type { BadgeTone } from '$lib/components/site/badgeTones';
	import type { ProspectApproach } from '$lib/data/approaches/approach';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let {
		prospects,
		drafts = new Map(),
		emptyMessage = nothingPickedYet
	}: { prospects: PickedProspect[]; drafts?: Map<string, ProspectApproach[]>; emptyMessage?: string } = $props();

	const firmsPerPage = 10;
	const columns: RecordsColumn<PickedProspect>[] = [
		{ key: 'firm', label: 'Firm' },
		{ key: 'why', label: 'Why it was picked', isWideOnly: true },
		{ key: 'email', label: 'Email' },
		{ key: 'picked', label: 'Picked' },
		{ key: 'drafts', label: 'Drafts' },
		{ key: 'actions', label: 'Next' }
	];
	const emailTones: Record<EmailState, BadgeTone> = {
		[emailStates.found]: 'positive',
		[emailStates.noneFound]: 'neutral',
		[emailStates.notLookedFor]: 'notStarted'
	};

	let pageNumber = $state(1);
	let openFirms: string[] = $state([]);
	const pageCount = $derived(pageCountOf(prospects.length, firmsPerPage));
	const shownPage = $derived(Math.min(pageNumber, pageCount));
	const shown = $derived(itemsOnPage(prospects, shownPage, firmsPerPage));

	function toggleDrafts(companyNumber: string) {
		const isOpen = openFirms.includes(companyNumber);
		openFirms = isOpen ? openFirms.filter((number) => number !== companyNumber) : [...openFirms, companyNumber];
	}
</script>

<div class="overflow-x-auto">
	<RecordsTable label="Firms picked by YBT" {columns} rows={shown} keyOf={(prospect) => prospect.companyNumber} {emptyMessage}>
		{#snippet cells(prospect)}
			{@const emailState = emailStateOf(prospect)}
			{@const firmName = prospect.name === '' ? prospect.companyNumber : prospect.name}
			{@const firmDrafts = drafts.get(prospect.companyNumber) ?? []}
			<PickedFirmCell {prospect} {firmName} />
			<RecordsCell isWideOnly><span class="block min-w-56">{pickedReason(prospect)}</span></RecordsCell>
			<RecordsCell>
				{#if emailState === emailStates.found}
					<a href={prospect.emailSourceUrl} target="_blank" rel="noreferrer" class="break-all text-go hover:underline">{prospect.email}</a>
				{:else}
					<Badge label={emailStateLabels[emailState]} tone={emailTones[emailState]} />
				{/if}
			</RecordsCell>
			<RecordsCell kind="status">{formatBritishDate(prospect.pickedAt.slice(0, 10))}</RecordsCell>
			<RecordsCell kind="status">
				<PickedDraftsToggle draftCount={firmDrafts.length} isOpen={openFirms.includes(prospect.companyNumber)} ontoggle={() => toggleDrafts(prospect.companyNumber)} />
			</RecordsCell>
			<RecordsCell kind="actions"><PickedProspectActions {prospect} {firmName} /></RecordsCell>
		{/snippet}
		{#snippet subRows(prospect)}
			{@const firmDrafts = drafts.get(prospect.companyNumber) ?? []}
			{#if firmDrafts.length > 0 && openFirms.includes(prospect.companyNumber)}
				<PickedFirmDrafts drafts={firmDrafts} columnCount={columns.length} />
			{/if}
		{/snippet}
	</RecordsTable>
</div>
{#if pageCount > 1}
	<div class="border-t border-hairline px-6 py-3"><ProjectPagination bind:pageNumber {pageCount} /></div>
{/if}
