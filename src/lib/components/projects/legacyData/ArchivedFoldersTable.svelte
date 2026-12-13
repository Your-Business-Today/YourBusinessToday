<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { archiveFolderHref } from '$lib/legacyArchives/archiveFolderAddress';
	import type { ArchivedFolder } from '$lib/server/legacyArchives/archivedFileRecord';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { filesHref, folders }: { filesHref: string; folders: ArchivedFolder[] } = $props();

	const columns: RecordsColumn<ArchivedFolder>[] = [{ key: 'folder', label: 'Folder' }];
	const hrefOf = (folder: ArchivedFolder) => archiveFolderHref(filesHref, folder.container, folder.folderPath);
	const nameOf = (folder: ArchivedFolder) => folder.folderPath.split('/').pop();
</script>

<RecordsTable label="The folders in this folder" {columns} rows={folders} keyOf={(folder) => folder.folderPath} {hrefOf} emptyMessage="No folders sit in this folder.">
	{#snippet cells(folder)}
		<RecordsCell kind="link"><a href={hrefOf(folder)}>{nameOf(folder)}</a></RecordsCell>
	{/snippet}
</RecordsTable>
