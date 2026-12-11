<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { formatPoundsAndPence } from '$lib/data/books/money';
	import type { InvoiceCosts } from '$lib/data/books/costMapping/invoiceCosts';

	let { carried, costHrefOf }: { carried: InvoiceCosts; costHrefOf: (expenseId: string) => string } = $props();

	const { costs, total } = $derived(carried);
</script>

<DashboardPanel title="Costs it carries" count={costs.length}>
	<div class="flex flex-col gap-2 p-4 text-sm">
		{#each costs as cost (cost.expenseId)}
			<p><a href={costHrefOf(cost.expenseId)} class="underline">{cost.supplier}</a>: {cost.description}, {formatBritishDate(cost.expenseDate)}, {formatPoundsAndPence(cost.amount)}</p>
		{:else}
			<p class="text-ink-subtle">No cost is mapped to this invoice yet.</p>
		{/each}
		{#if costs.length > 0}<p class="font-medium">{formatPoundsAndPence(total)} in all</p>{/if}
	</div>
</DashboardPanel>
