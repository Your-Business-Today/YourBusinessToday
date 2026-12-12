<script lang="ts">
	import InvoiceDateHistoryPanel from '$lib/components/books/InvoiceDateHistoryPanel.svelte';
	import InvoiceDocumentPage from '$lib/components/books/InvoiceDocumentPage.svelte';
	import InvoicePressesPanel from '$lib/components/books/InvoicePressesPanel.svelte';
	import InvoiceQuoteSourcePanel from '$lib/components/books/InvoiceQuoteSourcePanel.svelte';
	import InvoiceCostsPanel from '$lib/components/books/InvoiceCostsPanel.svelte';
	import { costMappingPathOf } from '$lib/data/books/page/costMappingPaths';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { hasAnyPress, invoicePressesOf } from '$lib/data/books/presses/invoicePresses';
	import { lineTotalsOf } from '$lib/data/billing/billedLineVat';

	let { data, form } = $props();

	const { document, booksOrganisation, invoicesHref, pdfHref, changeHref, redating, approval, carried, quoteSource } = $derived(data);
	const costHrefOf = (expenseId: string) => costMappingPathOf(booksOrganisation.id, expenseId);
	const crumbs = $derived([{ label: framePageLabels.invoices, href: invoicesHref }]);
	const redateMessage = $derived(form?.redateMessage);
	const pressMessage = $derived(form?.pressMessage);
	const { net: revenue } = $derived(lineTotalsOf(document.lines));
	const hasPresses = $derived(hasAnyPress(invoicePressesOf(document.status, document.amountPaid)));
</script>

<InvoiceDocumentPage {crumbs} {document} {pdfHref} placeName={booksOrganisation.name}>
	{#snippet besideTheDocument()}
		<div class="flex flex-col gap-6">
			{#if hasPresses || pressMessage !== undefined}
				<InvoicePressesPanel {document} {pressMessage} {approval} {changeHref} />
			{/if}
			{#if quoteSource !== null}
				<InvoiceQuoteSourcePanel source={quoteSource} organisationId={booksOrganisation.id} />
			{/if}
			<InvoiceCostsPanel {carried} {revenue} {costHrefOf} />
			<InvoiceDateHistoryPanel {redating} issueDate={document.issueDate} {redateMessage} />
		</div>
	{/snippet}
</InvoiceDocumentPage>
