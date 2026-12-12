<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';

	let { companyName }: { companyName: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/sendQuote" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-4">
	<p class="text-sm text-ink-subtle">
		They get a link by email where they read this version and sign it to accept, or decline it with a reason. You are emailed either way.
	</p>
	<div class="grid gap-4 md:grid-cols-2">
		<FormField label={`Who accepts for ${companyName}`}>
			<input type="text" name="signerName" maxlength={limits.longestSignerName} autocomplete="name" required />
		</FormField>
		<FormField label="Their email">
			<input type="email" name="signerEmail" maxlength={limits.longestEmail} autocomplete="email" required />
		</FormField>
		<FormField label="Note with the link" hint="Optional." class="md:col-span-2">
			<textarea name="message" rows="3" maxlength={limits.longestMessage}></textarea>
		</FormField>
	</div>
	<FormErrorNote message={tracker.errorMessage} />
	<div>
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Sending…">Send for acceptance</Button>
	</div>
</form>
