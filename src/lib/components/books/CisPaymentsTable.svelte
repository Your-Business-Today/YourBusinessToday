<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { CisPayment } from '$lib/data/books/cis/cisStatement';

	let { payments, hrefOf }: { payments: CisPayment[]; hrefOf: (expenseId: string) => string } = $props();

	const emptyMessage = 'No payment was made to this subcontractor in the tax month. Its bills are paid from the Payables page.';
	const columns: RecordsColumn<CisPayment>[] = [
		{ key: 'paidOn', label: 'Paid', sortValue: (payment) => payment.paidOn },
		{ key: 'bill', label: 'Bill', isWideOnly: true },
		{ key: 'gross', label: 'Gross', isFigure: true },
		{ key: 'materials', label: 'Materials', isFigure: true },
		{ key: 'deduction', label: 'CIS deducted', isFigure: true },
		{ key: 'paidNet', label: 'Paid to them', isFigure: true }
	];
</script>

<RecordsTable label="Payments" {columns} rows={payments} keyOf={(payment) => payment.expenseId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(payment)}
		<RecordsCell label="Paid"><a href={hrefOf(payment.expenseId)} class="font-semibold underline">{formatBritishDate(payment.paidOn)}</a></RecordsCell>
		<RecordsCell label="Bill" isWideOnly>{[payment.description, payment.reference].filter((part) => part !== '').join(', ')}</RecordsCell>
		<RecordsCell kind="figure" label="Gross">{formatPoundsAndPence(payment.gross)}</RecordsCell>
		<RecordsCell kind="figure" label="Materials">{formatPoundsAndPence(payment.materials)}</RecordsCell>
		<RecordsCell kind="figure" label="CIS deducted">{formatPoundsAndPence(payment.deduction)}</RecordsCell>
		<RecordsCell kind="figure" label="Paid to them">{formatPoundsAndPence(payment.paidNet)}</RecordsCell>
	{/snippet}
</RecordsTable>
