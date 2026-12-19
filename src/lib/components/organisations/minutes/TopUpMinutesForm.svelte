<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { minutesFormFields, receptionistMinuteLimits } from '$lib/data/receptionistMinutes/receptionistMinutes';
	import { organisationSubmitClasses } from '../organisationFormStyles';

	let { onSaved }: { onSaved: () => void } = $props();

	const tracker = new FormTracker({ doneNotice: 'Minutes added' });
	const { fewestMinutes, mostMinutes } = receptionistMinuteLimits;
</script>

<form method="POST" action="?/topUpMinutes" use:enhance={tracker.submit(onSaved)} class="flex flex-col gap-4">
	<FormField label="Minutes to add" hint="They are added now, and a draft invoice for them waits in Books to be issued.">
		<input type="number" name={minutesFormFields.minutes} min={fewestMinutes} max={mostMinutes} step="1" required />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} class={organisationSubmitClasses}>Add minutes</SubmitButton>
</form>
