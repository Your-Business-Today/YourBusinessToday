<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { agendaItemFields } from '$lib/data/agendaItemForm';
	import { agendaPurposes } from '$lib/data/boardroomMeeting';
	import { agendaItemTitleMaximumLength } from '$lib/data/boardroomMeetingRules';
	import { agendaPurposeWords } from '$lib/data/describeBoardroomMeeting';
	import type { BoardAgendaItemView } from '$lib/data/boardMeetingView';

	let { item }: { item: BoardAgendaItemView } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/rewordItem" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-3">
	<input type="hidden" name={agendaItemFields.itemNumber} value={item.number} />
	<FormField label="What the board decides or notes">
		<input name={agendaItemFields.title} value={item.title} required maxlength={agendaItemTitleMaximumLength} />
	</FormField>
	<FormField label="Purpose">
		<select name={agendaItemFields.purpose} value={item.purpose} required>
			{#each agendaPurposes as purpose (purpose)}
				<option value={purpose}>{agendaPurposeWords[purpose]}</option>
			{/each}
		</select>
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div><Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Reword the item</Button></div>
</form>
