<script lang="ts">
	import InvoiceDateHistoryPanel from '$lib/components/books/InvoiceDateHistoryPanel.svelte';
	import InvoiceDocumentPage from '$lib/components/books/InvoiceDocumentPage.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';

	let { data, form } = $props();

	const { document, booksOrganisation, invoicesHref, pdfHref, redating } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.invoices, href: invoicesHref }]);
	const redateMessage = $derived(form?.redateMessage);
</script>

<InvoiceDocumentPage {crumbs} {document} {pdfHref} placeName={booksOrganisation.name}>
	{#snippet besideTheDocument()}
		<InvoiceDateHistoryPanel {redating} issueDate={document.issueDate} {redateMessage} />
	{/snippet}
</InvoiceDocumentPage>
