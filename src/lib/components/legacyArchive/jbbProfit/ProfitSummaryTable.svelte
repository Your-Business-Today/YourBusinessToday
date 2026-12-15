<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import ProfitFigureCell from './ProfitFigureCell.svelte';
	import ProfitProjectCell from './ProfitProjectCell.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { profitColumns } from '$lib/legacyArchives/jbb/finance/profit/profitColumns';
	import { budgetCoverageOf } from '$lib/legacyArchives/jbb/finance/profit/profitMemos';
	import { profitFiguresOf, totalFactsOf } from '$lib/legacyArchives/jbb/finance/profit/profitRow';
	import type { ProfitProject } from '$lib/legacyArchives/jbb/finance/profit/profitSelection';
	import type { ProfitBandKey } from '$lib/legacyArchives/jbb/finance/profit/profitScope';

	let { entries, band, label }: { entries: ProfitProject[]; band: ProfitBandKey; label: string } = $props();

	const bandColumns = $derived(profitColumns.filter((column) => column.band === band));
	const columns: RecordsColumn<ProfitProject>[] = $derived([
		{ key: 'project', label: 'Project' },
		...bandColumns.map(({ key, label }) => ({ key, label, isFigure: true }))
	]);
	const rows = $derived(entries.map((entry) => entry.figures));
	const total = $derived(profitFiguresOf(totalFactsOf(rows)));
	const coverage = $derived(budgetCoverageOf(rows));
	const hasTotals = $derived(entries.length > 1);
</script>

{#snippet totalsRow()}
	<RecordsCell label="Project"><span class="font-semibold">{entries.length} projects</span></RecordsCell>
	{#each bandColumns as column (column.key)}
		<ProfitFigureCell {column} figures={total} totalsMemo={column.key === 'budgeted' ? coverage : null} />
	{/each}
{/snippet}

<RecordsTable
	{label}
	{columns}
	rows={entries}
	keyOf={({ project }) => project.projectId}
	isCardsOnPhone
	isDense
	emptyMessage="No project is in this view."
	totals={hasTotals ? totalsRow : undefined}
>
	{#snippet cells(entry)}
		<ProfitProjectCell {entry} />
		{#each bandColumns as column (column.key)}
			<ProfitFigureCell {column} figures={entry.figures} />
		{/each}
	{/snippet}
</RecordsTable>
