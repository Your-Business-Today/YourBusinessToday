<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { poundsOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import type { PurchaseOrderView } from '$lib/legacyArchives/jbb/workOrders/purchaseOrderView';

	let { purchaseOrder }: { purchaseOrder: PurchaseOrderView } = $props();

	const { supplierName, supplierLines, jobName, jobLines, title, scheduledCompletion, value } = $derived(purchaseOrder);
	const parties = $derived([
		{ heading: 'Sub/Vendor', name: supplierName, lines: supplierLines },
		{ heading: 'Job', name: jobName, lines: jobLines }
	]);
	const columns: RecordsColumn<PurchaseOrderView>[] = [
		{ key: 'title', label: 'PO Title' },
		{ key: 'completion', label: 'Scheduled Completion' },
		{ key: 'price', label: 'Total Price', isFigure: true }
	];
</script>

<div class="grid gap-4 sm:grid-cols-2">
	{#each parties as party (party.heading)}
		<section class="flex flex-col gap-1 text-sm">
			<h3 class="text-ink-subtle">{party.heading}</h3>
			<span class="font-semibold text-ink">{party.name || '—'}</span>
			{#each party.lines as line (line)}<span class="text-ink-muted">{line}</span>{/each}
		</section>
	{/each}
</div>
<RecordsTable label="Order" {columns} rows={[purchaseOrder]} keyOf={(order) => order.reference}>
	{#snippet cells()}
		<RecordsCell label="PO Title">{title}</RecordsCell>
		<RecordsCell label="Scheduled Completion">{scheduledCompletion}</RecordsCell>
		<RecordsCell kind="figure" label="Total Price">{poundsOf(value)}</RecordsCell>
	{/snippet}
</RecordsTable>
