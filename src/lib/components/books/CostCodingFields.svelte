<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { MoneyOutChoices } from '$lib/data/books/presses/moneyOutChoices';

	let { choices }: { choices: MoneyOutChoices } = $props();

	let isPaidUpFront = $state(false);
	const accountHint = $derived(isPaidUpFront ? 'Coded to Prepayments, since it pays for months to come.' : 'The expense account the cost is coded to.');
</script>

<FormField label="What it was for" class="md:col-span-2">
	<input type="text" name="description" />
</FormField>
<FormField label="Expense account" hint={accountHint}>
	<select name="expenseAccountId" required={!isPaidUpFront} disabled={isPaidUpFront} value="">
		<option value="" disabled>Pick the account</option>
		{#each choices.expenseAccounts as account (account.id)}
			<option value={account.id}>{account.label}</option>
		{/each}
	</select>
</FormField>
<FormField label="Cost centre">
	<select name="costCentreId" value="">
		<option value="">None</option>
		{#each choices.costCentres as costCentre (costCentre.id)}
			<option value={costCentre.id}>{costCentre.label}</option>
		{/each}
	</select>
</FormField>
<label class="flex items-center gap-2 text-sm text-ink md:col-span-2">
	<input type="checkbox" name="isPaidUpFront" bind:checked={isPaidUpFront} />
	It pays for months to come, such as a year of insurance
</label>
