<script lang="ts">
	import FieldSaveState from '$lib/components/site/FieldSaveState.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { enhance } from '$app/forms';
	import { submitOwnForm } from '$lib/client/fieldForms';
	import { statusPillClasses, type StatusChoice } from './internalWorkStyles';

	type RecordField = { name: string; value: string };

	let {
		action,
		record,
		choices,
		current,
		label
	}: { action: string; record: RecordField; choices: StatusChoice[]; current: string; label: string } = $props();

	const chosen = $derived(choices.find((choice) => choice.value === current) ?? choices[0]);

	const tracker = new FormTracker();
</script>

<form method="POST" {action} use:enhance={tracker.submit(undefined, { shouldKeepFields: true })}>
	<input type="hidden" name={record.name} value={record.value} />
	<select name="status" value={current} onchange={submitOwnForm} aria-label={label} class={statusPillClasses(chosen.tone)}>
		{#each choices as choice (choice.value)}
			<option value={choice.value}>{choice.label}</option>
		{/each}
	</select>
	<FieldSaveState {tracker} />
</form>
