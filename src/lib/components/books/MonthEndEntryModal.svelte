<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { JournalChoices } from '$lib/data/books/presses/journalChoices';
	import { releaseMonthLimits } from '$lib/data/books/periodEndRules';
	import MonthEndCostFields from './MonthEndCostFields.svelte';

	let { choices, isPrepayment, isOpen = $bindable() }: { choices: JournalChoices; isPrepayment: boolean; isOpen: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Posted' });
	const title = $derived(isPrepayment ? 'Spread a cost paid up front' : 'Accrue a cost not yet billed');
	const action = $derived(isPrepayment ? '?/releasePrepayment' : '?/accrueCost');
	const close = () => (isOpen = false);
</script>

<Modal {title} bind:isOpen>
	<form method="POST" {action} use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		{#if isPrepayment}
			<FormField label="First month it covers"><input type="month" name="firstMonthKey" required /></FormField>
			<FormField label="Months it covers" hint={`From ${releaseMonthLimits.fewest} to ${releaseMonthLimits.most}.`}>
				<input type="number" name="monthCount" min={releaseMonthLimits.fewest} max={releaseMonthLimits.most} step="1" required />
			</FormField>
			<FormField label="Whole amount paid, in pounds"><input type="text" inputmode="decimal" name="totalAmount" required /></FormField>
		{:else}
			<FormField label="Month the cost was incurred in" hint="It is reversed the month after."><input type="month" name="monthKey" required /></FormField>
			<FormField label="Amount, in pounds"><input type="text" inputmode="decimal" name="amount" required /></FormField>
		{/if}
		<MonthEndCostFields {choices} />
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Posting…">Post it</Button>
		</div>
	</form>
</Modal>
