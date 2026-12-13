<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { archivedRowHref, valueInList } from './legacyDataAddresses';
	import type { ArchiveRow, ArchiveTable } from '$lib/server/legacyArchives/archiveTableRecord';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { projectId, table, rows, emptyMessage }: { projectId: string; table: ArchiveTable; rows: ArchiveRow[]; emptyMessage: string } = $props();

	const placeColumn: RecordsColumn<ArchiveRow> = { key: 'row', label: 'Row', isFigure: true };
	const columns = $derived([placeColumn, ...table.columns.map(({ name }) => ({ key: name, label: name }))]);
	const hrefOf = (row: ArchiveRow) => archivedRowHref(projectId, table.id, row.rowNumber);
</script>

<div class="overflow-x-auto">
	<RecordsTable label={`${table.tableName} rows`} {columns} {rows} keyOf={(row) => String(row.rowNumber)} {hrefOf} isDense {emptyMessage}>
		{#snippet cells(row)}
			<RecordsCell kind="link" label="Row"><a href={hrefOf(row)}>{row.rowNumber}</a></RecordsCell>
			{#each table.columns as column (column.name)}
				<RecordsCell label={column.name}>{valueInList(row.fields[column.name])}</RecordsCell>
			{/each}
		{/snippet}
	</RecordsTable>
</div>
