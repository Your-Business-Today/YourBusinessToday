<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { pennyStep } from '$lib/components/organisations/billing/billingFormChoices';
	import type { CostFormChoices } from '$lib/data/books/presses/moneyOutChoices';
	import CostCodingFields from './CostCodingFields.svelte';
	import BillFields from './BillFields.svelte';
	import CostVatFields from './CostVatFields.svelte';

	let { choices }: { choices: CostFormChoices } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/recordCost" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-col gap-6">
	<div class="grid gap-4 md:grid-cols-2">
		<FormField label="Supplier" hint="Who the cost is from; a new name goes on the supplier register.">
			<input type="text" name="supplier" required list="register-suppliers" />
			<datalist id="register-suppliers">
				{#each choices.supplierNames as supplierName (supplierName)}<option value={supplierName}></option>{/each}
			</datalist>
		</FormField>
		<FormField label="Dated" hint="As the bill is dated.">
			<input type="date" name="expenseDate" required value={choices.today} />
		</FormField>
		<FormField label="Amount" hint="In pounds, as the bill gives it, VAT included.">
			<input type="number" name="amount" required min={pennyStep} step={pennyStep} />
		</FormField>
		<label class="flex items-center gap-2 self-end text-sm text-ink">
			<input type="checkbox" name="isPaid" />
			Paid already
		</label>
		<CostVatFields vatChoice={choices.vatChoice} />
		<CostCodingFields {choices} />
		<BillFields />
	</div>
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex flex-wrap gap-2">
		<Button type="submit" look="primary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Recording…">Record the cost</Button>
	</div>
</form>
