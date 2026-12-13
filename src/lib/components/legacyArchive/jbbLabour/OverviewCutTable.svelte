<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { daysOf, wholePoundsOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import type { OverviewCut } from '$lib/legacyArchives/jbb/labour/overviewCuts';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { label, nameLabel, cuts, hasTrade = false }: { label: string; nameLabel: string; cuts: OverviewCut[]; hasTrade?: boolean } = $props();

	const columns: RecordsColumn<OverviewCut>[] = $derived([
		{ key: 'name', label: nameLabel },
		...(hasTrade ? [{ key: 'trade', label: 'Trade', isWideOnly: true }] : []),
		{ key: 'days', label: 'Days', isFigure: true },
		{ key: 'cost', label: 'Cost', isFigure: true }
	]);
</script>

<RecordsTable {label} {columns} rows={cuts} keyOf={(cut) => cut.key} emptyMessage="No timesheets that month.">
	{#snippet cells(cut)}
		<RecordsCell label={nameLabel}>{cut.name}</RecordsCell>
		{#if hasTrade}<RecordsCell label="Trade" isWideOnly>{cut.trade}</RecordsCell>{/if}
		<RecordsCell kind="figure" label="Days">{daysOf(cut.days)}</RecordsCell>
		<RecordsCell kind="figure" label="Cost">{wholePoundsOf(cut.cost)}</RecordsCell>
	{/snippet}
</RecordsTable>
