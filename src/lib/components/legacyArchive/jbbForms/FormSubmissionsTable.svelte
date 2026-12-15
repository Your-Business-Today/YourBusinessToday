<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import { keptDateOf, keptTextOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { folderNameOf, type ArchivedFormFolder } from '$lib/legacyArchives/jbb/forms/formFolders';
	import { submissionHrefOf } from '$lib/legacyArchives/jbb/forms/formSections';
	import type { ArchivedFormSubmission } from '$lib/legacyArchives/jbb/forms/formSubmissions';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	let { submissions, folders }: { submissions: ArchivedFormSubmission[]; folders: ArchivedFormFolder[] } = $props();

	const columns: RecordsColumn<ArchivedFormSubmission>[] = [
		{ key: 'received', label: 'Received' },
		{ key: 'form', label: 'Form' },
		{ key: 'from', label: 'From', isWideOnly: true },
		{ key: 'folder', label: 'Filed under', isWideOnly: true },
		{ key: 'how', label: 'Came by', isWideOnly: true },
		{ key: 'status', label: 'Status' }
	];
	const emptyMessage = 'No forms here.';
	const hrefOf = (submission: ArchivedFormSubmission) => submissionHrefOf(submission.submissionId);
</script>

<RecordsTable label="Forms received" {columns} rows={submissions} keyOf={(submission) => submission.submissionId} {hrefOf} {emptyMessage}>
	{#snippet cells(submission)}
		<RecordsCell label="Received">{keptDateOf(submission.submittedAt)}</RecordsCell>
		<RecordsCell kind="link" label="Form">
			<a href={hrefOf(submission)} class="hover:text-negative">{submission.formTitle}</a>
			<span class="block text-xs text-ink-subtle md:hidden">{keptTextOf(submission.submitterName)}</span>
		</RecordsCell>
		<RecordsCell label="From" isWideOnly>{keptTextOf(submission.submitterName)}</RecordsCell>
		<RecordsCell label="Filed under" isWideOnly>{folderNameOf(folders, submission.folderId)}</RecordsCell>
		<RecordsCell label="Came by" isWideOnly>{submission.linkText}</RecordsCell>
		<RecordsCell kind="status" label="Status"><Badge label={submission.statusName} tone={submission.statusTone} /></RecordsCell>
	{/snippet}
</RecordsTable>
