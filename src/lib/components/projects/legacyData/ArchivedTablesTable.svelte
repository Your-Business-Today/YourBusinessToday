<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { archivedTableHref } from './legacyDataAddresses';
	import { describeRowsLoaded } from '$lib/legacyArchives/archiveRowsLoaded';
	import type { ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { projectId, tables }: { projectId: string; tables: ArchiveTable[] } = $props();

	const columns: RecordsColumn<ArchiveTable>[] = [
		{ key: 'name', label: 'Table', sortValue: (table) => table.tableName },
		{ key: 'rows', label: 'Rows', isFigure: true, sortValue: (table) => table.declaredRowCount },
		{ key: 'columns', label: 'Columns', isFigure: true, isWideOnly: true, sortValue: (table) => table.columns.length },
		{ key: 'loaded', label: 'Loaded' }
	];
</script>

<RecordsTable
	label="The archive's tables"
	{columns}
	rows={tables}
	keyOf={(table) => table.id}
	hrefOf={(table) => archivedTableHref(projectId, table.id)}
	isCardsOnPhone
	emptyMessage="The export declared no tables."
>
	{#snippet cells(table)}
		<RecordsCell kind="link"><a href={archivedTableHref(projectId, table.id)}>{table.tableName}</a></RecordsCell>
		<RecordsCell kind="figure" label="Rows">{table.declaredRowCount}</RecordsCell>
		<RecordsCell kind="figure" label="Columns" isWideOnly>{table.columns.length}</RecordsCell>
		<RecordsCell label="Loaded">{describeRowsLoaded(table)}</RecordsCell>
	{/snippet}
</RecordsTable>
