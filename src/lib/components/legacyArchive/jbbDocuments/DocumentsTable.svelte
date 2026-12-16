<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import DocumentBadges from './DocumentBadges.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { DocumentRow } from '$lib/legacyArchives/jbb/documents/documentRows';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { label, rows, emptyMessage }: { label: string; rows: DocumentRow[]; emptyMessage: string } = $props();

	const columns: RecordsColumn<DocumentRow>[] = [
		{ key: 'code', label: 'Code' },
		{ key: 'name', label: 'Title' },
		{ key: 'fileText', label: 'File', isWideOnly: true },
		{ key: 'approvedText', label: 'Latest approved' },
		{ key: 'status', label: 'Status' },
		{ key: 'pipeline', label: 'Pipeline', isWideOnly: true },
		{ key: 'addedText', label: 'Added', isWideOnly: true }
	];
</script>

<RecordsTable {label} {columns} {rows} keyOf={(row) => row.documentId} hrefOf={(row) => row.href} {emptyMessage} isDense>
	{#snippet cells(row)}
		<RecordsCell kind="link" label="Code"><a href={row.href} class="font-mono hover:text-negative">{row.code}</a></RecordsCell>
		<RecordsCell label="Title"><span class={row.isNamedByFile ? 'text-ink-subtle' : 'font-medium text-ink'}>{row.name}</span></RecordsCell>
		<RecordsCell label="File" isWideOnly>{row.fileText}</RecordsCell>
		<RecordsCell label="Latest approved">
			{#if row.approvedText === null}—{:else}<Badge label={row.approvedText} tone="positive" />{/if}
		</RecordsCell>
		<RecordsCell kind="status" label="Status"><DocumentBadges badges={row.statusBadges} /></RecordsCell>
		<RecordsCell label="Pipeline" isWideOnly><DocumentBadges badges={row.pipelineBadges} /></RecordsCell>
		<RecordsCell label="Added" isWideOnly>{row.addedText}</RecordsCell>
	{/snippet}
</RecordsTable>
