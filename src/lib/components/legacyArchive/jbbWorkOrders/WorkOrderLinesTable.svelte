<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import { purchaseOrderHrefOf } from '$lib/legacyArchives/jbb/workOrders/workOrderLinks';
	import type { OrderLineRow } from '$lib/legacyArchives/jbb/workOrders/workOrderLines';
	import type { WorkOrdersTab } from '$lib/legacyArchives/jbb/workOrders/workOrdersTab';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import OrderStatusBadges from './OrderStatusBadges.svelte';

	let { projectId, tab, rows }: { projectId: string; tab: WorkOrdersTab; rows: OrderLineRow[] } = $props();

	const { grouping, listings, centreNames } = $derived(tab);
	const isBySupplier = $derived(grouping === 'supplier');
	const columns: RecordsColumn<OrderLineRow>[] = $derived([
		{ key: 'order', label: 'Order' },
		{ key: 'other', label: isBySupplier ? 'Cost centre' : 'Supplier' },
		{ key: 'line', label: 'Line' },
		{ key: 'status', label: 'Status', isWideOnly: true },
		{ key: 'total', label: 'Total', isFigure: true },
		{ key: 'paid', label: 'Paid', isFigure: true }
	]);
	const unknownPaidTitle = 'No bill is linked to this order, so nothing is known about what has been paid';
	const centreNameOf = (row: OrderLineRow) => centreNames[row.costCode.toLowerCase()];
</script>

<RecordsTable label="Work order lines" {columns} {rows} keyOf={(row) => row.workOrderLineId} isDense isCardsOnPhone>
	{#snippet cells(row)}
		{@const { line, order } = row}
		{@const listing = listings[order.workOrderId]}
		{@const centreName = centreNameOf(row)}
		<RecordsCell kind="link" label="Order" href={purchaseOrderHrefOf(projectId, order.workOrderId)}>
			<span class="font-mono" title={order.title}>{order.reference}</span>
		</RecordsCell>
		<RecordsCell label={isBySupplier ? 'Cost centre' : 'Supplier'}>
			{#if isBySupplier}
				<span class="font-mono">{line.costCode || '—'}</span>
				<span class={centreName === undefined ? 'italic' : ''}>{centreName ?? 'not in the cost-code master'}</span>
			{:else}
				{listing?.supplierName}
			{/if}
		</RecordsCell>
		<RecordsCell label="Line"><span title={line.description}>{line.title}</span></RecordsCell>
		<RecordsCell kind="status" label="Status" isWideOnly>
			{#if listing !== undefined}<OrderStatusBadges {listing} />{/if}
		</RecordsCell>
		<RecordsCell kind="figure" label="Total">{poundsOf(line.lineTotal)}</RecordsCell>
		<RecordsCell kind="figure" label="Paid">
			{#if row.isPaymentKnown}
				{row.paid === 0 ? '–' : poundsOf(row.paid)}
			{:else}
				<span class="text-ink-subtle" title={unknownPaidTitle}>–</span>
			{/if}
		</RecordsCell>
	{/snippet}
</RecordsTable>
