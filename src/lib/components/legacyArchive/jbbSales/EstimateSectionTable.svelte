<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptPoundsOf, keptTextOf, pencePoundsOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { BreakdownLine, BreakdownSection } from '$lib/legacyArchives/jbb/sales/estimateBreakdown';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { section }: { section: BreakdownSection } = $props();

	const columns: RecordsColumn<BreakdownLine>[] = [
		{ key: 'code', label: 'Code', isWideOnly: true },
		{ key: 'description', label: 'Description' },
		{ key: 'quantity', label: 'Qty', isFigure: true },
		{ key: 'unit', label: 'Unit', isWideOnly: true },
		{ key: 'rate', label: 'Rate', isFigure: true, isWideOnly: true },
		{ key: 'total', label: 'Total', isFigure: true }
	];
	const headingClasses = $derived(section.isProvisional ? 'text-negative' : 'text-ink');
</script>

<div class="flex items-baseline justify-between gap-2 px-6 pt-4">
	<h2 class="text-base font-semibold {headingClasses}">
		{section.name}{#if section.isProvisional}<span class="ml-2 text-xs font-medium">Provisional</span>{/if}
	</h2>
	<span class="font-figures text-sm font-medium text-ink">{pencePoundsOf(section.total)}</span>
</div>
<RecordsTable label={section.name} {columns} rows={section.lines} keyOf={(line) => line.lineId} emptyMessage="No lines in this section.">
	{#snippet cells(line)}
		<RecordsCell label="Code" isWideOnly>{keptTextOf(line.costCode)}</RecordsCell>
		<RecordsCell label="Description">{line.description}</RecordsCell>
		<RecordsCell kind="figure" label="Qty">{line.quantity}</RecordsCell>
		<RecordsCell label="Unit" isWideOnly>{line.unit}</RecordsCell>
		<RecordsCell kind="figure" label="Rate" isWideOnly>{keptPoundsOf(line.unitPrice)}</RecordsCell>
		<RecordsCell kind="figure" label="Total">{keptPoundsOf(line.total)}</RecordsCell>
	{/snippet}
</RecordsTable>
