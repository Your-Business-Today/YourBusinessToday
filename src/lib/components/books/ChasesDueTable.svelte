<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { CustomerDueToChase } from '$lib/data/books/chases/chaseStanding';

	let { due, hrefOf }: { due: CustomerDueToChase[]; hrefOf: (customerId: string) => string } = $props();

	const emptyMessage = 'Nobody is due to chase today.';
	const numbersOf = (customer: CustomerDueToChase) => customer.invoices.map((invoice) => invoice.printedNumber).join(', ');
	const columns: RecordsColumn<CustomerDueToChase>[] = [
		{ key: 'customer', label: 'Customer', sortValue: (customer) => customer.customerName },
		{ key: 'invoices', label: 'Invoices', isWideOnly: true },
		{ key: 'oldest', label: 'Oldest due', sortValue: (customer) => customer.oldestDueDate },
		{ key: 'owed', label: 'Owed', isFigure: true, sortValue: (customer) => customer.owed }
	];
</script>

<RecordsTable label="Customers due to chase" {columns} rows={due} keyOf={(customer) => customer.customerId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(customer)}
		<RecordsCell label="Customer"><a href={hrefOf(customer.customerId)} class="underline">{customer.customerName}</a></RecordsCell>
		<RecordsCell label="Invoices" isWideOnly>{numbersOf(customer)}</RecordsCell>
		<RecordsCell label="Oldest due">{formatBritishDate(customer.oldestDueDate)}</RecordsCell>
		<RecordsCell kind="figure" label="Owed">{formatPoundsAndPence(customer.owed)}</RecordsCell>
	{/snippet}
</RecordsTable>
