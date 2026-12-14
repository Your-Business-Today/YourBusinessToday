<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { CisStatementMonth } from '$lib/data/books/cis/cisStatement';
	import { describeTaxMonth } from '$lib/data/books/cis/taxMonths';

	let { months, hrefOf }: { months: CisStatementMonth[]; hrefOf: (taxMonth: string) => string } = $props();

	const emptyMessage = 'No bill from this subcontractor has been paid with CIS taken yet. Take CIS on a bill from its cost page before paying it.';
	const columns: RecordsColumn<CisStatementMonth>[] = [
		{ key: 'taxMonth', label: 'Tax month', sortValue: (month) => month.taxMonth },
		{ key: 'gross', label: 'Gross', isFigure: true, sortValue: (month) => month.totals.gross },
		{ key: 'materials', label: 'Materials', isFigure: true, isWideOnly: true },
		{ key: 'deduction', label: 'CIS deducted', isFigure: true, sortValue: (month) => month.totals.deduction }
	];
</script>

<RecordsTable label="CIS statements" {columns} rows={months} keyOf={(month) => month.taxMonth} {emptyMessage} isCardsOnPhone>
	{#snippet cells(month)}
		<RecordsCell label="Tax month"><a href={hrefOf(month.taxMonth)} class="font-semibold underline">{describeTaxMonth(month.taxMonth)}</a></RecordsCell>
		<RecordsCell kind="figure" label="Gross">{formatPoundsAndPence(month.totals.gross)}</RecordsCell>
		<RecordsCell kind="figure" label="Materials" isWideOnly>{formatPoundsAndPence(month.totals.materials)}</RecordsCell>
		<RecordsCell kind="figure" label="CIS deducted">{formatPoundsAndPence(month.totals.deduction)}</RecordsCell>
	{/snippet}
</RecordsTable>
