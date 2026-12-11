<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { ageBandLabels, ageBands, type AgeBand } from '$lib/data/books/agedDebts/ageBands';
	import type { CustomerDebts } from '$lib/data/books/agedDebts/agedDebts';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { booksCustomerDebtsPathOf, customerStatementPdfPathOf } from '$lib/data/books/page/agedDebtPaths';

	let { customers, organisationId }: { customers: CustomerDebts[]; organisationId: string } = $props();

	const emptyMessage = 'No customer owes anything: every issued invoice is paid.';
	const bandOf = (debts: CustomerDebts, band: AgeBand) => debts.bands[band];
	const bandColumns: RecordsColumn<CustomerDebts>[] = ageBands.map((band) => ({ key: band, label: ageBandLabels[band], isFigure: true, isWideOnly: true, sortValue: (debts) => bandOf(debts, band) }));
	const columns: RecordsColumn<CustomerDebts>[] = [
		{ key: 'customer', label: 'Customer', sortValue: (debts) => debts.customerName },
		...bandColumns,
		{ key: 'total', label: 'Total', isFigure: true, sortValue: (debts) => debts.total },
		{ key: 'statement', label: 'Statement' }
	];
</script>

<RecordsTable label="Aged debts by customer" {columns} rows={customers} keyOf={(debts) => debts.customerId} {emptyMessage} isCardsOnPhone>
	{#snippet cells(debts)}
		<RecordsCell label="Customer"><a href={booksCustomerDebtsPathOf(organisationId, debts.customerId)} class="underline">{debts.customerName}</a></RecordsCell>
		{#each ageBands as band (band)}
			<RecordsCell kind="figure" label={ageBandLabels[band]} isWideOnly>{formatPoundsAndPence(bandOf(debts, band))}</RecordsCell>
		{/each}
		<RecordsCell kind="figure" label="Total">{formatPoundsAndPence(debts.total)}</RecordsCell>
		<RecordsCell label="Statement"><a href={customerStatementPdfPathOf(organisationId, debts.customerId)} class="underline" download>PDF</a></RecordsCell>
	{/snippet}
</RecordsTable>
