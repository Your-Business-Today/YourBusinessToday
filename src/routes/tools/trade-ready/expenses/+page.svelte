<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ExpenseSection from '$lib/components/tradeReady/ExpenseSection.svelte';
	import ExpensesResult from '$lib/components/tradeReady/ExpensesResult.svelte';
	import ExpensesTradePicker from '$lib/components/tradeReady/ExpensesTradePicker.svelte';
	import MilesField from '$lib/components/tradeReady/MilesField.svelte';
	import NotAllowedPanel from '$lib/components/tradeReady/NotAllowedPanel.svelte';
	import { leadClasses, smallPrintClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { everyTradeExpenses, expensesShownFor, travelExpenses } from '$lib/data/tradeReady/expenses/expenseItems';
	import { expensesEstimateFor } from '$lib/data/tradeReady/expenses/expensesEstimate';
	import { tradeExpenses } from '$lib/data/tradeReady/expenses/tradeExpenses';
	import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';
	import { goto } from '$app/navigation';

	const context = tradeReady();
	const { expenses: wording, questions, refund } = $derived(context.wording);
	const { device, rules } = context;
	const { expenses } = device;
	const answers = $derived(device.answers);
	const trade = $derived(expenses.trade ?? answers.trade ?? 'other');
	const tradeItems = $derived(tradeExpenses[trade]);
	const { trade: tradeQuestion } = $derived(questions);
	const { choices: tradeChoices } = $derived(tradeQuestion);
	const { label: tradeName } = $derived(tradeChoices[trade]);
	const itemsShown = $derived(expensesShownFor(trade));
	const estimate = $derived(
		expensesEstimateFor({ amounts: expenses.typedAmounts, itemsShown, miles: expenses.typedMiles }, answers, device.typedFigures, rules)
	);

	function useInRefundCheck(total: number): void {
		device.workCosts = String(Math.round(total));
		goto(tradeReadyPaths.refundCheck);
	}
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead}</p>
	<ExpensesTradePicker {trade} onPick={(picked) => (expenses.trade = picked)} />
</section>
<form class="flex flex-col gap-6" onsubmit={(event) => event.preventDefault()} novalidate>
	{#if tradeItems.length > 0}
		<ExpenseSection id="trade-expenses" heading={wording.forYourTrade} note={tradeName} items={tradeItems} />
	{/if}
	<ExpenseSection heading={wording.everyTrade} items={everyTradeExpenses} />
	<ExpenseSection heading={wording.gettingToSite} items={travelExpenses}>
		{#snippet before()}<MilesField />{/snippet}
	</ExpenseSection>
</form>
<ExpensesResult {estimate} miles={expenses.typedMiles} onUse={useInRefundCheck} />
<p class={smallPrintClasses}>{wording.privateShare} {refund.guidance}</p>
<NotAllowedPanel />
