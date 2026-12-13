<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { constructionRulesCheckedOn, grossStatusFiguresToVerify } from '$lib/data/taxCalculator/constructionRules';
	import { businessForms, type BusinessForm } from '$lib/data/tradeReady/grossStatus/grossStatusAnswers';
	import { testResults, type GrossStatusCheck } from '$lib/data/tradeReady/grossStatus/grossStatusCheck';
	import { formatPounds, formatRate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import GrossTestRows from './GrossTestRows.svelte';
	import RefundRow from './RefundRow.svelte';
	import SourceLine from './SourceLine.svelte';

	let { check, form, people }: { check: GrossStatusCheck | null; form: BusinessForm; people: number } = $props();

	const context = tradeReady();
	const { grossStatus: wording } = $derived(context.wording);
	const { verdicts } = $derived(wording);
	const { headline: beforeAnswers } = $derived(verdicts.check);
	const { grossPaymentStatus, constructionIndustryScheme } = context.rules;
	const monthsInYear = 12;
	const perPerson = formatPounds(grossPaymentStatus.turnoverPerPerson);
	const isLimitedCompany = $derived(form === businessForms.limitedCompany);
	const neededDetail = $derived(
		wording.turnoverNeededDetail({ perPerson, people, form, wholeBusiness: formatPounds(grossPaymentStatus.turnoverForWholeBusiness) })
	);
	const closeCompanyNote = $derived(isLimitedCompany ? ` ${wording.closeCompany(grossStatusFiguresToVerify.closeCompanyControllers, perPerson)}` : '');
</script>

<div class="flex flex-col gap-3 rounded-md border border-line bg-raised p-4" aria-live="polite">
	{#if check === null}
		<p class="flex flex-wrap items-baseline justify-between gap-2"><span>{beforeAnswers}</span><b class="font-display text-3xl">—</b></p>
		<p class="text-sm text-ink-subtle">{wording.typeToSee}</p>
	{:else}
		{@const verdict = verdicts[check.verdict]}
		<p class="flex flex-wrap items-baseline justify-between gap-2" data-verdict={check.verdict}>
			<span>{verdict.detail}</span>
			<b class={['font-display text-2xl', check.verdict === testResults.fail && 'text-negative']}>{verdict.headline}</b>
		</p>
		<GrossTestRows results={check.results} />
		<div data-turnover-needed><RefundRow label={wording.turnoverNeeded} detail={`${neededDetail}${closeCompanyNote}`} amount={check.turnoverNeeded} /></div>
		{#if check.shortBy !== null}
			<div data-short-by><RefundRow label={wording.shortBy} detail="" amount={check.shortBy} isWarning /></div>
		{/if}
		{#if check.keptEachYear !== null}
			{@const eachMonth = formatPounds(check.keptEachYear / monthsInYear)}
			<div data-kept><RefundRow label={wording.kept} detail={wording.keptDetail(eachMonth, formatRate(constructionIndustryScheme.registeredRate))} amount={check.keptEachYear} /></div>
		{/if}
		{#if isLimitedCompany}
			<SourceLine sourceUrl={grossStatusFiguresToVerify.sourceUrl} checkedOn={constructionRulesCheckedOn} isStillToVerify />
		{/if}
	{/if}
</div>
