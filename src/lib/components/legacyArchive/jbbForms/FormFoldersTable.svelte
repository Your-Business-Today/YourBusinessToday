<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { receivedHrefOf } from '$lib/legacyArchives/jbb/forms/formChips';
	import type { ArchivedFormFolder } from '$lib/legacyArchives/jbb/forms/formFolders';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { folders }: { folders: ArchivedFormFolder[] } = $props();

	const columns: RecordsColumn<ArchivedFormFolder>[] = [
		{ key: 'name', label: 'Name' },
		{ key: 'kind', label: 'Kind' },
		{ key: 'last', label: 'Last form' },
		{ key: 'ended', label: 'Engagement ended', isWideOnly: true },
		{ key: 'vehicle', label: 'Vehicle returned', isWideOnly: true }
	];
	const emptyMessage = 'No folders yet: one is made as each person, company or site sends a form.';
	const hrefOf = (folder: ArchivedFormFolder) => receivedHrefOf('everything', folder.folderId);
</script>

<RecordsTable label="Folders" {columns} rows={folders} keyOf={(folder) => folder.folderId} {hrefOf} {emptyMessage}>
	{#snippet cells(folder)}
		<RecordsCell kind="link" label="Name"><a href={hrefOf(folder)} class="hover:text-negative">{folder.name}</a></RecordsCell>
		<RecordsCell label="Kind">{folder.kindName}</RecordsCell>
		<RecordsCell label="Last form">{keptDateOf(folder.lastSubmittedAt)}</RecordsCell>
		<RecordsCell label="Engagement ended" isWideOnly>{keptDateOf(folder.engagementEndedOn)}</RecordsCell>
		<RecordsCell label="Vehicle returned" isWideOnly>{keptDateOf(folder.vehicleReturnedOn)}</RecordsCell>
	{/snippet}
</RecordsTable>
