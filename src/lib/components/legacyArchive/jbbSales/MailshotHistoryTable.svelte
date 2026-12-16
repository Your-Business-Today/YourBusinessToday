<script lang="ts">
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { numberOf } from '$lib/legacyArchives/jbb/labour/labourFigures';
	import type { ArchivedMailshot } from '$lib/legacyArchives/jbb/sales/marketingRecords';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { mailshots }: { mailshots: ArchivedMailshot[] } = $props();

	const columns: RecordsColumn<ArchivedMailshot>[] = [
		{ key: 'sent', label: 'Sent' },
		{ key: 'subject', label: 'Subject' },
		{ key: 'reached', label: 'Reached' },
		{ key: 'approvedBy', label: 'Approved by', isWideOnly: true }
	];
</script>

<RecordsTable label="Mailshots sent" {columns} rows={mailshots} keyOf={(mailshot) => mailshot.mailshotId} emptyMessage="No mailshot was sent.">
	{#snippet cells(mailshot)}
		<RecordsCell label="Sent">{mailshot.sentText}</RecordsCell>
		<RecordsCell label="Subject">
			<span class="block text-ink">{mailshot.subject}</span>
			<span class="block text-xs text-ink-subtle">From {mailshot.contentCount} piece(s) of tagged content</span>
		</RecordsCell>
		<RecordsCell label="Reached">
			{mailshot.recipientCount} lead(s){#if numberOf(mailshot.failedCount) > 0}<span class="text-negative">, {mailshot.failedCount} failed</span>{/if}
		</RecordsCell>
		<RecordsCell label="Approved by" isWideOnly>{mailshot.approvedByEmail}</RecordsCell>
	{/snippet}
</RecordsTable>
