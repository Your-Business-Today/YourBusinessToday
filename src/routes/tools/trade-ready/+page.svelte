<script lang="ts">
	import { constructionRulesCheckedOn } from '$lib/data/taxCalculator/constructionRules';
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RefundCheckForm from '$lib/components/tradeReady/RefundCheckForm.svelte';
	import RefundResult from '$lib/components/tradeReady/RefundResult.svelte';
	import ChecklistCallToAction from '$lib/components/tradeReady/ChecklistCallToAction.svelte';
	import SourceLine from '$lib/components/tradeReady/SourceLine.svelte';
	import { leadClasses, panelClasses, smallPrintClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { refundCheckEstimate } from '$lib/data/tradeReady/refundCheckEstimate';

	const context = tradeReady();
	const { refund } = $derived(context.wording);
	const { device, rules } = context;
	const { constructionIndustryScheme } = rules;
	const estimate = $derived(refundCheckEstimate(device.typedFigures, device.deductionChoice, device.exactDeductedAmount, rules));
</script>

<section class="flex flex-col gap-3">
	<PageTitle>{refund.heading}</PageTitle>
	<p class={leadClasses}>{refund.lead}</p>
	<p class={smallPrintClasses}>{refund.plainCis}</p>
</section>
<section class={panelClasses} aria-label={refund.heading}>
	<RefundCheckForm />
	<RefundResult {estimate} />
	<p class={smallPrintClasses}>{refund.guidance}</p>
	<SourceLine sourceUrl={constructionIndustryScheme.sourceUrl} checkedOn={constructionRulesCheckedOn} />
</section>
<ChecklistCallToAction />
