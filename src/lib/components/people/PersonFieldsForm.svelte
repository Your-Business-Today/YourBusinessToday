<script lang="ts">
	import { enhance } from '$app/forms';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import PersonProfileFields from './PersonProfileFields.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { inputClasses } from '$lib/components/site/formStyles';
	import type { Person } from '$lib/server/people/personRecord';

	let {
		person,
		contactId = null,
		role = ''
	}: { person: Person; contactId?: string | null; role?: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/updatePerson" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-4">
	<FormErrorNote message={tracker.errorMessage} />
	<input type="hidden" name="personId" value={person.id} />
	<input type="hidden" name="contactId" value={contactId ?? ''} />
	<div class="grid gap-4 sm:grid-cols-2">
		<FormField label="Name">
			<input name="name" value={person.name} required class={inputClasses} />
		</FormField>
		{#if contactId !== null}
			<FormField label="Role here">
				<input name="role" value={role} class={inputClasses} />
			</FormField>
		{/if}
		<FormField label="Email">
			<input name="email" type="email" value={person.email} class={inputClasses} />
		</FormField>
		<FormField label="Phone">
			<input name="phone" value={person.phone} class={inputClasses} />
		</FormField>
		<PersonProfileFields {person} />
	</div>
	<label class="flex items-center gap-2 text-sm text-ink-muted">
		<input type="checkbox" name="isDecisionMaker" checked={person.isDecisionMaker} class="accent-action" />
		Decides whether to buy
	</label>
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Save {person.name}</SubmitButton>
</form>
