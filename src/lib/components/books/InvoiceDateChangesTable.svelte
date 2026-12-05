<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatBritishDate, formatUkDayAndTime } from '$lib/data/britishDate';
	import type { InvoiceDateChange } from '$lib/data/books/invoiceDateChange';

	let { changes }: { changes: InvoiceDateChange[] } = $props();

	const columns: RecordsColumn<InvoiceDateChange>[] = [
		{ key: 'when', label: 'When' },
		{ key: 'who', label: 'Who' },
		{ key: 'dated', label: 'Dated' },
		{ key: 'due', label: 'Due', isWideOnly: true }
	];
</script>

<RecordsTable label="Date changes" {columns} rows={changes} keyOf={(change) => change.changedAt} isDense emptyMessage="Its date has never been changed.">
	{#snippet cells(change)}
		<RecordsCell><span class="whitespace-nowrap">{formatUkDayAndTime(change.changedAt)}</span></RecordsCell>
		<RecordsCell>{change.changedByName}</RecordsCell>
		<RecordsCell>{formatBritishDate(change.previousIssueDate)} to {formatBritishDate(change.newIssueDate)}</RecordsCell>
		<RecordsCell isWideOnly>{formatBritishDate(change.previousDueDate)} to {formatBritishDate(change.newDueDate)}</RecordsCell>
	{/snippet}
</RecordsTable>
