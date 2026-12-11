<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import { cashflowDirectionLabels } from '$lib/data/books/cashflow/cashflowItem';
	import { cashflowGroupLabels } from '$lib/data/books/cashflow/weeks/cashflowGroups';
	import type { WeekEntryRow } from '$lib/data/books/cashflow/weeks/weekEntry';

	let { rows }: { rows: WeekEntryRow[] } = $props();

	const emptyMessage = 'Nothing is expected this week.';
	const keyOf = ({ record, day, direction }: WeekEntryRow) => `${record.kind}-${record.id}-${day}-${direction}`;
	const columns: RecordsColumn<WeekEntryRow>[] = [
		{ key: 'day', label: 'Day' },
		{ key: 'source', label: 'From' },
		{ key: 'group', label: 'Group', isWideOnly: true },
		{ key: 'direction', label: 'Which way', isWideOnly: true },
		{ key: 'proposed', label: 'Proposed', isWideOnly: true },
		{ key: 'amount', label: 'Amount', isFigure: true }
	];
</script>

<RecordsTable label="What lands this week" {columns} {rows} {keyOf} {emptyMessage} isCardsOnPhone>
	{#snippet cells(row)}
		<RecordsCell label="Day">{formatBritishDate(row.day)}</RecordsCell>
		<RecordsCell label="From"><a href={row.recordHref} class="underline">{row.source}</a></RecordsCell>
		<RecordsCell label="Group" isWideOnly>{cashflowGroupLabels[row.group]}</RecordsCell>
		<RecordsCell label="Which way" isWideOnly>{cashflowDirectionLabels[row.direction]}</RecordsCell>
		<RecordsCell label="Proposed" isWideOnly>{row.isProposed ? 'Proposed' : ''}</RecordsCell>
		<RecordsCell kind="figure" label="Amount">{formatPoundsAndPence(row.amount)}</RecordsCell>
	{/snippet}
</RecordsTable>
