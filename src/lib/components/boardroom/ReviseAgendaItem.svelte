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

	const rewording = new FormTracker();
	const withdrawing = new FormTracker();
</script>

<details>
	<summary class="cursor-pointer text-sm font-medium text-ink hover:text-action">Change this item</summary>
	<div class="mt-3 flex flex-col gap-3">
		<form method="POST" action="?/rewordItem" use:enhance={rewording.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-3">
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
			<FormErrorNote message={rewording.errorMessage} />
			<div><Button type="submit" isSaving={rewording.isSaving} isSaved={rewording.isSaved}>Reword the item</Button></div>
		</form>
		<form method="POST" action="?/withdrawItem" use:enhance={withdrawing.submit()} class="flex flex-col gap-2 border-t border-line pt-3">
			<input type="hidden" name={agendaItemFields.itemNumber} value={item.number} />
			<p class="text-xs text-ink-subtle">A withdrawn item leaves the agenda for good and stays listed beneath it. The items after it move up a number.</p>
			<FormErrorNote message={withdrawing.errorMessage} />
			<div><Button type="submit" look="ghost" isSaving={withdrawing.isSaving} savingLabel="Withdrawing…">Withdraw the item</Button></div>
		</form>
	</div>
</details>
