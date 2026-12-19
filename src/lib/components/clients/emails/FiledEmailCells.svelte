<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import RecordsCell from '$lib/components/workspace/RecordsCell.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { filedEmailDirectionLabels, type FiledEmail } from '$lib/data/filedEmailRules';
	import { emailOpenLabel, emailOpenLink } from '$lib/data/companyMail/ybtKeptMailbox';
	import { quietButtonClasses } from '$lib/components/site/formStyles';

	let { email }: { email: FiledEmail } = $props();

	const tracker = new FormTracker();
	const subject = $derived(email.subject === '' ? '(no subject)' : email.subject);
</script>

<RecordsCell label="When">{formatBritishDate(email.sentAt)}</RecordsCell>
<RecordsCell label="In or out" isWideOnly>{filedEmailDirectionLabels[email.direction]}</RecordsCell>
<RecordsCell label="From">{email.from}</RecordsCell>
<RecordsCell label="Subject">
	<span class="flex flex-col gap-1">
		<span class="text-ink">{subject}</span>
		<span class="line-clamp-2 text-sm text-ink-muted">{email.summary}</span>
	</span>
</RecordsCell>
<RecordsCell kind="actions">
	<span class="inline-flex items-center gap-2">
		<a href={emailOpenLink(email)} target="_blank" rel="noopener noreferrer" class={quietButtonClasses}>{emailOpenLabel(email)}</a>
		<form method="POST" action="?/unfileEmail" use:enhance={tracker.submit()}>
			<input type="hidden" name="filedEmailId" value={email.id} />
			<Button look="ghost" type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Unfile</Button>
		</form>
	</span>
</RecordsCell>
