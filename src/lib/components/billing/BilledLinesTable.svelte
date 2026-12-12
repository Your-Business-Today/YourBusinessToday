<script lang="ts">
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatPoundsAndPence, sumMoney } from '$lib/data/books/money';
	import { isAnyLineCharged, lineTotalsOf } from '$lib/data/billing/billedLineVat';
	import { lineVatRateShortWords } from '$lib/data/vat/lineVatRates';
	import type { BilledInvoice, BilledLine } from '$lib/data/billing/billedInvoice';

	let { invoice }: { invoice: Pick<BilledInvoice, 'printedNumber' | 'lines' | 'total'> } = $props();

	const isCharged = $derived(isAnyLineCharged(invoice.lines));
	const lineTotals = $derived(lineTotalsOf(invoice.lines));
	const vatColumns: RecordsColumn<BilledLine>[] = [
		{ key: 'vatRate', label: 'VAT rate', isFigure: true, isWideOnly: true },
		{ key: 'vat', label: 'VAT', isFigure: true },
		{ key: 'withVat', label: 'With VAT', isFigure: true }
	];
	const columns: RecordsColumn<BilledLine>[] = $derived([
		{ key: 'description', label: 'Description' },
		{ key: 'quantity', label: 'Quantity', isFigure: true, isWideOnly: true },
		{ key: 'unitPrice', label: 'Unit price', isFigure: true, isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true, isWideOnly: isCharged },
		...(isCharged ? vatColumns : [])
	]);
</script>

<div class="overflow-x-auto">
	<RecordsTable label={`Lines of invoice ${invoice.printedNumber}`} {columns} rows={invoice.lines} keyOf={(line) => line.id}>
		{#snippet cells(line)}
			<RecordsCell>{line.description}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly>{line.quantity}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly>{formatPoundsAndPence(line.unitPrice)}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly={isCharged}>{formatPoundsAndPence(line.amount)}</RecordsCell>
			{#if isCharged}
				<RecordsCell kind="figure" isWideOnly>{lineVatRateShortWords[line.vatRate]}</RecordsCell>
				<RecordsCell kind="figure">{formatPoundsAndPence(line.vat)}</RecordsCell>
				<RecordsCell kind="figure">{formatPoundsAndPence(sumMoney([line.amount, line.vat]))}</RecordsCell>
			{/if}
		{/snippet}
		{#snippet totals()}
			<RecordsCell>{isCharged ? 'Totals' : 'Total'}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly>{''}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly>{''}</RecordsCell>
			<RecordsCell kind="figure" isWideOnly={isCharged}>{formatPoundsAndPence(isCharged ? lineTotals.net : invoice.total)}</RecordsCell>
			{#if isCharged}
				<RecordsCell kind="figure" isWideOnly>{''}</RecordsCell>
				<RecordsCell kind="figure">{formatPoundsAndPence(lineTotals.vat)}</RecordsCell>
				<RecordsCell kind="figure">{formatPoundsAndPence(invoice.total)}</RecordsCell>
			{/if}
		{/snippet}
	</RecordsTable>
</div>
