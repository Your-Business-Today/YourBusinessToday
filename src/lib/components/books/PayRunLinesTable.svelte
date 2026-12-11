<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { PayRunLine } from '$lib/data/books/payRuns/payRun';

	let { lines }: { lines: PayRunLine[] } = $props();

	const paidWords = (line: PayRunLine) => (line.paidOn === null ? 'Not paid yet' : formatBritishDate(line.paidOn));
	const columns: RecordsColumn<PayRunLine>[] = [
		{ key: 'payee', label: 'Payee', sortValue: (line) => line.payee },
		{ key: 'description', label: 'For', isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true, sortValue: (line) => line.amount },
		{ key: 'paidOn', label: 'Paid', sortValue: (line) => line.paidOn ?? '' }
	];
</script>

<RecordsTable label="Bills in the run" {columns} rows={lines} keyOf={(line) => line.expenseId} emptyMessage="This run holds no bill." isCardsOnPhone>
	{#snippet cells(line)}
		<RecordsCell label="Payee">{line.payee}</RecordsCell>
		<RecordsCell label="For" isWideOnly>{line.description}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{formatPoundsAndPence(line.amount)}</RecordsCell>
		<RecordsCell label="Paid">{paidWords(line)}</RecordsCell>
	{/snippet}
</RecordsTable>
