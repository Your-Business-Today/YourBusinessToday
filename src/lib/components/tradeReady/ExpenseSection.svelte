<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ExpenseItemId } from '$lib/data/tradeReady/expenses/expenseItems';
	import ExpenseRows from './ExpenseRows.svelte';
	import { panelClasses, smallPrintClasses } from './tradeReadyStyles';

	let {
		heading,
		note = '',
		items,
		id = undefined,
		before = undefined
	}: { heading: string; note?: string; items: ExpenseItemId[]; id?: string; before?: Snippet } = $props();
</script>

<section class={panelClasses} {id} aria-label={heading}>
	<h2 class="font-display text-xl font-medium">{heading}</h2>
	{#if note !== ''}<p class={smallPrintClasses}>{note}</p>{/if}
	{@render before?.()}
	<ExpenseRows {items} />
</section>
