<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	let { loanBudgetId, isOpen = $bindable() }: { loanBudgetId: string; isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const close = () => (isOpen = false);
	const penny = '0.01';
</script>

<Modal title="Record a draw of the loan" bind:isOpen>
	<form method="POST" action="?/addLoanDraw" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<input type="hidden" name="loanBudgetId" value={loanBudgetId} />
		<FormField label="Month drawn into the bank">
			<input type="month" name="month" required />
		</FormField>
		<FormField label="Amount drawn (£)">
			<input type="number" name="amount" required min={penny} step={penny} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Recording…">Record the draw</Button>
		</div>
	</form>
</Modal>
