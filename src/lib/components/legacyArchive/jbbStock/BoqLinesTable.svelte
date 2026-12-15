<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { billTotalOf, type BoqLineRow } from '$lib/legacyArchives/jbb/stock/boqLines';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { lines }: { lines: BoqLineRow[] } = $props();

	const columns: RecordsColumn<BoqLineRow>[] = [
		{ key: 'description', label: 'Description' },
		{ key: 'discipline', label: 'Discipline', isWideOnly: true },
		{ key: 'costCode', label: 'Cost code', isWideOnly: true },
		{ key: 'quantity', label: 'Quantity', isFigure: true },
		{ key: 'unit', label: 'Unit' },
		{ key: 'rate', label: 'Rate', isFigure: true },
		{ key: 'total', label: 'Total', isFigure: true },
		{ key: 'supplier', label: 'Supplier', isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
	const lineCount = $derived(lines.length);
	const billTotal = $derived(billTotalOf(lines));
</script>

<RecordsTable label="Bill of quantities" {columns} rows={lines} keyOf={(line) => line.boqLineItemId} isCardsOnPhone emptyMessage="No lines on this job's bill of quantities yet.">
	{#snippet cells(line)}
		<RecordsCell label="Description">{line.description}</RecordsCell>
		<RecordsCell label="Discipline" isWideOnly>{line.discipline}</RecordsCell>
		<RecordsCell label="Cost code" isWideOnly><span class="font-mono">{line.costCode || '—'}</span></RecordsCell>
		<RecordsCell kind="figure" label="Quantity">{line.quantity}</RecordsCell>
		<RecordsCell label="Unit">{line.unit}</RecordsCell>
		<RecordsCell kind="figure" label="Rate">{line.rate}</RecordsCell>
		<RecordsCell kind="figure" label="Total">{line.total}</RecordsCell>
		<RecordsCell label="Supplier" isWideOnly>{line.supplier || '—'}</RecordsCell>
		<RecordsCell label="Status">{line.status}</RecordsCell>
	{/snippet}
	{#snippet totals()}
		<RecordsCell label="Description">Bill total ({lineCount} lines)</RecordsCell>
		<RecordsCell label="Discipline" isWideOnly>{''}</RecordsCell>
		<RecordsCell label="Cost code" isWideOnly>{''}</RecordsCell>
		<RecordsCell kind="figure" label="Quantity">{''}</RecordsCell>
		<RecordsCell label="Unit">{''}</RecordsCell>
		<RecordsCell kind="figure" label="Rate">{''}</RecordsCell>
		<RecordsCell kind="figure" label="Total">{billTotal}</RecordsCell>
		<RecordsCell label="Supplier" isWideOnly>{''}</RecordsCell>
		<RecordsCell label="Status">{''}</RecordsCell>
	{/snippet}
</RecordsTable>
