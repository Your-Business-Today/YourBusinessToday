<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import FinancialsFigureCell from './FinancialsFigureCell.svelte';
	import { financialsColumns } from '$lib/legacyArchives/jbb/financials/financialsColumns';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import type { FinancialsLine } from '$lib/legacyArchives/jbb/financials/financialsLines';
	import type { LineFigures } from '$lib/legacyArchives/jbb/financials/lineFigures';

	let { lines, total }: { lines: FinancialsLine[]; total: LineFigures } = $props();

	let isEveryCentreShown = $state(false);

	const shownLines = $derived(lines.filter((line) => isEveryCentreShown || line.isGroup || line.figures.hasAnyValue));
	const hiddenCount = $derived(lines.length - lines.filter((line) => line.isGroup || line.figures.hasAnyValue).length);
	const columns: RecordsColumn<FinancialsLine>[] = [
		{ key: 'code', label: 'Code' },
		{ key: 'name', label: 'Cost Centre' },
		...financialsColumns.map(({ key, label, isWideOnly }) => ({ key, label, isFigure: true, isWideOnly }))
	];
</script>

{#if hiddenCount > 0}
	<label class="flex items-center gap-2 text-sm text-ink-subtle">
		<input type="checkbox" bind:checked={isEveryCentreShown} />
		Show every cost centre ({hiddenCount} with nothing in them)
	</label>
{/if}
<RecordsTable label="Cost centre financials" {columns} rows={shownLines} keyOf={(line) => line.key} isCardsOnPhone isDense emptyMessage="The export kept no cost centre figures for this project.">
	{#snippet cells(line)}
		<RecordsCell label="Code"><span class="font-mono">{line.code}</span></RecordsCell>
		<RecordsCell label="Cost Centre">
			<span class="block font-semibold">{line.name}</span>
			{#if line.isGroup}<span class="block text-xs text-ink-subtle">{line.codes.join(', ')}</span>{/if}
			{#if line.figures.isAllFinalised}<Badge label="Locked" tone="neutral" />{/if}
		</RecordsCell>
		{#each financialsColumns as column (column.key)}
			<FinancialsFigureCell {column} figures={line.figures} />
		{/each}
	{/snippet}
	{#snippet totals()}
		<RecordsCell>{''}</RecordsCell>
		<RecordsCell label="Cost Centre">Total</RecordsCell>
		{#each financialsColumns as column (column.key)}
			<FinancialsFigureCell {column} figures={total} isTotal />
		{/each}
	{/snippet}
</RecordsTable>
