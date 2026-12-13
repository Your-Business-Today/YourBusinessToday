<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { valueToShow } from '$lib/legacyArchives/jbb/projects/archivedFieldList';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	type Amendment = Record<string, string>;

	let { amendments }: { amendments: Amendment[] } = $props();

	const columns: RecordsColumn<Amendment>[] = [
		{ key: 'title', label: 'Amendment' },
		{ key: 'date', label: 'Date' },
		{ key: 'file', label: 'Document', isWideOnly: true },
		{ key: 'notes', label: 'Notes', isWideOnly: true }
	];
</script>

<RecordsTable label="Contract amendments" {columns} rows={amendments} keyOf={(amendment) => amendment.ProjectContractAmendmentId} emptyMessage="No amendments were kept.">
	{#snippet cells(amendment)}
		<RecordsCell label="Amendment">{amendment.Title}</RecordsCell>
		<RecordsCell label="Date">{valueToShow(amendment.AmendmentDate ?? '')}</RecordsCell>
		<RecordsCell label="Document" isWideOnly>{amendment.DocumentFileName}</RecordsCell>
		<RecordsCell label="Notes" isWideOnly>{amendment.Notes}</RecordsCell>
	{/snippet}
</RecordsTable>
