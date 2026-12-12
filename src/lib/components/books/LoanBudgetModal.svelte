<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { LoanBudgetSettings } from '$lib/data/books/loanBudget/loanBudget';
	import LoanBudgetFields from './LoanBudgetFields.svelte';

	type BudgetToChange = { id: string; settings: LoanBudgetSettings };

	let { budget, isOpen = $bindable() }: { budget: BudgetToChange | null; isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const isNew = $derived(budget === null);
	const title = $derived(isNew ? 'Open a loan budget' : 'Change the loan budget');
	const action = $derived(isNew ? '?/openLoanBudget' : '?/changeLoanBudget');
	const close = () => (isOpen = false);
</script>

<Modal {title} bind:isOpen>
	<form method="POST" {action} use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		{#if budget !== null}
			<input type="hidden" name="loanBudgetId" value={budget.id} />
		{/if}
		<LoanBudgetFields settings={budget?.settings ?? null} />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save the budget</Button>
		</div>
	</form>
</Modal>
