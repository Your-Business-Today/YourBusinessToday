<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { billingFormFields } from '$lib/data/books/billingScheduleFormField';
	import type { ScheduleRow } from '$lib/data/books/page/customerRows';
	import BooksPressButton from './BooksPressButton.svelte';

	let { schedule }: { schedule: ScheduleRow } = $props();

	const ending = new FormTracker();
	const fields = $derived({ [billingFormFields.scheduleId]: schedule.id });
</script>

<div class="flex flex-col gap-2">
	{#if schedule.isPaused}
		<BooksPressButton action="?/resumeSchedule" {fields} savingLabel="Resuming…">Resume</BooksPressButton>
	{:else}
		<BooksPressButton action="?/pauseSchedule" {fields} savingLabel="Pausing…">Pause</BooksPressButton>
	{/if}
	<form method="POST" action="?/endSchedule" use:enhance={ending.submit()} class="flex flex-wrap items-center gap-2">
		<input type="hidden" name={billingFormFields.scheduleId} value={schedule.id} />
		<input type="date" name="endsOn" required aria-label="Last day an invoice may be raised" class="rounded border border-line bg-surface px-2 py-1 text-sm" />
		<Button type="submit" isSaving={ending.isSaving} isSaved={ending.isSaved} savingLabel="Ending…">End on this day</Button>
		<FormErrorNote message={ending.errorMessage} />
	</form>
</div>
