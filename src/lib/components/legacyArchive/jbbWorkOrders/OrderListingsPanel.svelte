<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import { purchaseOrderHrefOf } from '$lib/legacyArchives/jbb/workOrders/workOrderLinks';
	import type { OrderListing } from '$lib/legacyArchives/jbb/workOrders/workOrdersTab';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import OrderStatusBadges from './OrderStatusBadges.svelte';

	let { projectId, heading, listings }: { projectId: string; heading: string; listings: OrderListing[] } = $props();

	const columns: RecordsColumn<OrderListing>[] = [
		{ key: 'reference', label: 'Order' },
		{ key: 'title', label: 'Title' },
		{ key: 'supplier', label: 'Supplier' },
		{ key: 'status', label: 'Status', isWideOnly: true },
		{ key: 'value', label: 'Value', isFigure: true }
	];
</script>

{#if listings.length > 0}
	<section class="flex flex-col gap-2">
		<h2 class="text-base font-semibold text-ink">{heading} ({listings.length})</h2>
		<RecordsTable label={heading} {columns} rows={listings} keyOf={(listing) => listing.workOrderId} isDense isCardsOnPhone>
			{#snippet cells(listing)}
				<RecordsCell kind="link" label="Order" href={purchaseOrderHrefOf(projectId, listing.workOrderId)}>
					<span class="font-mono">{listing.reference}</span>
				</RecordsCell>
				<RecordsCell label="Title">{listing.title || '—'}</RecordsCell>
				<RecordsCell label="Supplier">{listing.supplierName}</RecordsCell>
				<RecordsCell kind="status" label="Status" isWideOnly><OrderStatusBadges {listing} /></RecordsCell>
				<RecordsCell kind="figure" label="Value">{poundsOf(listing.value)}</RecordsCell>
			{/snippet}
		</RecordsTable>
	</section>
{/if}
