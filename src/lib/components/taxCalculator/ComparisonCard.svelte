<script lang="ts">
	import type { SavedComparison } from '$lib/client/savedComparisons.svelte';
	import { monthsPerYear } from '$lib/data/taxCalculator/resultPeriods';
	import { formatMoney, signed } from '$lib/data/taxCalculator/taxCalculatorFormatting';
	import SavedTradingRoutes from './SavedTradingRoutes.svelte';

	let {
		comparison,
		currentTakeHome,
		onLoad,
		onRemove
	}: {
		comparison: SavedComparison;
		currentTakeHome: number | null;
		onLoad: () => void;
		onRemove: () => void;
	} = $props();

	const smallestVisibleDifference = 0.01;
	const monthlyDifference = $derived(
		currentTakeHome === null ? null : (comparison.takeHome - currentTakeHome) / monthsPerYear
	);
	const figures = $derived([
		{ label: 'Earnings', amount: comparison.grossEarnings },
		{ label: 'Income tax', amount: comparison.incomeTax },
		{ label: 'National Insurance', amount: comparison.nationalInsurance },
		{ label: 'Student loan', amount: comparison.studentLoan },
		{ label: 'Pension', amount: comparison.pension }
	].filter((figure) => figure.amount > 0));
</script>

<article class="flex min-w-0 flex-col gap-4 rounded-md border border-line bg-surface p-6">
	<p class="text-sm text-ink-muted">{comparison.label}</p>
	<p class="font-display text-3xl font-medium">{formatMoney(comparison.takeHome / monthsPerYear)}<span class="ml-1 text-sm text-ink-subtle">/ month</span></p>
	{#if monthlyDifference !== null && Math.abs(monthlyDifference) >= smallestVisibleDifference}
		<p class={`text-sm ${monthlyDifference > 0 ? 'text-positive' : 'text-caution'}`}>{signed(monthlyDifference)} a month vs. your current estimate</p>
	{:else if monthlyDifference !== null}
		<p class="text-sm text-ink-subtle">Matches your current estimate</p>
	{/if}
	<dl class="flex flex-col gap-2 text-sm">
		{#each figures as figure (figure.label)}
			<div class="flex justify-between gap-3 border-b border-line pb-2">
				<dt class="text-ink-subtle">{figure.label} a year</dt>
				<dd class="font-mono">{formatMoney(figure.amount)}</dd>
			</div>
		{/each}
	</dl>
	{#if comparison.tradingRoutes}<SavedTradingRoutes takeHomes={comparison.tradingRoutes} />{/if}
	<div class="mt-auto flex gap-2">
		<button type="button" onclick={onLoad} class="min-h-11 flex-1 rounded border border-line-strong bg-surface px-4 font-display text-sm font-medium text-action transition hover:brightness-110">Load these numbers</button>
		<button type="button" onclick={onRemove} class="min-h-11 rounded border border-line px-4 text-sm text-ink-muted transition hover:border-caution hover:text-caution" aria-label={`Remove ${comparison.label}`}>Remove</button>
	</div>
</article>
