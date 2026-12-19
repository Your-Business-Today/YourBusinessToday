<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { callLengthInWords, entryMinutesInWords } from '$lib/data/receptionistMinutes/describeReceptionistMinutes';
	import { minuteEntryKindWords, type MinuteEntry } from '$lib/data/receptionistMinutes/receptionistMinutes';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { entries }: { entries: MinuteEntry[] } = $props();

	const columns: RecordsColumn<MinuteEntry>[] = [
		{ key: 'when', label: 'When', sortValue: (entry) => entry.recordedAt },
		{ key: 'what', label: 'What' },
		{ key: 'length', label: 'Call length' },
		{ key: 'minutes', label: 'Minutes', isFigure: true, sortValue: (entry) => entry.minutes }
	];
</script>

<RecordsTable
	label="Minutes ledger"
	{columns}
	rows={entries}
	keyOf={(entry) => entry.id}
	isCardsOnPhone
	emptyMessage="No minutes have been bought or used yet."
>
	{#snippet cells(entry)}
		<RecordsCell kind="link">{formatUkDateTime(entry.recordedAt)}</RecordsCell>
		<RecordsCell label="What">{minuteEntryKindWords[entry.kind]}</RecordsCell>
		<RecordsCell label="Call length">{callLengthInWords(entry.callSeconds)}</RecordsCell>
		<RecordsCell kind="figure" label="Minutes">{entryMinutesInWords(entry.minutes)}</RecordsCell>
	{/snippet}
</RecordsTable>
