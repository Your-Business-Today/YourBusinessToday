<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { clientExportWords as words } from '$lib/data/clientExport/clientExportWords';
	import { describeByteCount } from '$lib/data/taskAttachmentRules';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { KeptBusinessBrainFile } from '$lib/server/businessBrain/readKeptBusinessBrainFiles';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { files }: { files: KeptBusinessBrainFile[] } = $props();

	const columns: RecordsColumn<KeptBusinessBrainFile>[] = [
		{ key: 'filename', label: 'File', sortValue: (file) => file.filename },
		{ key: 'size', label: 'Size', isFigure: true, isWideOnly: true, sortValue: (file) => file.byteCount },
		{ key: 'sent', label: 'Sent', sortValue: (file) => file.recordedAt }
	];
</script>

<RecordsTable label={words.sentTitle} {columns} rows={files} keyOf={(file) => file.fileId} isCardsOnPhone emptyMessage={words.nothingSent}>
	{#snippet cells(file)}
		<RecordsCell>{file.filename}</RecordsCell>
		<RecordsCell kind="figure" isWideOnly>{describeByteCount(file.byteCount)}</RecordsCell>
		<RecordsCell label="Sent">{formatBritishDate(file.recordedAt)}</RecordsCell>
	{/snippet}
</RecordsTable>
