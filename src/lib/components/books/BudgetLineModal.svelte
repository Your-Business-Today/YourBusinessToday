<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { LoanBudgetLimits } from '$lib/data/books/loanBudget/loanBudget';
	import type { BudgetLineRow } from '$lib/data/books/page/loanBudgetRows';

	let { loanBudgetId, line, isOpen = $bindable() }: { loanBudgetId: string; line: BudgetLineRow | null; isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const isNew = $derived(line === null);
	const title = $derived(isNew ? 'Add a budget line' : 'Change the budget line');
	const action = $derived(isNew ? '?/addBudgetLine' : '?/changeBudgetLine');
	const close = () => (isOpen = false);
	const penny = '0.01';
</script>

<Modal {title} bind:isOpen>
	<form method="POST" {action} use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		{#if line === null}
			<input type="hidden" name="loanBudgetId" value={loanBudgetId} />
		{:else}
			<input type="hidden" name="budgetLineId" value={line.id} />
		{/if}
		<FormField label="Spent on" hint="What this part of the loan is for.">
			<input type="text" name="purpose" required maxlength={LoanBudgetLimits.longestTitle} value={line?.purpose ?? ''} />
		</FormField>
		<FormField label="Budget (£)" hint="How much of the loan it may spend.">
			<input type="number" name="amount" required min={penny} step={penny} value={line?.amount ?? ''} />
		</FormField>
		<FormField label="Expected return" hint="In the directors' words.">
			<textarea name="expectedReturn" rows="3" required maxlength={LoanBudgetLimits.longestText}>{line?.expectedReturn ?? ''}</textarea>
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…">Save the line</Button>
		</div>
	</form>
</Modal>
