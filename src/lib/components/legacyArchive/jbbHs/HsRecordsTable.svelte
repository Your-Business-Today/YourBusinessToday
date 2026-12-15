<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import type { ArchivedHsRecord } from '$lib/legacyArchives/jbb/hs/hsRecords';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { records, label, emptyMessage, showsKind = false }: { records: ArchivedHsRecord[]; label: string; emptyMessage: string; showsKind?: boolean } = $props();

	const kindColumn: RecordsColumn<ArchivedHsRecord> = { key: 'kind', label: 'Kind' };
	const columns: RecordsColumn<ArchivedHsRecord>[] = $derived([
		...(showsKind ? [kindColumn] : []),
		{ key: 'summary', label: 'Summary' },
		{ key: 'owner', label: 'Owner', isWideOnly: true },
		{ key: 'severity', label: 'Severity', isWideOnly: true },
		{ key: 'raised', label: 'Raised', isWideOnly: true },
		{ key: 'due', label: 'Due' },
		{ key: 'thread', label: 'Thread', isWideOnly: true },
		{ key: 'status', label: 'Status' }
	]);
</script>

<RecordsTable {label} {columns} rows={records} keyOf={(record) => record.recordId} {emptyMessage}>
	{#snippet cells(record)}
		{#if showsKind}<RecordsCell label="Kind">{record.kindName}</RecordsCell>{/if}
		<RecordsCell label="Summary">{record.summary}</RecordsCell>
		<RecordsCell label="Owner" isWideOnly>{keptTextOf(record.owner)}</RecordsCell>
		<RecordsCell kind="status" label="Severity" isWideOnly><Badge label={record.severityName} tone={record.severityTone} /></RecordsCell>
		<RecordsCell label="Raised" isWideOnly>{keptDateOf(record.raisedAt)}</RecordsCell>
		<RecordsCell label="Due"><span class={record.isOverdue ? 'text-warning' : ''}>{keptDateOf(record.dueAt)}</span></RecordsCell>
		<RecordsCell label="Thread" isWideOnly>
			{record.threadText}
			{#if record.hasPhoto}<Badge label="Photo" tone="neutral" />{/if}
		</RecordsCell>
		<RecordsCell label="Status">{record.statusName}</RecordsCell>
	{/snippet}
</RecordsTable>
