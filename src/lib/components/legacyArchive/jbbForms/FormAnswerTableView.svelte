<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { FormAnswerTable } from '$lib/legacyArchives/jbb/forms/formAnswers';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	type Row = { place: number; cells: Record<string, string> };

	let { label, table }: { label: string; table: FormAnswerTable } = $props();

	const columns: RecordsColumn<Row>[] = $derived(table.columns.map(({ key, label }) => ({ key, label })));
	const rows: Row[] = $derived(table.rows.map((cells, place) => ({ place, cells })));
	const keyOf = (row: Row) => String(row.place);
</script>

<div class="mt-1">
	<RecordsTable {label} {columns} {rows} {keyOf} isDense>
		{#snippet cells(row)}
			{#each table.columns as column (column.key)}
				<RecordsCell label={column.label}>{row.cells[column.key] ?? ''}</RecordsCell>
			{/each}
		{/snippet}
	</RecordsTable>
</div>
