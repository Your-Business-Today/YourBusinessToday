<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { pencePoundsOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { VariationLine } from '$lib/legacyArchives/jbb/variations/variationLines';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { lines, total, note }: { lines: VariationLine[]; total: number; note: string } = $props();

	const columns: RecordsColumn<VariationLine>[] = [
		{ key: 'costCode', label: 'Cost code' },
		{ key: 'description', label: 'Description', isWideOnly: true },
		{ key: 'quantity', label: 'Qty', isFigure: true },
		{ key: 'rate', label: 'Rate', isFigure: true, isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true }
	];
</script>

<p class="px-6 pt-3 text-sm text-ink-subtle">{note}</p>
<RecordsTable label="Line items" {columns} rows={lines} keyOf={(line) => String(line.position)} isDense isCardsOnPhone emptyMessage="No line items yet.">
	{#snippet cells(line)}
		<RecordsCell label="Cost code"><span class="font-mono">{line.costCode}</span></RecordsCell>
		<RecordsCell label="Description" isWideOnly><span class="whitespace-pre-wrap">{line.description}</span></RecordsCell>
		<RecordsCell kind="figure" label="Qty">{line.quantity}</RecordsCell>
		<RecordsCell kind="figure" label="Rate" isWideOnly>{pencePoundsOf(line.rate)}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{pencePoundsOf(line.amount)}</RecordsCell>
	{/snippet}
	{#snippet totals()}
		<RecordsCell label="Cost code">Total</RecordsCell>
		<RecordsCell isWideOnly>{''}</RecordsCell>
		<RecordsCell>{''}</RecordsCell>
		<RecordsCell isWideOnly>{''}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{pencePoundsOf(total)}</RecordsCell>
	{/snippet}
</RecordsTable>
