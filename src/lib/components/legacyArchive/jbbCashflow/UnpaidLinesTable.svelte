<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { tableDayOf } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowDisplay';
	import { unpaidTotalsOf, type UnpaidPurchaseLine } from '$lib/legacyArchives/jbb/finance/cashflow/unpaidPurchaseLines';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';

	let { lines }: { lines: UnpaidPurchaseLine[] } = $props();

	const columns: RecordsColumn<UnpaidPurchaseLine>[] = [
		{ key: 'date', label: 'Date' },
		{ key: 'supplier', label: 'Supplier' },
		{ key: 'invoice', label: 'Invoice' },
		{ key: 'centre', label: 'Centre', isWideOnly: true },
		{ key: 'status', label: 'Xero status', isWideOnly: true },
		{ key: 'net', label: 'Line net £', isFigure: true, isWideOnly: true },
		{ key: 'settled', label: 'Settled £', isFigure: true, isWideOnly: true },
		{ key: 'outstandingNet', label: 'Outstanding net £', isFigure: true },
		{ key: 'outstandingGross', label: 'Outstanding gross £', isFigure: true }
	];
	const totalsOf = $derived(unpaidTotalsOf(lines));
	const statusOf = (line: UnpaidPurchaseLine) => (line.isPartPaid ? `${line.invoiceStatus} · part-paid` : line.invoiceStatus);
</script>

<RecordsTable
	label="Unpaid Xero purchase lines"
	{columns}
	rows={lines}
	keyOf={(line) => line.lineId}
	isCardsOnPhone
	isDense
	emptyMessage="Nothing is owed on this project's allocated Xero purchase lines, and no unpaid bills are tracked to its site awaiting allocation."
>
	{#snippet cells(line)}
		<RecordsCell label="Date">{tableDayOf(line.date)}</RecordsCell>
		<RecordsCell label="Supplier">
			{line.supplier}
			{#if line.isSplit}<Badge label="Split" tone="neutral" />{/if}
		</RecordsCell>
		<RecordsCell label="Invoice">{line.invoiceNumber}</RecordsCell>
		<RecordsCell label="Centre" isWideOnly><span class="font-mono">{line.centre}</span></RecordsCell>
		<RecordsCell label="Xero status" isWideOnly>{statusOf(line)}</RecordsCell>
		<RecordsCell kind="figure" label="Line net £" isWideOnly>{poundsOf(line.net)}</RecordsCell>
		<RecordsCell kind="figure" label="Settled £" isWideOnly>{poundsOf(line.settledNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Outstanding net £">{poundsOf(line.outstandingNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Outstanding gross £">{poundsOf(line.outstandingGross)}</RecordsCell>
	{/snippet}
	{#snippet totals()}
		<RecordsCell label="Date">{''}</RecordsCell>
		<RecordsCell label="Supplier">Total — allocated to this project</RecordsCell>
		<RecordsCell label="Invoice">{''}</RecordsCell>
		<RecordsCell label="Centre" isWideOnly>{''}</RecordsCell>
		<RecordsCell label="Xero status" isWideOnly>{''}</RecordsCell>
		<RecordsCell kind="figure" label="Line net £" isWideOnly>{poundsOf(totalsOf.net)}</RecordsCell>
		<RecordsCell kind="figure" label="Settled £" isWideOnly>{poundsOf(totalsOf.settledNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Outstanding net £">{poundsOf(totalsOf.outstandingNet)}</RecordsCell>
		<RecordsCell kind="figure" label="Outstanding gross £">{poundsOf(totalsOf.outstandingGross)}</RecordsCell>
	{/snippet}
</RecordsTable>
