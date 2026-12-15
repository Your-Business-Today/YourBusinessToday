<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import PolicySignOffList from './PolicySignOffList.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { outstandingPillOf, policiesHref, policyTitleOf, type ArchivedPolicy } from '$lib/legacyArchives/jbb/policies/archivedPolicy';
	import { photoHrefOf } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { policies, openedId, fileIds }: { policies: ArchivedPolicy[]; openedId: string; fileIds: Record<string, string> } = $props();

	const columns: RecordsColumn<ArchivedPolicy>[] = [
		{ key: 'title', label: 'Title' },
		{ key: 'revision', label: 'Rev', isFigure: true },
		{ key: 'published', label: 'Published', isWideOnly: true },
		{ key: 'signed', label: 'Signed' },
		{ key: 'outstanding', label: 'Outstanding' },
		{ key: 'review', label: 'Review due', isWideOnly: true },
		{ key: 'file', label: 'PDF', isWideOnly: true }
	];
	const toggleHrefOf = (policy: ArchivedPolicy) => (policy.policyId === openedId ? policiesHref : policy.href);
	const fileHrefOf = (policy: ArchivedPolicy) => photoHrefOf(fileIds[policy.fileBlobRef] ?? null);
	const emptyMessage = 'Nothing was published for signing.';
</script>

<RecordsTable label="Published documents" {columns} rows={policies} keyOf={(policy) => policy.policyId} hrefOf={toggleHrefOf} {emptyMessage}>
	{#snippet cells(policy)}
		{@const outstanding = outstandingPillOf(policy)}
		{@const fileHref = fileHrefOf(policy)}
		<RecordsCell kind="link" label="Title"><a href={toggleHrefOf(policy)} class="font-medium text-ink">{policyTitleOf(policy)}</a></RecordsCell>
		<RecordsCell kind="figure" label="Rev">{policy.revision}</RecordsCell>
		<RecordsCell label="Published" isWideOnly>{keptDateOf(policy.publishedAt)}</RecordsCell>
		<RecordsCell kind="status" label="Signed"><Badge label={policy.signedCount} tone="positive" /></RecordsCell>
		<RecordsCell kind="status" label="Outstanding"><Badge label={outstanding.label} tone={outstanding.isAllSigned ? 'positive' : 'negative'} /></RecordsCell>
		<RecordsCell label="Review due" isWideOnly>{keptDateOf(policy.reviewDueOn)}</RecordsCell>
		<RecordsCell label="PDF" isWideOnly>
			{#if fileHref !== null}<a href={fileHref} target="_blank" rel="noopener" class="underline" title={policy.fileName}>Open</a>{/if}
			{#if fileHref === null}<span class="text-ink-subtle">—</span>{/if}
		</RecordsCell>
	{/snippet}
	{#snippet subRows(policy)}
		{#if policy.policyId === openedId}
			<tr class="bg-page">
				<td colspan={columns.length} class="px-4 py-3 md:px-6"><PolicySignOffList {policy} /></td>
			</tr>
		{/if}
	{/snippet}
</RecordsTable>
