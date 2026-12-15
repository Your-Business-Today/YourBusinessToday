<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { InventoryRow } from '$lib/legacyArchives/jbb/stock/inventoryItems';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { items }: { items: InventoryRow[] } = $props();

	const columns: RecordsColumn<InventoryRow>[] = [
		{ key: 'reference', label: 'Ref' },
		{ key: 'product', label: 'Product' },
		{ key: 'details', label: 'Details', isWideOnly: true },
		{ key: 'location', label: 'Location' },
		{ key: 'added', label: 'Added', isWideOnly: true }
	];
</script>

<RecordsTable label="Inventory" {columns} rows={items} keyOf={(item) => item.inventoryItemId} isCardsOnPhone emptyMessage="No inventory on this project.">
	{#snippet cells(item)}
		<RecordsCell label="Ref"><span class="font-mono">{item.reference || '—'}</span></RecordsCell>
		<RecordsCell label="Product">{item.product}</RecordsCell>
		<RecordsCell label="Details" isWideOnly>{item.details}</RecordsCell>
		<RecordsCell label="Location"><span title={item.locationDetails}>{item.location}</span></RecordsCell>
		<RecordsCell label="Added" isWideOnly>{item.added}</RecordsCell>
	{/snippet}
</RecordsTable>
