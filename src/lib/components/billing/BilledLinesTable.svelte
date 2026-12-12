<script lang="ts">
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { isAnyLineCharged, lineTotalsOf } from '$lib/data/billing/billedLineVat';
	import type { BilledInvoice, BilledLine } from '$lib/data/billing/billedInvoice';

	let { invoice }: { invoice: Pick<BilledInvoice, 'printedNumber' | 'lines' | 'total'> } = $props();

	const isCharged = $derived(isAnyLineCharged(invoice.lines));
	const lineTotals = $derived(lineTotalsOf(invoice.lines));
	const vatColumn: RecordsColumn<BilledLine> = { key: 'vat', label: 'VAT', isFigure: true };
	const columns: RecordsColumn<BilledLine>[] = $derived([
		{ key: 'description', label: 'Description' },
		{ key: 'quantity', label: 'Quantity', isFigure: true, isWideOnly: true },
		{ key: 'unitPrice', label: 'Unit price', isFigure: true, isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true },
		...(isCharged ? [vatColumn] : [])
	]);
</script>

<div class="overflow-x-auto">
	<RecordsTable label={`Lines of invoice ${invoice.printedNumber}`} {columns} rows={invoice.lines} keyOf={(line) => line.id}>
		{#snippet cells(line)}
			<RecordsCell>{line.description}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly>{line.quantity}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly>{formatPoundsAndPence(line.unitPrice)}</RecordsCell>
			<RecordsCell kind="figure">{formatPoundsAndPence(line.amount)}</RecordsCell>
			{#if isCharged}
				<RecordsCell kind="figure">{formatPoundsAndPence(line.vat)}</RecordsCell>
			{/if}
		{/snippet}
		{#snippet totals()}
			<RecordsCell>{isCharged ? 'Totals' : 'Total'}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly>{''}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly>{''}</RecordsCell>
			<RecordsCell kind="figure">{formatPoundsAndPence(isCharged ? lineTotals.net : invoice.total)}</RecordsCell>
			{#if isCharged}
				<RecordsCell kind="figure">{formatPoundsAndPence(lineTotals.vat)}</RecordsCell>
			{/if}
		{/snippet}
	</RecordsTable>
</div>
{#if isCharged}
	<p class="text-right font-display text-sm font-semibold text-ink">Total including VAT {formatPoundsAndPence(invoice.total)}</p>
{/if}
