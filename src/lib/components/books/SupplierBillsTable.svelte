<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';
	import BillDetailsCell from './BillDetailsCell.svelte';

	let { bills }: { bills: SupplierBill[] } = $props();

	const emptyMessage = 'No cost from this supplier is in the books yet.';
	const dayOrDash = (day: string | null) => (day === null ? '—' : formatBritishDate(day));
	const columns: RecordsColumn<SupplierBill>[] = [
		{ key: 'date', label: 'Dated', sortValue: (bill) => bill.expenseDate },
		{ key: 'description', label: 'For', isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true, sortValue: (bill) => bill.amount },
		{ key: 'reference', label: 'Reference', sortValue: (bill) => bill.reference },
		{ key: 'due', label: 'Falls due', sortValue: (bill) => bill.dueOn ?? '' },
		{ key: 'paid', label: 'Paid on', sortValue: (bill) => bill.paidOn ?? '' },
		{ key: 'file', label: 'Bill', isWideOnly: true },
		{ key: 'change', label: 'Change' }
	];
</script>

<RecordsTable label="Bills" {columns} rows={bills} keyOf={(bill) => bill.expenseId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(bill)}
		<RecordsCell label="Dated">{formatBritishDate(bill.expenseDate)}</RecordsCell>
		<RecordsCell label="For" isWideOnly>{bill.description}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{formatPoundsAndPence(bill.amount)}</RecordsCell>
		<RecordsCell label="Reference">{bill.reference}</RecordsCell>
		<RecordsCell label="Falls due">{dayOrDash(bill.dueOn)}</RecordsCell>
		<RecordsCell label="Paid on">{dayOrDash(bill.paidOn)}</RecordsCell>
		<RecordsCell label="Bill" isWideOnly>
			{#if bill.fileUrl !== ''}<a href={bill.fileUrl} target="_blank" rel="noopener noreferrer" class="underline">Open</a>{/if}
		</RecordsCell>
		<RecordsCell label="Change"><BillDetailsCell {bill} /></RecordsCell>
	{/snippet}
</RecordsTable>
