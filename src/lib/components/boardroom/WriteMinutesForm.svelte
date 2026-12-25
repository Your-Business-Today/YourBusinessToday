<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { boardMinutesFields } from '$lib/data/boardMinutesForm';
	import { boardMinutesLimits } from '$lib/data/boardroomMinutesRules';

	let { latestWords }: { latestWords: string } = $props();

	const tracker = new FormTracker();
	const wordRows = 10;
</script>

<details>
	<summary class="cursor-pointer text-sm font-medium text-ink hover:text-action">Write them yourself</summary>
	<form method="POST" action="?/writeMinutes" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="mt-3 flex flex-col gap-3">
		<FormField label="The minutes" hint="The meeting's facts and every decision's result are put in for you, from the record.">
			<textarea name={boardMinutesFields.words} value={latestWords} rows={wordRows} required maxlength={boardMinutesLimits.longestWords}></textarea>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Keep as the next version</Button></div>
	</form>
</details>
