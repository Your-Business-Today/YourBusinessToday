<script lang="ts">
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { contractPackSigningLimits as limits, packSigningFields as fields } from '$lib/data/contractPackSigningRules';

	let { documentId }: { documentId: string } = $props();

	const tracker = new FormTracker({ doneNotice: 'Comment sent' });
</script>

<form method="post" action="?/comment" use:enhance={tracker.submit()} class="flex flex-col gap-3">
	<FormErrorNote message={tracker.errorMessage} />
	<input type="hidden" name={fields.documentId} value={documentId} />
	<FormField label="Clause" hint="Such as 9.1; leave empty for the document as a whole">
		<input type="text" name={fields.clause} maxlength={limits.longestClause} />
	</FormField>
	<FormField label="Your comment">
		<textarea name={fields.comment} rows="3" required maxlength={limits.longestComment}></textarea>
	</FormField>
	<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Sending…">Send the comment to Your Business Today</Button></div>
</form>
