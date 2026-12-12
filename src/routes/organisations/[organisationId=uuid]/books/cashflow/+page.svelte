<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import FlashMessage from '$lib/components/workspace/FlashMessage.svelte';
	import Button from '$lib/components/site/Button.svelte';
	import CashflowItemModal from '$lib/components/books/CashflowItemModal.svelte';
	import CashflowForecastTable from '$lib/components/books/CashflowForecastTable.svelte';
	import CashflowWeeksTable from '$lib/components/books/CashflowWeeksTable.svelte';
	import ForecastAgainstActualTable from '$lib/components/books/ForecastAgainstActualTable.svelte';
	import CostCentreFilter from '$lib/components/books/CostCentreFilter.svelte';
	import CashflowItemsTable from '$lib/components/books/CashflowItemsTable.svelte';
	import CostProjectionTable from '$lib/components/books/CostProjectionTable.svelte';
	import LoanBudgetLinesTable from '$lib/components/books/LoanBudgetLinesTable.svelte';
	import LoanBudgetPresses from '$lib/components/books/LoanBudgetPresses.svelte';
	import LoanBudgetModal from '$lib/components/books/LoanBudgetModal.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const cashflowTitle = framePageLabels.cashflow;
	const pressMessage = $derived(form?.pressMessage);
	let isAddingItem = $state(false);
	let isOpeningBudget = $state(false);
	const { standing, months, items, loanBudgets, projections, projectionMonthInWords, booksOrganisation } = $derived(data);
	const { finishedWeeks, forecastStanding, snapshotsHref, itemCostCentres } = $derived(data);
	const { weeks, weekPaths, weeksStanding, costCentres, chosenCostCentreId, isLeavingOutProposed, placings } = $derived(data);
</script>

<svelte:head>
	<title>{cashflowTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={cashflowTitle}>
	{#snippet actions()}
		<Button onclick={() => (isOpeningBudget = true)}>Open a loan budget</Button>
		<Button look="primary" onclick={() => (isAddingItem = true)}>Add a forecast item</Button>
	{/snippet}
	<p class="text-sm text-ink-subtle">{standing}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FlashMessage message={pressMessage} />
	<DashboardPanel title="Thirteen weeks" count={weeks.length}>
		<CostCentreFilter {costCentres} chosen={chosenCostCentreId} {isLeavingOutProposed} />
		<p class="mb-3 text-sm text-ink-subtle">{weeksStanding}</p>
		<CashflowWeeksTable {weeks} {weekPaths} />
	</DashboardPanel>
	<DashboardPanel title="Forecast against actual" count={finishedWeeks.length}>
		<p class="mb-3 text-sm text-ink-subtle">{forecastStanding} <a href={snapshotsHref} class="underline">Every snapshot</a></p>
		<ForecastAgainstActualTable weeks={finishedWeeks} />
	</DashboardPanel>
	<DashboardPanel title="Twelve-month forecast" count={months.length}>
		<CashflowForecastTable {months} />
	</DashboardPanel>
	<DashboardPanel title="Projects: cost so far and by {projectionMonthInWords}" count={projections.length}>
		<CostProjectionTable {projections} byMonthInWords={projectionMonthInWords} />
	</DashboardPanel>
	<DashboardPanel title="Forecast items" count={items.length}>
		<CashflowItemsTable {items} {placings} costCentreChoices={itemCostCentres} />
	</DashboardPanel>
	{#each loanBudgets as budget (budget.id)}
		<DashboardPanel title="Loan budget: {budget.title}" count={budget.lineCount}>
			<p class="mb-3 text-sm text-ink-subtle">{budget.standing}</p>
			<LoanBudgetPresses {budget} />
			<LoanBudgetLinesTable lines={budget.lines} label="Lines of {budget.title}" loanBudgetId={budget.id} />
		</DashboardPanel>
	{/each}
</div>

<CashflowItemModal item={null} bind:isOpen={isAddingItem} />
<LoanBudgetModal budget={null} bind:isOpen={isOpeningBudget} />
