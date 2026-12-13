<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import MakingTaxDigitalForm from '$lib/components/tradeReady/MakingTaxDigitalForm.svelte';
	import MakingTaxDigitalResult from '$lib/components/tradeReady/MakingTaxDigitalResult.svelte';
	import ReadinessList from '$lib/components/tradeReady/ReadinessList.svelte';
	import { leadClasses, panelClasses, smallPrintClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { workingArrangements } from '$lib/data/tradeReady/checklistAnswers';
	import { makingTaxDigitalCheckFor, qualifyingIncomeOf } from '$lib/data/tradeReady/makingTaxDigital/makingTaxDigitalCheck';
	import { makingTaxDigitalStages } from '$lib/data/tradeReady/makingTaxDigitalStages';

	const context = tradeReady();
	const { makingTaxDigital: wording } = $derived(context.wording);
	const { device } = context;
	const { makingTaxDigital } = device;
	const [earliestStage] = makingTaxDigitalStages;
	const answers = $derived(device.answers);
	const isLimitedCompany = $derived(answers.workingArrangement === workingArrangements.limitedCompany);
	const taxYear = $derived(makingTaxDigital.taxYear ?? earliestStage.measuredOnTaxYear);
	const income = $derived(qualifyingIncomeOf(makingTaxDigital.typedIncome));
	const check = $derived(makingTaxDigitalCheckFor(income, taxYear, new Date()));
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead}</p>
	{#if isLimitedCompany}<p class={smallPrintClasses}>{wording.limitedCompany}</p>{/if}
</section>
<section class={panelClasses} aria-label={wording.heading}>
	<MakingTaxDigitalForm {taxYear} />
	<MakingTaxDigitalResult {check} {income} />
</section>
<ReadinessList />
