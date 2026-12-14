<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import Button from '$lib/components/site/Button.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import InvoiceDetailsForm from '$lib/components/tradeReady/InvoiceDetailsForm.svelte';
	import InvoiceGapsLine from '$lib/components/tradeReady/InvoiceGapsLine.svelte';
	import InvoiceLinesPanel from '$lib/components/tradeReady/InvoiceLinesPanel.svelte';
	import InvoicePaper from '$lib/components/tradeReady/InvoicePaper.svelte';
	import InvoiceTermsPanel from '$lib/components/tradeReady/InvoiceTermsPanel.svelte';
	import { leadClasses, smallPrintClasses } from '$lib/components/tradeReady/tradeReadyStyles';
	import { invoiceTermsFromAnswers } from '$lib/data/tradeReady/invoice/invoiceTermsFromAnswers';
	import { invoiceVatChoices } from '$lib/data/tradeReady/invoice/invoiceDraft';
	import { missingFrom } from '$lib/data/tradeReady/invoice/invoiceGaps';
	import { invoiceTotalsFor } from '$lib/data/tradeReady/invoice/invoiceTotals';

	const context = tradeReady();
	const { invoice: wording, refund } = $derived(context.wording);
	const { device, rules } = context;
	const { invoice } = device;
	const fromAnswers = $derived(invoiceTermsFromAnswers(device.answers));
	const draft = $derived(invoice.draftWith(invoice.cis ?? fromAnswers.cis, invoice.vat ?? fromAnswers.vat));
	const totals = $derived(invoiceTotalsFor(draft, rules));
	const missing = $derived(missingFrom(draft, totals.net));
</script>

<section class="flex flex-col gap-3 print:hidden">
	<PageTitle>{wording.heading}</PageTitle>
	<p class={leadClasses}>{wording.lead}</p>
</section>
<form class="flex flex-col gap-6 print:hidden" onsubmit={(event) => event.preventDefault()} novalidate id="invoice-form">
	<InvoiceDetailsForm isVatRegistered={draft.vat !== invoiceVatChoices.none} />
	<InvoiceLinesPanel />
	<InvoiceTermsPanel cis={draft.cis} vat={draft.vat} />
</form>
<InvoiceGapsLine {missing} />
{#if wording.paperInEnglish !== null}<p class={`${smallPrintClasses} print:hidden`}>{wording.paperInEnglish}</p>{/if}
<InvoicePaper {draft} {totals} />
<div class="flex flex-col gap-2 print:hidden">
	<Button look="primary" size="large" onclick={() => window.print()}>{wording.print}</Button>
	<p class={smallPrintClasses}>{refund.guidance}</p>
</div>
