<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { constructionRulesCheckedOn } from '$lib/data/taxCalculator/constructionRules';
	import { makingTaxDigitalPenaltyRules } from '$lib/data/taxCalculator/penaltyRules';
	import { makingTaxDigitalVerdicts, type MakingTaxDigitalCheck } from '$lib/data/tradeReady/makingTaxDigital/makingTaxDigitalCheck';
	import { nextQuarterlyUpdateAfter } from '$lib/data/tradeReady/makingTaxDigital/nextQuarterlyUpdate';
	import { formatPounds, formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import RefundRow from './RefundRow.svelte';
	import SourceLine from './SourceLine.svelte';

	let { check, income }: { check: MakingTaxDigitalCheck | null; income: number | null } = $props();

	const context = tradeReady();
	const { makingTaxDigital: wording } = $derived(context.wording);
	const { pointsBeforePenalty, penalty } = makingTaxDigitalPenaltyRules;
	const nextUpdate = nextQuarterlyUpdateAfter(new Date());
</script>

<div class="flex flex-col gap-3 rounded-md border border-line bg-raised p-4" aria-live="polite">
	{#if check === null}
		<p class="flex flex-wrap items-baseline justify-between gap-2"><span>{wording.qualifyingIncome}</span><b class="font-display text-3xl">£—</b></p>
		<p class="text-sm text-ink-subtle">{wording.typeToSee}</p>
	{:else}
		{@const { stage } = check}
		{@const figures = { taxYear: stage.measuredOnTaxYear, threshold: formatPounds(stage.qualifyingIncomeOver), appliesFrom: formatShortDate(stage.appliesFrom), daysAway: check.daysAway }}
		{@const verdict = wording.verdicts[check.verdict]}
		<p class="flex flex-col gap-1" data-verdict={check.verdict} data-applies-from={stage.appliesFrom}>
			<b class="font-display text-2xl">{verdict.headline(figures)}</b>
			<span class="text-ink-muted">{verdict.detail(figures)}</span>
		</p>
		<RefundRow label={wording.qualifyingIncome} detail={wording.qualifyingIncomeDetail} amount={income ?? 0} />
		{#if check.verdict === makingTaxDigitalVerdicts.inNow && nextUpdate !== null}
			<p class="flex flex-col border-t border-line pt-3">
				<span class="font-medium">{wording.nextUpdate}</span>
				<span class="text-sm text-ink-subtle">{wording.nextUpdateDetail(formatShortDate(nextUpdate.dueOn), nextUpdate.daysAway)}</span>
			</p>
		{/if}
		{#if check.verdict !== makingTaxDigitalVerdicts.notYet}
			<RefundRow label={wording.penalty} detail={wording.penaltyDetail(pointsBeforePenalty, formatPounds(penalty))} amount={penalty} isWarning />
		{/if}
		<SourceLine sourceUrl={stage.sourceUrl} checkedOn={constructionRulesCheckedOn} />
	{/if}
</div>
