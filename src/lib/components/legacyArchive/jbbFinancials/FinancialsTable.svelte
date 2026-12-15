<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import FinancialsFigureCell from './FinancialsFigureCell.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { FinancialsColumn } from '$lib/legacyArchives/jbb/financials/financialsColumns';
	import type { FinancialsLine } from '$lib/legacyArchives/jbb/financials/financialsLines';
	import type { LineFigures } from '$lib/legacyArchives/jbb/financials/lineFigures';

	let {
		label,
		figureColumns,
		lines,
		total
	}: { label: string; figureColumns: FinancialsColumn[]; lines: FinancialsLine[]; total: LineFigures } = $props();

	const columns: RecordsColumn<FinancialsLine>[] = $derived([
		{ key: 'code', label: 'Code' },
		{ key: 'name', label: 'Cost Centre' },
		...figureColumns.map(({ key, label, isWideOnly }) => ({ key, label, isFigure: true, isWideOnly }))
	]);
</script>

<RecordsTable {label} {columns} rows={lines} keyOf={(line) => line.key} isCardsOnPhone isDense emptyMessage="The export kept no cost centre figures for this project.">
	{#snippet cells(line)}
		<RecordsCell label="Code"><span class="font-mono">{line.code}</span></RecordsCell>
		<RecordsCell label="Cost Centre">
			<span class="block font-semibold">{line.name}</span>
			{#if line.isGroup}<span class="block text-xs text-ink-subtle">{line.codes.join(', ')}</span>{/if}
			{#if line.isPackage}<Badge label="Package" tone="progress" />{/if}
			{#if line.isLocked}<Badge label="Locked" tone="neutral" />{/if}
		</RecordsCell>
		{#each figureColumns as column (column.key)}
			<FinancialsFigureCell {column} figures={line.figures} isDashed={line.dashedColumns.includes(column.key)} />
		{/each}
	{/snippet}
	{#snippet totals()}
		<RecordsCell>{''}</RecordsCell>
		<RecordsCell label="Cost Centre">Total</RecordsCell>
		{#each figureColumns as column (column.key)}
			<FinancialsFigureCell {column} figures={total} isTotal />
		{/each}
	{/snippet}
</RecordsTable>
