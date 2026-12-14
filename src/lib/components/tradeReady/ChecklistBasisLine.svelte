<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import type { ChecklistBasis } from '$lib/data/tradeReady/checklistBasis';
	import { formatPounds, formatRate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import { tradeReadyPaths } from '$lib/data/tradeReady/tradeReadyPaths';
	import { workingGuesses } from '$lib/data/tradeReady/workingGuesses';
	import { textLinkClasses } from './tradeReadyStyles';

	let { basis }: { basis: ChecklistBasis } = $props();

	const context = tradeReady();
	const { checklist } = $derived(context.wording);
	const costsFrom = $derived(basis.areWorkCostsTyped ? checklist.yourFigure : checklist.ourGuess(formatRate(workingGuesses.workCostsShareOfPay)));
	const sentence = $derived(
		checklist.basis({
			pay: formatPounds(basis.pay),
			payFrom: basis.isPayTyped ? checklist.fromRefundCheck : checklist.fromYourAnswer,
			rate: formatRate(basis.deductionRate),
			workCosts: formatPounds(basis.workCosts),
			costsFrom
		})
	);
</script>

<p class="rounded-md border border-line bg-raised p-3 text-sm text-ink-muted" id="basis">
	{sentence}
	<a href={tradeReadyPaths.refundCheck} class={textLinkClasses}>{checklist.useOwnFigures}</a>
</p>
