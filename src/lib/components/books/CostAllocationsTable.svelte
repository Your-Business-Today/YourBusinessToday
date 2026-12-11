<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { CostAllocation } from '$lib/data/books/costMapping/costMapping';

	let { allocations, invoiceHrefOf }: { allocations: CostAllocation[]; invoiceHrefOf: (invoiceId: string) => string } = $props();

	const emptyMessage = 'This cost is not mapped to any invoice yet.';
	const columns: RecordsColumn<CostAllocation>[] = [
		{ key: 'printedNumber', label: 'Invoice' },
		{ key: 'customerName', label: 'Customer' },
		{ key: 'amount', label: 'Carries', isFigure: true }
	];
</script>

<RecordsTable label="Invoices this cost is mapped to" {columns} rows={allocations} keyOf={(allocation) => allocation.invoiceId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(allocation)}
		<RecordsCell label="Invoice"><a href={invoiceHrefOf(allocation.invoiceId)} class="underline">{allocation.printedNumber}</a></RecordsCell>
		<RecordsCell label="Customer">{allocation.customerName}</RecordsCell>
		<RecordsCell kind="figure" label="Carries">{formatPoundsAndPence(allocation.amount)}</RecordsCell>
	{/snippet}
</RecordsTable>
