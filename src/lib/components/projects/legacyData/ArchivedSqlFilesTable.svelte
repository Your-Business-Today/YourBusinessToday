<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { describeByteCount } from '$lib/data/taskAttachmentRules';
	import { isReadOnThePage, mayDownloadSqlFile } from '$lib/legacyArchives/sqlFileAccess';
	import { sqlFileDownloadHref, sqlFileReadingHref } from './legacyDataAddresses';
	import type { ArchivedSqlFile } from '$lib/server/legacyArchives/archivedFileRecord';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { projectId, sqlFiles, isAdmin }: { projectId: string; sqlFiles: ArchivedSqlFile[]; isAdmin: boolean } = $props();

	const columns: RecordsColumn<ArchivedSqlFile>[] = [
		{ key: 'name', label: 'File' },
		{ key: 'size', label: 'Size', isFigure: true },
		{ key: 'sha256', label: 'SHA-256', isWideOnly: true },
		{ key: 'open', label: 'Open' }
	];
</script>

<RecordsTable label="The files that keep the SQL" {columns} rows={sqlFiles} keyOf={(sqlFile) => sqlFile.id} isCardsOnPhone emptyMessage="The export kept no SQL files.">
	{#snippet cells(sqlFile)}
		<RecordsCell label="File">{sqlFile.fileName}</RecordsCell>
		<RecordsCell kind="figure" label="Size">{describeByteCount(sqlFile.byteCount)}</RecordsCell>
		<RecordsCell label="SHA-256" isWideOnly><span class="font-mono text-xs break-all">{sqlFile.sha256}</span></RecordsCell>
		<RecordsCell kind="actions" label="Open">
			<span class="flex flex-wrap gap-3">
				{#if isReadOnThePage(sqlFile.fileName)}
					<a href={sqlFileReadingHref(projectId, sqlFile.archiveId, sqlFile.id)} class="text-action">Read</a>
				{/if}
				{#if mayDownloadSqlFile(sqlFile.fileName, isAdmin)}
					<a href={sqlFileDownloadHref(projectId, sqlFile.id)} class="text-action" data-sveltekit-reload>Download</a>
				{:else}
					<span class="text-ink-subtle">Administrators only</span>
				{/if}
			</span>
		</RecordsCell>
	{/snippet}
</RecordsTable>
