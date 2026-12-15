<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { chaseTextOf, trainingStandingOf, type ArchivedTrainingRecord } from '$lib/legacyArchives/jbb/forms/archivedTrainingRecord';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { photoHrefOf } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { records, asAtDay, certificateFileIds }: { records: ArchivedTrainingRecord[]; asAtDay: string; certificateFileIds: Record<string, string> } =
		$props();

	const columns: RecordsColumn<ArchivedTrainingRecord>[] = [
		{ key: 'who', label: 'Who' },
		{ key: 'course', label: 'Course' },
		{ key: 'provider', label: 'Provider', isWideOnly: true },
		{ key: 'certificate', label: 'Certificate', isWideOnly: true },
		{ key: 'completed', label: 'Completed', isWideOnly: true },
		{ key: 'expires', label: 'Expires' },
		{ key: 'standing', label: 'Standing' },
		{ key: 'renewal', label: 'Renewal asked' }
	];
	const certificateHrefOf = ({ certificateUploadId }: ArchivedTrainingRecord) => photoHrefOf(certificateFileIds[certificateUploadId] ?? null);
</script>

<RecordsTable label="Training records" {columns} rows={records} keyOf={(record) => record.recordId} isCardsOnPhone emptyMessage="No certificates here.">
	{#snippet cells(record)}
		{@const standing = trainingStandingOf(record, asAtDay)}
		{@const href = certificateHrefOf(record)}
		<RecordsCell label="Who">
			<div>{record.personName}<span class="block text-xs text-ink-subtle">{record.email}</span></div>
		</RecordsCell>
		<RecordsCell label="Course">{record.course}</RecordsCell>
		<RecordsCell label="Provider" isWideOnly>{record.provider}</RecordsCell>
		<RecordsCell label="Certificate" isWideOnly>
			<div>
				{record.certificateNumber}
				{#if href !== null}<a {href} target="_blank" rel="noopener" class="block text-xs underline">Certificate</a>{/if}
			</div>
		</RecordsCell>
		<RecordsCell label="Completed" isWideOnly>{keptDateOf(record.completedOn)}</RecordsCell>
		<RecordsCell label="Expires">{keptDateOf(record.expiresOn)}</RecordsCell>
		<RecordsCell label="Standing"><Badge label={standing.label} tone={standing.tone} /></RecordsCell>
		<RecordsCell label="Renewal asked">{chaseTextOf(record)}</RecordsCell>
	{/snippet}
</RecordsTable>
