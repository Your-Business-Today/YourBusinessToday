<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import type { ExpenseItemId } from '$lib/data/tradeReady/expenses/expenseItems';
	import MoneyField from './MoneyField.svelte';

	let { items }: { items: ExpenseItemId[] } = $props();

	const context = tradeReady();
	const { expenses: wording } = $derived(context.wording);
	const { expenses } = context.device;
	const itemWordings = $derived(wording.items);
</script>

{#each items as id (id)}
	{@const { label, detail } = itemWordings[id]}
	<MoneyField id={`expense-${id}`} {label} hint={detail} bind:value={() => expenses.amountOf(id), (amount) => expenses.type(id, amount)} />
{/each}
