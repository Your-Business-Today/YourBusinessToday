<script lang="ts">
	import { tradeReady } from '$lib/client/tradeReady/tradeReadyContext';
	import { reverseChargeRules } from '$lib/data/taxCalculator/vatRules';
	import { formatMoney } from '$lib/data/taxCalculator/taxCalculatorFormatting';
	import { invoiceVatChoices, type InvoiceDraft } from '$lib/data/tradeReady/invoice/invoiceDraft';
	import { chargedRows, totalRows } from '$lib/data/tradeReady/invoice/invoicePaperRows';
	import type { InvoiceTotals } from '$lib/data/tradeReady/invoice/invoiceTotals';
	import { formatRate } from '$lib/data/tradeReady/tradeReadyFormatting';
	import BreakdownTable from '$lib/components/taxCalculator/BreakdownTable.svelte';
	import InvoicePaperHeader from './InvoicePaperHeader.svelte';

	let { draft, totals }: { draft: InvoiceDraft; totals: InvoiceTotals } = $props();

	const context = tradeReady();
	const { invoice: wording } = $derived(context.wording);
	const { paper } = $derived(wording);
	const { kinds } = $derived(paper);
</script>

<article lang="en" class="flex flex-col gap-5 rounded-md border border-line bg-surface p-5 print:border-0 print:p-0" aria-label={paper.invoice} id="invoice-paper">
	<InvoicePaperHeader {draft} />
	<BreakdownTable rows={chargedRows(draft.lines, kinds)} label={paper.linesLabel} />
	<BreakdownTable rows={totalRows(totals, paper)} label={paper.totalsLabel} />
	{#if draft.vat === invoiceVatChoices.reverseCharge}
		<p class="rounded-md border border-line p-3" data-reverse-charge>
			<b>{reverseChargeRules.invoiceWording}</b><br />
			{paper.reverseChargeVat(formatRate(totals.vatRate))}: <b data-reverse-charge-vat>{formatMoney(totals.reverseChargeVat)}</b>
		</p>
	{/if}
</article>
