<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import StaffDocumentForm from './StaffDocumentForm.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { staffDocumentKindLabels } from '$lib/data/staff/staffRules';
	import { documentsPanelTitle, noDocumentsMessage } from './staffWords';
	import type { StaffDocument } from '$lib/data/staff/staffDocument';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { documents, documentHref, canAdd }: { documents: StaffDocument[]; documentHref: (document: StaffDocument) => string; canAdd: boolean } =
		$props();

	const columns: RecordsColumn<StaffDocument>[] = [
		{ key: 'kind', label: 'Kind' },
		{ key: 'title', label: 'Called' },
		{ key: 'kept', label: 'Kept' }
	];
</script>

<DashboardPanel title={documentsPanelTitle} count={documents.length}>
	<RecordsTable label={documentsPanelTitle} {columns} rows={documents} keyOf={(document) => document.id} emptyMessage={noDocumentsMessage} isCardsOnPhone>
		{#snippet cells(document)}
			<RecordsCell kind="status" label="Kind">{staffDocumentKindLabels[document.kind]}</RecordsCell>
			<RecordsCell kind="link" label="Called" href={documentHref(document)}>{document.title}</RecordsCell>
			<RecordsCell kind="figure" label="Kept">{formatUkDateTime(document.recordedAt)}</RecordsCell>
		{/snippet}
	</RecordsTable>
	{#if canAdd}
		<StaffDocumentForm />
	{/if}
</DashboardPanel>
