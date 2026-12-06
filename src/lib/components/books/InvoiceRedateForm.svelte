<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	let { issueDate, earliestNewDate }: { issueDate: string; earliestNewDate: string } = $props();

	const tracker = new FormTracker();
	const dateHint = 'Its sale moves to the new day in the ledger and it falls due the same number of days later. It keeps its number.';
	const earliestDay = $derived(earliestNewDate === '' ? undefined : earliestNewDate);
</script>

<form method="POST" action="?/redate" use:enhance={tracker.submit()} class="flex flex-col gap-4">
	<FormField label="New date" hint={dateHint}>
		<input type="date" name="newIssueDate" required min={earliestDay} value={issueDate} />
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex flex-wrap gap-2">
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Changing the date…">Change date</Button>
	</div>
</form>
