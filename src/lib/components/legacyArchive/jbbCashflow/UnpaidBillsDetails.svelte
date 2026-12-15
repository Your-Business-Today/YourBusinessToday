<script lang="ts">
	import type { CostSide } from '$lib/legacyArchives/jbb/finance/cashflow/cashflowCosts';
	import UnallocatedBillsTable from './UnallocatedBillsTable.svelte';
	import UnpaidLinesTable from './UnpaidLinesTable.svelte';

	let { costs }: { costs: CostSide } = $props();

	const { unpaidLines, unallocatedBills } = $derived(costs);
	const hasUnallocated = $derived(unallocatedBills.length > 0);
</script>

<details class="mt-2">
	<summary class="cursor-pointer text-xs text-ink-subtle">Show the unpaid lines</summary>
	<p class="my-2 text-xs text-ink-subtle">
		Allocated Xero purchase lines with net still owed, for reconciling against Awaiting Payment in Xero. Part-paid bills show only their
		remainder; split lines show this project's share; credit notes are negative. The Outstanding gross total is the figure to hold
		against an Aged Payables Detail run for this site.
	</p>
	<UnpaidLinesTable lines={unpaidLines} />
	{#if hasUnallocated}
		<UnallocatedBillsTable bills={unallocatedBills} />
	{/if}
</details>
