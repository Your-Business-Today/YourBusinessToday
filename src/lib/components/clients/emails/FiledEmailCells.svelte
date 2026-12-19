<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { filedEmailDirectionLabels } from '$lib/data/filedEmailRules';
	import { emailOpenLabel, emailOpenLink } from '$lib/data/companyMail/ybtKeptMailbox';
	import type { EmailOnRecord } from '$lib/data/emailTags/emailTagRules';
	import { quietButtonClasses } from '$lib/components/site/formStyles';

	let { email }: { email: EmailOnRecord } = $props();

	const tracker = new FormTracker();
	const subject = $derived(email.subject === '' ? '(no subject)' : email.subject);
	const standing = $derived(email.isAttachment ? 'This came attached to it' : 'Tagged here');
</script>

<RecordsCell label="When">{formatBritishDate(email.sentAt)}</RecordsCell>
<RecordsCell label="In or out" isWideOnly>{filedEmailDirectionLabels[email.direction]}</RecordsCell>
<RecordsCell label="From">{email.from}</RecordsCell>
<RecordsCell label="Subject">
	<span class="flex flex-col gap-1">
		<span class="text-ink">{subject}</span>
		<span class="line-clamp-2 text-sm text-ink-muted">{email.summary}</span>
		{#if email.tagId !== null}
			<span class="text-sm text-ink-muted">{standing}</span>
		{/if}
	</span>
</RecordsCell>
<RecordsCell kind="actions">
	<span class="inline-flex items-center gap-2">
		<a href={emailOpenLink(email)} target="_blank" rel="noopener noreferrer" class={quietButtonClasses}>{emailOpenLabel(email)}</a>
		{#if email.tagId === null}
			<form method="POST" action="?/unfileEmail" use:enhance={tracker.submit()}>
				<input type="hidden" name="filedEmailId" value={email.id} />
				<Button look="ghost" type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Unfile</Button>
			</form>
		{:else}
			<form method="POST" action="?/untagEmail" use:enhance={tracker.submit()}>
				<input type="hidden" name="tagId" value={email.tagId} />
				<Button look="ghost" type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Take off tag</Button>
			</form>
		{/if}
	</span>
</RecordsCell>
