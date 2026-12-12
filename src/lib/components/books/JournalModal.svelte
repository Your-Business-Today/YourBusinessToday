<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { postedLinesField } from '$lib/data/books/presses/postedLines';
	import { blankJournalLine, fieldsOfJournalLine, type JournalChoices } from '$lib/data/books/presses/journalChoices';
	import JournalLineRows from './JournalLineRows.svelte';

	let { choices, isOpen = $bindable() }: { choices: JournalChoices; isOpen: boolean } = $props();

	let lines = $state([blankJournalLine(), blankJournalLine()]);
	const postedLines = $derived(JSON.stringify(lines.map(fieldsOfJournalLine)));
	const tracker = new FormTracker({ doneNotice: 'Journal posted' });
	const close = () => (isOpen = false);
</script>

<Modal title="Post a journal" bind:isOpen maxWidthClass="max-w-4xl">
	<form method="POST" action="?/postJournal" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<input type="hidden" name={postedLinesField} value={postedLines} />
		<div class="grid gap-4 md:grid-cols-2">
			<FormField label="Dated">
				<input type="date" name="journalDate" required />
			</FormField>
			<FormField label="What it is for">
				<input type="text" name="description" required />
			</FormField>
		</div>
		<JournalLineRows bind:lines {choices} />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Posting…">Post the journal</Button>
		</div>
	</form>
</Modal>
