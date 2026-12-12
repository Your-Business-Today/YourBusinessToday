<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import type { JournalChoices } from '$lib/data/books/presses/journalChoices';

	let { choices }: { choices: JournalChoices } = $props();
</script>

<FormField label="What the cost is for">
	<input type="text" name="description" required />
</FormField>
<FormField label="Expense account">
	<select name="expenseAccountId" required value="">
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
