<script lang="ts">
	import FiledEmailCells from './FiledEmailCells.svelte';
	import TagEmailForm from './TagEmailForm.svelte';
	import RecordsTable from '$lib/components/workspace/RecordsTable.svelte';
	import type { EmailOnRecord, EmailTagTarget, TaggableEmail } from '$lib/data/emailTags/emailTagRules';
	import type { RecordsColumn } from '$lib/components/workspace/recordsTable';

	type Tagging = { target: EmailTagTarget; taggableEmails: TaggableEmail[] };

	const noEmailsOnCompany = 'No emails filed yet. Ask your Claude to file the emails about this company from Gmail.';

	let { emails, tagging, emptyMessage = noEmailsOnCompany }: { emails: EmailOnRecord[]; tagging?: Tagging; emptyMessage?: string } = $props();

	const columns: RecordsColumn<EmailOnRecord>[] = [
		{ key: 'sentAt', label: 'When', sortValue: (email) => email.sentAt },
		{ key: 'direction', label: 'In or out', isWideOnly: true },
		{ key: 'from', label: 'From' },
		{ key: 'subject', label: 'Subject' },
		{ key: 'actions', label: '' }
	];
</script>

<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">Emails</h2>
	<RecordsTable label="Emails" {columns} rows={emails} keyOf={(email) => email.tagId ?? email.id} isCardsOnPhone {emptyMessage}>
		{#snippet cells(email)}
			<FiledEmailCells {email} />
		{/snippet}
	</RecordsTable>
	{#if tagging !== undefined}
		<TagEmailForm target={tagging.target} taggableEmails={tagging.taggableEmails} />
	{/if}
</section>
