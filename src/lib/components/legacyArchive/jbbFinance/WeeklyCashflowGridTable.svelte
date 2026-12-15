<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { gridFigureOf, gridFigureToneOf, gridLineClassesOf } from '$lib/legacyArchives/jbb/finance/weeklyCashflowGridCells';
	import type { GridCell, GridRow } from '$lib/legacyArchives/jbb/finance/weeklyCashflowGrid';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { cells, rows }: { cells: GridCell[]; rows: GridRow[] } = $props();

	const lineColumn: RecordsColumn<GridRow> = { key: 'line', label: 'Line' };
	const figureColumns = $derived(cells.map(({ key, heading }) => ({ key, label: heading, isFigure: true })));
	const columns = $derived([lineColumn, ...figureColumns]);
</script>

<RecordsTable label="The grid" {columns} {rows} keyOf={(row) => row.key} isDense isCardsOnPhone emptyMessage="Nothing was planned.">
	{#snippet cells(row)}
		<RecordsCell label="Line"><span class={gridLineClassesOf(row)}>{row.label}</span></RecordsCell>
		{#each figureColumns as figureColumn, index (figureColumn.key)}
			<RecordsCell kind="figure" label={figureColumn.label} tone={gridFigureToneOf(row, index)}>{gridFigureOf(row, index)}</RecordsCell>
		{/each}
	{/snippet}
</RecordsTable>
