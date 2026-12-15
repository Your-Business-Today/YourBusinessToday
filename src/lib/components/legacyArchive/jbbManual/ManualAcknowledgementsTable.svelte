<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { acknowledgedTextOf, type ArchivedManualAcknowledgement } from '$lib/legacyArchives/jbb/manual/manualVersions';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { acknowledgements }: { acknowledgements: ArchivedManualAcknowledgement[] } = $props();

	const columns: RecordsColumn<ArchivedManualAcknowledgement>[] = [
		{ key: 'version', label: 'Version' },
		{ key: 'who', label: 'Who' },
		{ key: 'signedAs', label: 'Signed as' },
		{ key: 'when', label: 'When' }
	];
</script>

<RecordsTable
	label="Acknowledgements"
	{columns}
	rows={acknowledgements}
	keyOf={(acknowledgement) => acknowledgement.acknowledgementId}
	emptyMessage="Nobody has acknowledged a version yet."
	isDense
	isCardsOnPhone
>
	{#snippet cells(acknowledgement)}
		<RecordsCell label="Version">v{acknowledgement.version}</RecordsCell>
		<RecordsCell label="Who">{acknowledgement.email}</RecordsCell>
		<RecordsCell label="Signed as">{acknowledgement.typedName}</RecordsCell>
		<RecordsCell label="When">{acknowledgedTextOf(acknowledgement)}</RecordsCell>
	{/snippet}
</RecordsTable>
