<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { callOutcomeWords, callWayWords } from '$lib/data/phoneLines/callWords';
	import type { PhoneLineCall } from '$lib/data/phoneLines/phoneLineCall';

	let { calls }: { calls: PhoneLineCall[] } = $props();

	const columns: RecordsColumn<PhoneLineCall>[] = [
		{ key: 'startedAt', label: 'When', sortValue: (call) => call.startedAt },
		{ key: 'lineCode', label: 'Line', isWideOnly: true },
		{ key: 'caller', label: 'Caller', isWideOnly: true },
		{ key: 'way', label: 'Way', isWideOnly: true },
		{ key: 'outcome', label: 'Outcome' },
		{ key: 'answeredBy', label: 'Answered by' }
	];
</script>

<RecordsTable
	label="Latest calls"
	{columns}
	rows={calls}
	keyOf={(call) => call.id}
	emptyMessage="No call has reached a line through YBT yet. Calls show here once a line's number sends its calls to YBT."
>
	{#snippet cells(call)}
		<RecordsCell>{formatUkDateTime(call.startedAt)}</RecordsCell>
		<RecordsCell isWideOnly>{call.lineCode}</RecordsCell>
		<RecordsCell isWideOnly>{call.caller}</RecordsCell>
		<RecordsCell isWideOnly>{callWayWords(call.way)}</RecordsCell>
		<RecordsCell>{callOutcomeWords(call.outcome)}</RecordsCell>
		<RecordsCell>{call.answeredBy ?? ''}</RecordsCell>
	{/snippet}
</RecordsTable>
