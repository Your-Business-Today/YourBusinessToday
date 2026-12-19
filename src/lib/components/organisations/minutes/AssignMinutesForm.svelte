<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { minutesFormFields, receptionistMinuteLimits } from '$lib/data/receptionistMinutes/receptionistMinutes';
	import { organisationSubmitClasses } from '../organisationFormStyles';

	let { onSaved }: { onSaved: () => void } = $props();

	const tracker = new FormTracker({ doneNotice: 'Minutes given' });
	const { fewestMinutes, mostMinutes, longestReason } = receptionistMinuteLimits;
</script>

<form method="POST" action="?/assignMinutes" use:enhance={tracker.submit(onSaved)} class="flex flex-col gap-4">
	<FormField label="Minutes to give" hint="They are added now, free: nothing is invoiced.">
		<input type="number" name={minutesFormFields.minutes} min={fewestMinutes} max={mostMinutes} step="1" required />
	</FormField>
	<FormField label="Why they are given free">
		<input type="text" name={minutesFormFields.reason} maxlength={longestReason} required />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} class={organisationSubmitClasses}>Give minutes</SubmitButton>
</form>
