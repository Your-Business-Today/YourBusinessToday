<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import BreakdownTable from '$lib/components/taxCalculator/BreakdownTable.svelte';
	import { line, total } from '$lib/data/taxCalculator/breakdownRow';
	import { formatMoney } from '$lib/data/taxCalculator/taxCalculatorFormatting';
	import type { CisRefundEstimate } from '$lib/data/tradeReady/cisRefund';
	import { formatPounds } from '$lib/data/tradeReady/tradeReadyFormatting';
	import SourceLine from './SourceLine.svelte';
	import { disclosureSummaryClasses } from './tradeReadyStyles';

	let { estimate }: { estimate: CisRefundEstimate } = $props();

	const context = tradeReady();
	const { refund } = $derived(context.wording);
	const { incomeTax, nationalInsurance, verifiedOn } = context.rules;
	const rowLabels = $derived(refund.workingRows);
	const differenceSign = $derived(estimate.difference < 0 ? '−' : '');
	const rows = $derived([
		line(rowLabels.profit, formatPounds(estimate.profit)),
		line(rowLabels.personalAllowance, formatPounds(estimate.personalAllowance)),
		line(rowLabels.taxableProfit, formatPounds(estimate.taxableProfit)),
		line(rowLabels.incomeTax, formatPounds(estimate.incomeTax)),
		line(rowLabels.class4, formatPounds(estimate.class4)),
		line(rowLabels.due, formatPounds(estimate.due)),
		line(rowLabels.deducted, formatPounds(estimate.deducted)),
		total(rowLabels.difference, `${differenceSign}${formatPounds(estimate.difference)}`)
	]);
	const { class2WeeklyRate, smallProfitsThreshold } = nationalInsurance;
	const isUnderSmallProfits = $derived(estimate.profit < smallProfitsThreshold);
</script>

<details class="border-t border-line pt-2">
	<summary class={disclosureSummaryClasses}>{refund.workingsHeading}</summary>
	<BreakdownTable {rows} label={refund.workingsHeading} />
	{#if isUnderSmallProfits}
		<p class="text-sm text-ink-subtle">{refund.class2Note(formatPounds(smallProfitsThreshold), formatMoney(class2WeeklyRate))}</p>
	{/if}
	<SourceLine sourceUrl={incomeTax.sourceUrl} checkedOn={verifiedOn} />
</details>
