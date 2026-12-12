<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { dangerButtonClasses } from '$lib/components/site/formStyles';
	import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';

	const tracker = new FormTracker({ doneNotice: 'Declined' });
</script>

<details class="rounded-md border border-line bg-surface p-4">
	<summary class="cursor-pointer text-sm text-ink">I do not want to sign</summary>
	<form method="POST" action="?/decline" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="mt-3 flex flex-col gap-3">
		<FormField label="Why you decline" hint="The sender is told, and the request ends">
			<textarea name="reason" rows="3" required maxlength={limits.longestDeclineReason}></textarea>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div><SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Declining…" class={dangerButtonClasses}>Decline to sign</SubmitButton></div>
	</form>
</details>
