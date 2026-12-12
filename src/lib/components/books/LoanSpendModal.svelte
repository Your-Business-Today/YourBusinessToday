<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { LoanBudgetLimits } from '$lib/data/books/loanBudget/loanBudget';
	import type { BudgetLineRow } from '$lib/data/books/page/loanBudgetRows';

	let { line, isOpen = $bindable() }: { line: BudgetLineRow; isOpen: boolean } = $props();

	const tracker = new FormTracker();
	const close = () => (isOpen = false);
	const title = $derived(`Record a spend from ${line.purpose}`);
	const penny = '0.01';
</script>

<Modal {title} bind:isOpen>
	<form method="POST" action="?/recordLoanSpend" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<input type="hidden" name="budgetLineId" value={line.id} />
		<FormField label="Day spent">
			<input type="date" name="spentOn" required />
		</FormField>
		<FormField label="Amount (£)">
			<input type="number" name="amount" required min={penny} step={penny} />
		</FormField>
		<FormField label="What it was spent on" hint="Such as Two laptops from Dell.">
			<input type="text" name="description" required maxlength={LoanBudgetLimits.longestTitle} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Recording…">Record the spend</Button>
		</div>
	</form>
</Modal>
