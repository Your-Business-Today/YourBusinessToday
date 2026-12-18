<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { companyDetails } from '$lib/data/companyDetails';
	import { mailHandleLimits } from '$lib/data/mailHandles/mailHandleRules';

	let { action, submitLabel }: { action: string; submitLabel: string } = $props();

	const tracker = new FormTracker();
	const hint = `Lower-case letters, digits or hyphens, such as harbour-lane, which makes harbour-lane@${companyDetails.companyMailDomain}.`;
</script>

<form method="POST" {action} use:enhance={tracker.submit()} class="flex flex-col gap-4">
	<FormField label="Handle" {hint}>
		<input
			type="text"
			name="handle"
			required
			minlength={mailHandleLimits.shortestHandle}
			maxlength={mailHandleLimits.longestHandle}
			pattern={mailHandleLimits.pattern}
			autocapitalize="none"
			spellcheck="false"
		/>
	</FormField>
	<div class="flex flex-col items-start gap-1">
		<Button type="submit" isSaving={tracker.isSaving}>{submitLabel}</Button>
		<FormErrorNote message={tracker.errorMessage} />
	</div>
</form>
