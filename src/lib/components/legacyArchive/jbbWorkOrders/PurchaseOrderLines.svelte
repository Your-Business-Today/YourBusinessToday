<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { roundedToPence } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { PurchaseOrderView } from '$lib/legacyArchives/jbb/workOrders/purchaseOrderView';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { purchaseOrder }: { purchaseOrder: PurchaseOrderView } = $props();

	type SheetLine = PurchaseOrderView['lines'][number];
	const { lines, linesTotal, paidTotal, value } = $derived(purchaseOrder);
	const columns: RecordsColumn<SheetLine>[] = [
		{ key: 'items', label: 'Items' },
		{ key: 'costType', label: 'Cost Types', isWideOnly: true },
		{ key: 'description', label: 'Description', isWideOnly: true },
		{ key: 'quantity', label: 'Qty/Unit', isFigure: true },
		{ key: 'unitCost', label: 'Unit Cost', isFigure: true, isWideOnly: true },
		{ key: 'price', label: 'Price', isFigure: true },
		{ key: 'paid', label: 'Paid', isFigure: true }
	];
	const remaining = $derived(roundedToPence(value - paidTotal));
</script>

{#if lines.length > 0}
	<RecordsTable label="Line items" {columns} rows={lines} keyOf={({ line }) => line.workOrderLineId} isDense isCardsOnPhone>
		{#snippet cells({ line, paid })}
			<RecordsCell label="Items">
				<span class="block text-ink">{line.title}</span>
				{#if line.costCode !== ''}<span class="block font-mono text-xs text-ink-subtle">{line.costCode}</span>{/if}
			</RecordsCell>
			<RecordsCell label="Cost Types" isWideOnly>{line.costType}</RecordsCell>
			<RecordsCell label="Description" isWideOnly><span class="whitespace-pre-wrap">{line.description}</span></RecordsCell>
			<RecordsCell kind="figure" label="Qty/Unit">{line.quantity} {line.unit}</RecordsCell>
			<RecordsCell kind="figure" label="Unit Cost" isWideOnly>{poundsOf(line.unitCost)}</RecordsCell>
			<RecordsCell kind="figure" label="Price">{poundsOf(line.lineTotal)}</RecordsCell>
			<RecordsCell kind="figure" label="Paid">{paid === 0 ? '–' : poundsOf(paid)}</RecordsCell>
		{/snippet}
		{#snippet totals()}
			<RecordsCell label="Items">Total</RecordsCell>
			<RecordsCell isWideOnly>{''}</RecordsCell>
			<RecordsCell isWideOnly>{''}</RecordsCell>
			<RecordsCell>{''}</RecordsCell>
			<RecordsCell isWideOnly>{''}</RecordsCell>
			<RecordsCell kind="figure" label="Price">{poundsOf(linesTotal)}</RecordsCell>
			<RecordsCell kind="figure" label="Paid">{poundsOf(paidTotal)}</RecordsCell>
		{/snippet}
	</RecordsTable>
	<p class="text-right text-sm font-semibold text-ink">Remaining Balance: {poundsOf(remaining)}</p>
{/if}
