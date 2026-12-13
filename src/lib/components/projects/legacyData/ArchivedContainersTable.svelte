<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { archiveFolderHref } from '$lib/legacyArchives/archiveFolderAddress';
	import type { ArchivedContainer } from '$lib/server/legacyArchives/supabaseArchiveFiles';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { filesHref, containers }: { filesHref: string; containers: ArchivedContainer[] } = $props();

	const columns: RecordsColumn<ArchivedContainer>[] = [
		{ key: 'container', label: 'Container', sortValue: (container) => container.container },
		{ key: 'files', label: 'Files', isFigure: true, sortValue: (container) => container.fileCount }
	];
	const hrefOf = (container: ArchivedContainer) => archiveFolderHref(filesHref, container.container, '');
</script>

<RecordsTable label="The archive's stored files by container" {columns} rows={containers} keyOf={(container) => container.container} {hrefOf} emptyMessage="The export declared no stored files.">
	{#snippet cells(container)}
		<RecordsCell kind="link"><a href={hrefOf(container)}>{container.container}</a></RecordsCell>
		<RecordsCell kind="figure" label="Files">{container.fileCount}</RecordsCell>
	{/snippet}
</RecordsTable>
