<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { CashflowSnapshotRow } from '$lib/data/books/page/cashflowSnapshotRows';

	let { snapshots }: { snapshots: CashflowSnapshotRow[] } = $props();

	const emptyMessage = 'No snapshot is kept yet; the first is taken in the first knock of each week.';
	const columns: RecordsColumn<CashflowSnapshotRow>[] = [
		{ key: 'weekOf', label: 'Week of' },
		{ key: 'takenOn', label: 'Taken', isWideOnly: true },
		{ key: 'openingBalance', label: 'From at bank', isFigure: true }
	];
</script>

<RecordsTable label="Snapshots" {columns} rows={snapshots} keyOf={(snapshot) => snapshot.id} {emptyMessage} isCardsOnPhone>
	{#snippet cells(snapshot)}
		<RecordsCell label="Week of"><a href={snapshot.href} class="underline">{formatBritishDate(snapshot.weekOf)}</a></RecordsCell>
		<RecordsCell label="Taken" isWideOnly>{formatBritishDate(snapshot.takenOn)}</RecordsCell>
		<RecordsCell kind="figure" label="From at bank">{formatPoundsAndPence(snapshot.openingBalance)}</RecordsCell>
	{/snippet}
</RecordsTable>
