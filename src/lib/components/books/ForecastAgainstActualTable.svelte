<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { WeekAgainstActualRow } from '$lib/data/books/page/cashflowSnapshotRows';

	let { weeks }: { weeks: WeekAgainstActualRow[] } = $props();

	const emptyMessage = 'No week with a snapshot has finished yet.';
	const balanceWords = (balance: number | null) => (balance === null ? '—' : formatPoundsAndPence(balance));
	const columns: RecordsColumn<WeekAgainstActualRow>[] = [
		{ key: 'weekOf', label: 'Week of' },
		{ key: 'forecastNet', label: 'Forecast net', isFigure: true },
		{ key: 'bankNet', label: 'Bank net', isFigure: true },
		{ key: 'forecastBalance', label: 'Forecast at bank', isFigure: true, isWideOnly: true },
		{ key: 'bankBalance', label: 'At bank', isFigure: true, isWideOnly: true },
		{ key: 'score', label: 'Score', isFigure: true }
	];
</script>

<RecordsTable label="Forecast against actual" {columns} rows={weeks} keyOf={(week) => week.weekOf} {emptyMessage} isCardsOnPhone>
	{#snippet cells(week)}
		<RecordsCell label="Week of"><a href={week.snapshotHref} class="underline">{formatBritishDate(week.weekOf)}</a></RecordsCell>
		<RecordsCell kind="figure" label="Forecast net">{formatPoundsAndPence(week.forecastNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Bank net">{formatPoundsAndPence(week.bankNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Forecast at bank" isWideOnly>{balanceWords(week.forecastBalance)}</RecordsCell>
		<RecordsCell kind="figure" label="At bank" isWideOnly>{formatPoundsAndPence(week.bankBalance)}</RecordsCell>
		<RecordsCell kind="figure" label="Score">{week.score}</RecordsCell>
	{/snippet}
</RecordsTable>
