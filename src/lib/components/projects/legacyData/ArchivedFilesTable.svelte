<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { describeByteCount } from '$lib/data/taskAttachmentRules';
	import { storedFileHref } from './legacyDataAddresses';
	import type { ArchivedFile } from '$lib/server/legacyArchives/archivedFileRecord';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { projectId, files }: { projectId: string; files: ArchivedFile[] } = $props();

	const columns: RecordsColumn<ArchivedFile>[] = [
		{ key: 'name', label: 'File', sortValue: (file) => file.fileName },
		{ key: 'size', label: 'Size', isFigure: true, sortValue: (file) => file.byteCount },
		{ key: 'download', label: 'Download' }
	];
</script>

<RecordsTable label="The files in this folder" {columns} rows={files} keyOf={(file) => file.id} isCardsOnPhone emptyMessage="No files sit directly in this folder.">
	{#snippet cells(file)}
		<RecordsCell kind="link"><a href={storedFileHref(projectId, file.id, false)} data-sveltekit-reload class="break-all">{file.fileName}</a></RecordsCell>
		<RecordsCell kind="figure" label="Size">{describeByteCount(file.byteCount)}</RecordsCell>
		<RecordsCell kind="actions" label="Download"><a href={storedFileHref(projectId, file.id, true)} data-sveltekit-reload class="text-action">Download</a></RecordsCell>
	{/snippet}
</RecordsTable>
