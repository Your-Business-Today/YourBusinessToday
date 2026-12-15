<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { tableDayOf } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowDisplay';
	import type { UnallocatedSiteBill } from '$lib/legacyArchives/jbb/finance/cashflow/unallocatedSiteBills';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';

	let { bills }: { bills: UnallocatedSiteBill[] } = $props();

	type NumberedBill = UnallocatedSiteBill & { place: number };

	const columns: RecordsColumn<NumberedBill>[] = [
		{ key: 'date', label: 'Date' },
		{ key: 'supplier', label: 'Supplier' },
		{ key: 'invoice', label: 'Invoice' },
		{ key: 'status', label: 'Xero status', isWideOnly: true },
		{ key: 'outstandingNet', label: 'Outstanding net £', isFigure: true },
		{ key: 'outstandingGross', label: 'Outstanding gross £', isFigure: true }
	];
	const rows = $derived(bills.map((bill, place) => ({ ...bill, place })));
	const netTotal = $derived(bills.reduce((sum, bill) => sum + bill.outstandingNet, 0));
	const grossTotal = $derived(bills.reduce((sum, bill) => sum + bill.outstandingGross, 0));
</script>

<h4 class="mt-4 text-sm font-semibold text-ink">In Xero for this site but not yet allocated in JBB Portal — not counted above</h4>
<p class="mb-2 text-xs text-ink-subtle">Allocate these on the Xero allocation screen and they move into the table above on the next load.</p>
<RecordsTable label="Unallocated site bills" {columns} {rows} keyOf={(bill) => String(bill.place)} isCardsOnPhone isDense>
	{#snippet cells(bill)}
		<RecordsCell label="Date">{tableDayOf(bill.date)}</RecordsCell>
		<RecordsCell label="Supplier">{bill.supplier}</RecordsCell>
		<RecordsCell label="Invoice">{bill.invoiceNumber}</RecordsCell>
		<RecordsCell label="Xero status" isWideOnly>{bill.invoiceStatus}</RecordsCell>
		<RecordsCell kind="figure" label="Outstanding net £">{poundsOf(bill.outstandingNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Outstanding gross £">{poundsOf(bill.outstandingGross)}</RecordsCell>
	{/snippet}
	{#snippet totals()}
		<RecordsCell label="Date">{''}</RecordsCell>
		<RecordsCell label="Supplier">Total — awaiting allocation</RecordsCell>
		<RecordsCell label="Invoice">{''}</RecordsCell>
		<RecordsCell label="Xero status" isWideOnly>{''}</RecordsCell>
		<RecordsCell kind="figure" label="Outstanding net £">{poundsOf(netTotal)}</RecordsCell>
		<RecordsCell kind="figure" label="Outstanding gross £">{poundsOf(grossTotal)}</RecordsCell>
	{/snippet}
</RecordsTable>
