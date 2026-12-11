<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { SupplierBill } from '$lib/data/books/suppliers/supplierRegister';

	let { bills }: { bills: SupplierBill[] } = $props();

	const columns: RecordsColumn<SupplierBill>[] = [
		{ key: 'expenseDate', label: 'Day', sortValue: (bill) => bill.expenseDate },
		{ key: 'reference', label: 'Reference' },
		{ key: 'description', label: 'For', isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true, sortValue: (bill) => bill.amount }
	];
</script>

<RecordsTable label="Owed in the books, not on the statement" {columns} rows={bills} keyOf={(bill) => bill.expenseId} emptyMessage="None: every bill owed on the day is on the statement." isCardsOnPhone>
	{#snippet cells(bill)}
		<RecordsCell label="Day">{formatBritishDate(bill.expenseDate)}</RecordsCell>
		<RecordsCell label="Reference">{bill.reference}</RecordsCell>
		<RecordsCell label="For" isWideOnly>{bill.description}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{formatPoundsAndPence(bill.amount)}</RecordsCell>
	{/snippet}
</RecordsTable>
