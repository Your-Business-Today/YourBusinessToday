<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { RecordedChange } from '$lib/data/changes/recordedChange';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { changes, emptyMessage }: { changes: RecordedChange[]; emptyMessage: string } = $props();

	const columns: RecordsColumn<RecordedChange>[] = [
		{ key: 'happenedOn', label: 'Date' },
		{ key: 'label', label: 'Change' },
		{ key: 'sentence', label: 'What happened' }
	];
	const noDayKnown = 'No date';
</script>

<RecordsTable label="Changes, newest first" {columns} rows={changes} keyOf={(change) => change.key} {emptyMessage}>
	{#snippet cells(change)}
		<RecordsCell label="Date">{change.happenedOn === '' ? noDayKnown : formatBritishDate(change.happenedOn)}</RecordsCell>
		<RecordsCell kind="status" label="Change">{change.label}</RecordsCell>
		<RecordsCell label="What happened">{change.sentence}</RecordsCell>
	{/snippet}
</RecordsTable>
