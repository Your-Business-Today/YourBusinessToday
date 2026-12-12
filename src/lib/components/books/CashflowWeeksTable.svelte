<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { cashflowGroupLabels, cashflowGroups, type CashflowGroup } from '$lib/data/books/cashflow/weeks/cashflowGroups';
	import type { CashflowWeek } from '$lib/data/books/cashflow/weeks/cashflowWeeks';

	let { weeks, weekPaths = {} }: { weeks: CashflowWeek[]; weekPaths?: Record<string, string> } = $props();

	const emptyMessage = 'No week to show.';
	const groupOf = (week: CashflowWeek, group: CashflowGroup) => week.groups[group];
	const balanceWords = (week: CashflowWeek) => (week.closingBalance === null ? '—' : formatPoundsAndPence(week.closingBalance));
	const groupColumns: RecordsColumn<CashflowWeek>[] = cashflowGroups.map((group) => ({ key: group, label: cashflowGroupLabels[group], isFigure: true, isWideOnly: true }));
	const columns: RecordsColumn<CashflowWeek>[] = [
		{ key: 'weekOf', label: 'Week of' },
		...groupColumns,
		{ key: 'net', label: 'Net', isFigure: true },
		{ key: 'proposed', label: 'Proposed', isFigure: true },
		{ key: 'balance', label: 'At bank after', isFigure: true }
	];
</script>

<div class="relative overflow-x-auto">
<RecordsTable label="Thirteen weeks" {columns} rows={weeks} keyOf={(week) => week.weekOf} {emptyMessage} isCardsOnPhone>
	{#snippet cells(week)}
		<RecordsCell label="Week of">
			{#if weekPaths[week.weekOf]}<a href={weekPaths[week.weekOf]} class="underline">{formatBritishDate(week.weekOf)}</a>{:else}{formatBritishDate(week.weekOf)}{/if}
		</RecordsCell>
		{#each cashflowGroups as group (group)}
			<RecordsCell kind="figure" label={cashflowGroupLabels[group]} isWideOnly>{formatPoundsAndPence(groupOf(week, group))}</RecordsCell>
		{/each}
		<RecordsCell kind="figure" label="Net">{formatPoundsAndPence(week.net)}</RecordsCell>
		<RecordsCell kind="figure" label="Proposed">{formatPoundsAndPence(week.proposed)}</RecordsCell>
		<RecordsCell kind="figure" label="At bank after">{balanceWords(week)}</RecordsCell>
	{/snippet}
</RecordsTable>
</div>
