<script lang="ts">
	import FieldSaveState from '$lib/components/site/FieldSaveState.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { enhance } from '$app/forms';
	import { isPastDue } from '$lib/data/dueDate';
	import { openDatePicker } from '$lib/client/datePicker';
	import { submitOwnForm } from '$lib/client/fieldForms';
	import { dateFieldClasses, emptyDateFieldClasses, inPlaceFieldClasses } from './internalWorkStyles';

	type RecordField = { name: string; value: string };

	let {
		action,
		record,
		dueDate,
		isFinished,
		label
	}: { action: string; record: RecordField; dueDate: string | null; isFinished: boolean; label: string } = $props();

	const isLate = $derived(isPastDue(dueDate, isFinished));
	const isEmpty = $derived(dueDate === null);

	const tracker = new FormTracker();
</script>

<form method="POST" {action} use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="relative w-fit">
	<input type="hidden" name={record.name} value={record.value} />
	<input
		type="date"
		name="dueDate"
		value={dueDate ?? ''}
		onchange={submitOwnForm}
		onclick={openDatePicker}
		aria-label={label}
		title={isLate ? 'Past its due date' : undefined}
		class={['peer', inPlaceFieldClasses, dateFieldClasses, isEmpty && emptyDateFieldClasses, isLate && 'font-medium text-negative']}
	/>
	{#if isEmpty}
		<span aria-hidden="true" class="pointer-events-none absolute inset-y-0 left-1.5 flex items-center text-sm text-chalk-subtle/60 peer-hover:text-ink-subtle peer-focus:hidden">
			Add date
		</span>
	{/if}
	<FieldSaveState {tracker} />
</form>
