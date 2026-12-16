<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { describeTestLabel } from '$lib/data/approaches/approachTestLabel';
	import { replyRateOf, type TestResult } from '$lib/data/approaches/testResults';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { results }: { results: TestResult[] } = $props();

	const columns: RecordsColumn<TestResult>[] = [
		{ key: 'label', label: 'Round and version' },
		{ key: 'sent', label: 'Sent', isFigure: true, sortValue: (result) => result.sent },
		{ key: 'replied', label: 'Replied', isFigure: true, sortValue: (result) => result.replied },
		{ key: 'rate', label: 'Reply rate', isFigure: true, sortValue: (result) => result.replied / result.sent },
		{ key: 'meetings', label: 'Meetings booked', isFigure: true, sortValue: (result) => result.meetingsBooked }
	];
</script>

<RecordsTable label="Test rounds" {columns} rows={results} keyOf={(result) => describeTestLabel(result.label)} emptyMessage="No sent email carries a test round or version yet.">
	{#snippet cells(result)}
		<RecordsCell>{describeTestLabel(result.label)}</RecordsCell>
		<RecordsCell kind="figure" label="Sent">{result.sent}</RecordsCell>
		<RecordsCell kind="figure" label="Replied">{result.replied}</RecordsCell>
		<RecordsCell kind="figure" label="Reply rate">{replyRateOf(result)}</RecordsCell>
		<RecordsCell kind="figure" label="Meetings booked">{result.meetingsBooked}</RecordsCell>
	{/snippet}
</RecordsTable>
