<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { refundClaimRules, selfAssessmentPenaltyRules } from '$lib/data/taxCalculator/penaltyRules';
	import { isWorthShowing } from '$lib/data/tradeReady/checklistStakes';
	import type { CisRefundEstimate } from '$lib/data/tradeReady/cisRefund';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';
	import RefundRow from './RefundRow.svelte';
	import RefundWorkings from './RefundWorkings.svelte';

	let { estimate }: { estimate: CisRefundEstimate | null } = $props();

	const context = tradeReady();
	const { refund } = $derived(context.wording);
	const { taxYear } = context.rules;
	const isOwed = $derived(estimate !== null && isWorthShowing(estimate.difference));
	const isOwing = $derived(estimate !== null && isWorthShowing(-estimate.difference));
	const headline = $derived(isOwed ? refund.owed : isOwing ? refund.owe : refund.nothingEitherWay);
	const lostDetail = $derived(
		refund.lostDetail(formatPounds(selfAssessmentPenaltyRules.lateFiling), formatPounds(selfAssessmentPenaltyRules.dailyAfterThreeMonths), refundClaimRules.yearsToClaim)
	);
</script>

<div class="flex flex-col gap-3 rounded-md border border-line bg-raised p-4" aria-live="polite">
	{#if estimate === null}
		<p class="flex flex-wrap items-baseline justify-between gap-2"><span>{refund.owed}</span><b class="font-display text-3xl">£—</b></p>
		<p class="text-sm text-ink-subtle">{refund.typeToSee}</p>
	{:else}
		<p class="flex flex-wrap items-baseline justify-between gap-2" data-refund-headline>
			<span>{headline}</span>
			<b class={['font-display text-3xl', isOwing ? 'text-negative' : 'text-positive']}>{formatPounds(estimate.difference)}</b>
		</p>
		{#if estimate.tiedUpByUnregisteredRate > 0}
			<RefundRow label={refund.tiedUp} detail={refund.tiedUpDetail} amount={estimate.tiedUpByUnregisteredRate} />
		{/if}
		<RefundRow label={refund.yourTax} detail={refund.yourTaxDetail(taxYear)} amount={estimate.due} />
		<RefundRow label={refund.deducted} detail="" amount={estimate.deducted} />
		{#if isOwed}
			<RefundRow label={refund.lostIfNothingDone} detail={lostDetail} amount={estimate.difference} isWarning />
			<p class="text-sm font-medium">{refund.claimAdvice}</p>
		{/if}
		{#if isOwing}<p class="text-sm font-medium">{refund.oweAdvice}</p>{/if}
		<RefundWorkings {estimate} />
	{/if}
</div>
