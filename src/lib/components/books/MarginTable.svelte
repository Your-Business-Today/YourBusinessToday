<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { MarginRow } from '$lib/data/books/page/marginRows';

	let { rows, label, nameLabel }: { rows: MarginRow[]; label: string; nameLabel: string } = $props();

	const emptyMessage = 'No invoice was issued in this period.';
	const percentWords = (row: MarginRow) => (row.marginPercent === null ? '—' : `${row.marginPercent}%`);
	const columns: RecordsColumn<MarginRow>[] = $derived([
		{ key: 'name', label: nameLabel },
		{ key: 'detail', label: '', isWideOnly: true },
		{ key: 'revenue', label: 'Earned', isFigure: true },
		{ key: 'costs', label: 'Costs', isFigure: true, isWideOnly: true },
		{ key: 'grossProfit', label: 'Gross profit', isFigure: true },
		{ key: 'marginPercent', label: 'Margin', isFigure: true }
	]);
</script>

<RecordsTable {label} {columns} {rows} keyOf={(row) => row.key} {emptyMessage} isCardsOnPhone>
	{#snippet cells(row)}
		<RecordsCell label={nameLabel}>
			{#if row.href}<a href={row.href} class="underline">{row.name}</a>{:else}{row.name}{/if}
		</RecordsCell>
		<RecordsCell label="" isWideOnly>{row.detail}</RecordsCell>
		<RecordsCell kind="figure" label="Earned">{formatPoundsAndPence(row.revenue)}</RecordsCell>
		<RecordsCell kind="figure" label="Costs" isWideOnly>{formatPoundsAndPence(row.costs)}</RecordsCell>
		<RecordsCell kind="figure" label="Gross profit">{formatPoundsAndPence(row.grossProfit)}</RecordsCell>
		<RecordsCell kind="figure" label="Margin">{percentWords(row)}</RecordsCell>
	{/snippet}
</RecordsTable>
