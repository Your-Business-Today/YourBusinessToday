<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	let { isOpen = $bindable() }: { isOpen: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Statement brought in' });
	const close = () => (isOpen = false);
	const statementHint = 'One line a row, oldest first: date (2026-11-30), counterparty, reference, amount (money out below zero) and, if given, balance. Rows copied from a spreadsheet paste as they are.';
</script>

<Modal title="Bring in a statement" bind:isOpen>
	<form method="POST" action="?/importBankLines" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<FormField label="Statement lines" hint={statementHint}>
			<textarea name="statement" rows="8" required class="font-mono text-sm"></textarea>
		</FormField>
		<FormField label="Account code" hint="Leave empty for the Bank account, 1200, or the code of the bank or card account the statement is of.">
			<input type="text" name="bankAccountCode" />
		</FormField>
		<label class="flex items-center gap-2 text-sm text-ink">
			<input type="checkbox" name="applyRules" checked />
			Match each new line a bank rule covers, as its rule says
		</label>
		<p class="text-sm text-ink-subtle">Each line is brought in once, however often the statement is given.</p>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Bringing in…">Bring the lines in</Button>
		</div>
	</form>
</Modal>
