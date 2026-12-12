<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
	import { kindWords, noRegisterRowsMessage, registerPanelTitle, whoseWords } from './renewalsRegisterWords';
	import { isRenewable, renewalStandingLabels, renewalStandingTones } from './renewalStandingWords';
	import type { RegisterRow } from '$lib/data/renewalsRegister/renewalEntry';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rows, organisationId, label = registerPanelTitle, emptyMessage = noRegisterRowsMessage }: { rows: RegisterRow[]; organisationId: string; label?: string; emptyMessage?: string } = $props();

	const registerHref = $derived(`/organisations/${organisationId}/deadlines/register`);
	const documentsHref = $derived(`/organisations/${organisationId}/documents`);
	const columns: RecordsColumn<RegisterRow>[] = [
		{ key: 'expiresOn', label: 'Expires' },
		{ key: 'title', label: 'What' },
		{ key: 'whose', label: 'Whose' },
		{ key: 'owner', label: 'Owner' },
		{ key: 'document', label: 'Document' },
		{ key: 'actions', label: '' }
	];
</script>

<RecordsTable {label} {columns} {rows} keyOf={(row) => row.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(row)}
		<RecordsCell kind="figure" label="Expires">
			{dayInWords(row.expiresOn)}
			<Badge label={renewalStandingLabels[row.standing]} tone={renewalStandingTones[row.standing]} />
		</RecordsCell>
		<RecordsCell label="What">
			<span class="font-medium text-ink">{row.title}</span>
			<span class="block text-xs text-ink-subtle">{kindWords(row)}</span>
		</RecordsCell>
		<RecordsCell label="Whose">{whoseWords(row)}</RecordsCell>
		<RecordsCell label="Owner">{row.ownerName}</RecordsCell>
		<RecordsCell kind="link" label="Document" href={row.documentId === null ? undefined : `${documentsHref}/${row.documentId}`}>{row.documentTitle}</RecordsCell>
		<RecordsCell kind="actions">
			{#if isRenewable(row.standing)}
				<a href={`${registerHref}/${row.id}/renew`} class="hover:underline">Renew</a>
			{/if}
			<a href={`${registerHref}/${row.id}`} class="hover:underline">Change</a>
		</RecordsCell>
	{/snippet}
</RecordsTable>
