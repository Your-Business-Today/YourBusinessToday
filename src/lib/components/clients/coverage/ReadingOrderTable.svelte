<script lang="ts">
	import ReadingOrderMoves from './ReadingOrderMoves.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { describePlace, type ReadingOrderRow } from '$lib/data/coverage/readingOrder';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { rows }: { rows: ReadingOrderRow[] } = $props();

	const columns: RecordsColumn<ReadingOrderRow>[] = [
		{ key: 'place', label: 'Place', isFigure: true },
		{ key: 'district', label: 'District' },
		{ key: 'territory', label: 'Territory' },
		{ key: 'standing', label: 'Standing' },
		{ key: 'left', label: 'Left to read', isFigure: true },
		{ key: 'finish', label: 'Rough finish' },
		{ key: 'moves', label: '' }
	];

	const inBritishFigures = (count: number) => count.toLocaleString('en-GB');
</script>

<RecordsTable label="The order the districts are read in" {columns} {rows} keyOf={(row) => row.outcode} emptyMessage="Every district is covered. Redo one below to read it again.">
	{#snippet cells(row)}
		<RecordsCell kind="figure" label="Place">{row.place}</RecordsCell>
		<RecordsCell kind="link">{row.outcode}</RecordsCell>
		<RecordsCell label="Territory">{row.territoryName}</RecordsCell>
		<RecordsCell kind="status" label="Standing">{describePlace(row.place)}</RecordsCell>
		<RecordsCell kind="figure" label="Left to read">{inBritishFigures(row.companiesLeft)}</RecordsCell>
		<RecordsCell label="Rough finish">{row.roughFinish}</RecordsCell>
		<RecordsCell kind="actions">
			<ReadingOrderMoves {row} />
		</RecordsCell>
	{/snippet}
</RecordsTable>
