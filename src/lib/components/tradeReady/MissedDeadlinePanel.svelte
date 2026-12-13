<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { makingTaxDigitalLatePaymentRules, makingTaxDigitalPenaltyRules, selfAssessmentPenaltyRules } from '$lib/data/taxCalculator/penaltyRules';
	import { missedDeadlineFigures } from '$lib/data/tradeReady/keyDates/missedDeadlineFigures';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';
	import SourceLine from './SourceLine.svelte';
	import { panelClasses, smallPrintClasses } from './tradeReadyStyles';

	const context = tradeReady();
	const { keyDates: wording } = $derived(context.wording);
	const { verifiedOn } = context.rules;
	const rows = $derived(wording.missedRows(missedDeadlineFigures()));
	const { pointsBeforePenalty, penalty } = makingTaxDigitalPenaltyRules;
</script>

<section class={panelClasses} aria-label={wording.missedHeading}>
	<h2 class="font-display text-xl font-medium">{wording.missedHeading}</h2>
	<dl class="flex flex-col">
		{#each rows as row (row.label)}
			<div class="flex flex-col gap-1 border-b border-line py-3 sm:flex-row sm:gap-4">
				<dt class="font-medium text-ink sm:w-40 sm:shrink-0">{row.label}</dt>
				<dd class="text-ink-muted">{row.detail}</dd>
			</div>
		{/each}
	</dl>
	<p class={smallPrintClasses}>{wording.pointsPenalty(pointsBeforePenalty, formatPounds(penalty))} {wording.missedAdvice}</p>
	<SourceLine sourceUrl={selfAssessmentPenaltyRules.sourceUrl} checkedOn={verifiedOn} />
	<SourceLine sourceUrl={makingTaxDigitalLatePaymentRules.sourceUrl} checkedOn={verifiedOn} isStillToVerify={makingTaxDigitalLatePaymentRules.isStillToVerify} />
</section>
