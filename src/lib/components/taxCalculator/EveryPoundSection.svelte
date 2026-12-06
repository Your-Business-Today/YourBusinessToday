<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import type { TradingRouteChoices } from '$lib/client/tradingRouteChoices.svelte';
	import { isPayingHigherRates, isPersonalAllowanceTapered } from '$lib/data/taxCalculator/highIncomeSignals';
	import type { ResultPeriod } from '$lib/data/taxCalculator/resultPeriods';
	import type { TakeHomeEstimate } from '$lib/data/taxCalculator/takeHomeEstimate';
	import BreakdownCard from './BreakdownCard.svelte';
	import HighIncomeNotice from './HighIncomeNotice.svelte';
	import SectionHeading from './SectionHeading.svelte';
	import TradingRoutesCard from './TradingRoutesCard.svelte';
	import YearComparisonCard from './YearComparisonCard.svelte';

	let {
		estimate,
		period,
		tradingRouteChoices
	}: { estimate: TakeHomeEstimate; period: ResultPeriod; tradingRouteChoices: TradingRouteChoices } = $props();
</script>

<section class="flex flex-col gap-6" aria-labelledby="every-pound-heading">
	<SectionHeading stepNumber={3} eyebrow="Every pound, explained" heading="Nothing hidden in the small print." id="every-pound-heading">
		{#snippet aside()}
			<a href="#how-it-works" class="inline-flex items-center gap-1 text-sm text-action underline-offset-4 hover:underline">Where the figures come from <LineIcon kind="arrowDown" class="h-4 w-4 shrink-0" /></a>
		{/snippet}
	</SectionHeading>
	<div class="grid items-start gap-5 md:grid-cols-2">
		<BreakdownCard {estimate} {period} />
		<YearComparisonCard inputs={estimate.inputs} />
		<TradingRoutesCard {estimate} choices={tradingRouteChoices} />
	</div>
	{#if isPayingHigherRates(estimate)}
		<HighIncomeNotice isAllowanceTapered={isPersonalAllowanceTapered(estimate)} />
	{/if}
</section>
