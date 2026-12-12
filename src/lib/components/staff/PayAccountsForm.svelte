<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import PayAccountField from './PayAccountField.svelte';
	import { costAccountNames, payAccountInput, payAccountLabels, payAccountNames, type PayAccountName } from '$lib/data/staff/payBooks/payAccounts';
	import type { PayAccountChoices } from '$lib/server/staff/payBooks/readPayAccountChoices';

	let { accounts }: { accounts: PayAccountChoices } = $props();

	const { chosen, choices } = $derived(accounts);
	const optionsFor = (name: PayAccountName) => choices.filter((choice) => choice.isCost === costAccountNames.includes(name));
</script>

<form method="POST" action="?/chooseAccounts" class="grid gap-4 md:grid-cols-2">
	{#each payAccountNames as name (name)}
		<PayAccountField name={payAccountInput(name)} label={payAccountLabels[name]} options={optionsFor(name)} chosen={chosen?.[name]} />
	{/each}
	<div class="md:col-span-2">
		<Button type="submit" look="primary">Save the accounts</Button>
	</div>
</form>
