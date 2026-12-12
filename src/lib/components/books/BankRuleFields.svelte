<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { bankRuleLimits } from '$lib/data/books/bankRuleRules';
	import { BankRuleDirections, BankRuleKinds, type BankRuleKind } from '$lib/data/books/bankRuleTerms';
	import type { BankMatchChoices } from '$lib/data/books/presses/moneyOutChoices';
	import type { BillingChoice } from '$lib/data/books/organisationBilling';

	let { choices, otherAccounts }: { choices: BankMatchChoices; otherAccounts: BillingChoice[] } = $props();

	const directionLabels = { in: 'Money in', out: 'Money out', either: 'Either way' };
	let matchedAs: BankRuleKind = $state(BankRuleKinds.cost);
	const isCost = $derived(matchedAs === BankRuleKinds.cost);
	const accounts = $derived(isCost ? choices.expenseAccounts : otherAccounts);
	const accountName = $derived(isCost ? 'expenseAccountId' : 'accountId');
</script>

<FormField label="Counterparty" hint="As the statement names them; matched whole, whatever the case.">
	<input type="text" name="counterparty" required maxlength={bankRuleLimits.counterpartyLength} />
</FormField>
<FormField label="Which lines">
	<select name="direction" required>
		{#each Object.values(BankRuleDirections) as direction (direction)}
			<option value={direction}>{directionLabels[direction]}</option>
		{/each}
	</select>
</FormField>
<FormField label="Each line is">
	<select name="matchedAs" bind:value={matchedAs}>
		<option value={BankRuleKinds.cost}>A cost, paid that day</option>
		<option value={BankRuleKinds.account}>Money moving another account, such as a director's loan</option>
	</select>
</FormField>
<FormField label={isCost ? 'Expense account' : 'Other account'}>
	<select name={accountName} required value="">
		<option value="" disabled>Pick the account</option>
		{#each accounts as account (account.id)}
			<option value={account.id}>{account.label}</option>
		{/each}
	</select>
</FormField>
<FormField label="What it is" hint={isCost ? 'Leave empty, or what the cost is for.' : 'Such as Loan from James.'}>
	<input type="text" name="description" required={!isCost} maxlength={bankRuleLimits.descriptionLength} />
</FormField>
{#if isCost}
	<FormField label="Cost centre">
		<select name="costCentreId" value="">
			<option value="">None</option>
			{#each choices.costCentres as costCentre (costCentre.id)}
				<option value={costCentre.id}>{costCentre.label}</option>
			{/each}
		</select>
	</FormField>
{/if}
<label class="flex items-center gap-2 text-sm text-ink">
	<input type="checkbox" name="applyNow" />
	Match now every unmatched line already in the books that it covers
</label>
