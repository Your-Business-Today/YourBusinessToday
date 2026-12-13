<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { formatMiles } from '$lib/data/taxCalculator/taxCalculatorFormatting';
	import type { ExpensesEstimate } from '$lib/data/tradeReady/expenses/expensesEstimate';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';
	import ExpensesHandOn from './ExpensesHandOn.svelte';
	import RefundRow from './RefundRow.svelte';
	import TradingAllowanceRow from './TradingAllowanceRow.svelte';

	let { estimate, miles, onUse }: { estimate: ExpensesEstimate; miles: number; onUse: (total: number) => void } = $props();

	const context = tradeReady();
	const { expenses, checklist } = $derived(context.wording);
	const { claim } = $derived(estimate);
	const payFromWording = $derived({ refundCheck: checklist.fromRefundCheck, payBracket: expenses.payFromAnswer, guess: expenses.payFromGuess });
</script>

<div class="flex flex-col gap-3 rounded-md border border-line bg-raised p-4" aria-live="polite">
	<p class="flex flex-wrap items-baseline justify-between gap-2" data-expenses-total>
		<span>{expenses.total}</span>
		<b class="font-display text-3xl">{formatPounds(claim.total)}</b>
	</p>
	{#if claim.total <= 0}
		<p class="text-sm text-ink-subtle">{expenses.typeToSee}</p>
	{:else}
		{#if claim.mileage > 0}
			<RefundRow label={expenses.mileageRow} detail={expenses.mileageDetail(formatMiles(miles))} amount={claim.mileage} />
		{/if}
		<RefundRow label={expenses.saved} detail={expenses.savedDetail(formatPounds(estimate.pay), payFromWording[estimate.paySource])} amount={claim.saved} />
		{#if claim.isClaimingMileageWithVehicleCosts}
			<p class="flex flex-col border-t border-line pt-3 text-negative" data-mileage-and-van>
				<span class="font-medium">{expenses.mileageAndVan}</span>
				<span class="text-sm">{expenses.mileageAndVanDetail}</span>
			</p>
		{/if}
		{#if claim.tradingAllowanceSaving !== null}
			<TradingAllowanceRow saving={claim.tradingAllowanceSaving} />
		{/if}
		<ExpensesHandOn total={claim.total} {onUse} />
	{/if}
</div>
