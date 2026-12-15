<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { serviceCostLimits } from '$lib/data/books/serviceCosts/serviceCostRules';
	import type { PayingCompany } from '$lib/data/books/serviceCosts/payingCompany';
	import ServiceChoiceFields from './ServiceChoiceFields.svelte';

	let { isOpen = $bindable(), companies }: { isOpen: boolean; companies: PayingCompany[] } = $props();

	const tracker = new FormTracker();
	const close = () => (isOpen = false);
	const penny = '0.01';
</script>

<Modal title="Type in a bill" bind:isOpen>
	<form method="POST" action="?/recordServiceCost" use:enhance={tracker.submit(close, { shouldKeepFields: true })} class="flex flex-col gap-4">
		<p class="text-sm text-ink-subtle">For a company whose bills are not read, such as Jewel Enterprises. The same bill typed again replaces it.</p>
		<ServiceChoiceFields {companies} companyLabel="Paid by" />
		<FormField label="Date on the bill">
			<input type="date" name="billedOn" required />
		</FormField>
		<FormField label="Amount" hint="In pounds, as the company's books keep it.">
			<input type="number" name="amount" required min={penny} step={penny} />
		</FormField>
		<FormField label="Bill number">
			<input type="text" name="billReference" maxlength={serviceCostLimits.longestBillReference} />
		</FormField>
		<FormErrorNote message={tracker.errorMessage} />
		<div class="flex justify-end">
			<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Keeping…">Keep the bill</Button>
		</div>
	</form>
</Modal>
