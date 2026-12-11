<script lang="ts">
	import InvoiceDateHistoryPanel from '$lib/components/books/InvoiceDateHistoryPanel.svelte';
	import InvoiceDocumentPage from '$lib/components/books/InvoiceDocumentPage.svelte';
	import InvoicePressesPanel from '$lib/components/books/InvoicePressesPanel.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { hasAnyPress, invoicePressesOf } from '$lib/data/books/presses/invoicePresses';

	let { data, form } = $props();

	const { document, booksOrganisation, invoicesHref, pdfHref, redating, approval } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.invoices, href: invoicesHref }]);
	const redateMessage = $derived(form?.redateMessage);
	const pressMessage = $derived(form?.pressMessage);
	const hasPresses = $derived(hasAnyPress(invoicePressesOf(document.status, document.amountPaid)));
</script>

<InvoiceDocumentPage {crumbs} {document} {pdfHref} placeName={booksOrganisation.name}>
	{#snippet besideTheDocument()}
		<div class="flex flex-col gap-6">
			{#if hasPresses || pressMessage !== undefined}
				<InvoicePressesPanel {document} {pressMessage} {approval} />
			{/if}
			<InvoiceDateHistoryPanel {redating} issueDate={document.issueDate} {redateMessage} />
		</div>
	{/snippet}
</InvoiceDocumentPage>
