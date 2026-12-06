<script lang="ts">
	import type { PaymentPlan } from '$lib/data/taxCalculator/paymentPlan';
	import { formatLongDate } from '$lib/data/taxCalculator/taxDates';
	import { formatMoney, formatPercentage } from '$lib/data/taxCalculator/taxCalculatorFormatting';

	let { plan, profit }: { plan: PaymentPlan; profit: number } = $props();

	const setAsideFractionDigits = 1;
	const timeLeft = $derived(
		plan.monthsRemaining >= 1 ? `${plan.monthsRemaining} months away` : `${plan.daysRemaining} days away`
	);
	const setAsideShare = $derived(profit > 0 ? plan.amountDue / profit : null);
	const tiles = $derived([
		{ amount: formatMoney(plan.monthlySetAside), label: 'a month from now' },
		{ amount: formatMoney(plan.quarterlySetAside), label: 'a quarter from now' }
	]);
</script>

<p class="text-ink-muted">
	<strong class="font-display text-3xl font-medium text-ink">{formatMoney(plan.amountDue)}</strong><br />
	due by <strong class="text-ink">{formatLongDate(plan.dueOn)}</strong>
	{#if plan.isOverdue}
		<span class="font-medium text-caution">— overdue. Speak to HMRC or your accountant; penalties and interest may apply.</span>
	{:else}
		<span class="text-ink-subtle">({timeLeft})</span>
	{/if}
</p>
{#if !plan.isOverdue}
	<div class="grid grid-cols-2 gap-3">
		{#each tiles as tile (tile.label)}
			<div class="rounded-md bg-page p-4">
				<p class="font-display text-xl text-ink">{tile.amount}</p>
				<p class="text-xs text-ink-subtle">{tile.label}</p>
			</div>
		{/each}
	</div>
	{#if setAsideShare !== null}
		<p class="text-sm text-ink-muted">
			<strong class="text-ink">Rule of thumb:</strong> put {formatPercentage(setAsideShare, setAsideFractionDigits)} of
			every payment you receive aside and next year’s bill takes care of itself.
		</p>
	{/if}
{/if}
