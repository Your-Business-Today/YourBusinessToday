<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { constructionRulesCheckedOn } from '$lib/data/taxCalculator/constructionRules';
	import { reverseChargeRules, vatRateRules } from '$lib/data/taxCalculator/vatRules';
	import { invoiceCisChoices, invoiceVatChoices, type InvoiceCis, type InvoiceVat } from '$lib/data/tradeReady/invoice/invoiceDraft';
	import { formatRate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import type { Choice } from '$lib/data/tradeReady/wording/refundWordingType';
	import ChoiceChips from './ChoiceChips.svelte';
	import SourceLine from './SourceLine.svelte';
	import { panelClasses, smallPrintClasses } from './tradeReadyStyles';

	let { cis, vat }: { cis: InvoiceCis; vat: InvoiceVat } = $props();

	const context = tradeReady();
	const { invoice: wording } = $derived(context.wording);
	const { invoice } = context.device;
	const { cisChoices, vatChoices } = $derived(wording);
	const cisOptions = $derived(Object.values(invoiceCisChoices).map((key): [InvoiceCis, Choice] => [key, cisChoices[key]]));
	const vatOptions = $derived(Object.values(invoiceVatChoices).map((key): [InvoiceVat, Choice] => [key, vatChoices[key]]));
</script>

<section class={panelClasses} aria-label={wording.cisLabel}>
	<div data-terms="cis"><ChoiceChips label={wording.cisLabel} choices={cisOptions} picked={cis} onPick={(picked) => (invoice.cis = picked)} /></div>
	<div data-terms="vat"><ChoiceChips label={wording.vatLabel} choices={vatOptions} picked={vat} onPick={(picked) => (invoice.vat = picked)} /></div>
	{#if vat !== invoiceVatChoices.none}
		<p class={smallPrintClasses}>{wording.vatRates(formatRate(vatRateRules.standardRate))}</p>
		<SourceLine sourceUrl={reverseChargeRules.sourceUrl} checkedOn={constructionRulesCheckedOn} />
	{/if}
</section>
