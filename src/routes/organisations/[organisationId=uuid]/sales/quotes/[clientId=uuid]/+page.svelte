<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import InvoiceDocumentParty from '$lib/components/books/InvoiceDocumentParty.svelte';
	import LeadQuoteDocument from '$lib/components/clients/quote/LeadQuoteDocument.svelte';
	import LeadQuoteVersions from '$lib/components/clients/quote/LeadQuoteVersions.svelte';
	import { quoteCrumbsFor, quotePathOf } from '$lib/components/quotes/quotePaths';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { document, clientId, salesOrganisation: organisation } = $derived(data);
	const { quote, versions, companyName, seller } = $derived(document);
	const quotePath = $derived(quotePathOf(organisation.id, clientId));
	const pdfHref = $derived(quote === null ? '' : `${quotePath}/pdf?version=${quote.version}`);
	const newVersionLabel = $derived(quote === null ? 'Write the quote' : 'Write a new version');
</script>

<svelte:head>
	<title>Quote — {companyName} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={quoteCrumbsFor(organisation)} title={`Quote for ${companyName}`}>
	{#snippet actions()}
		{#if quote !== null}
			<Button href={pdfHref}>Download PDF</Button>
		{/if}
		<Button look="primary" href={`${quotePath}/new`}>{newVersionLabel}</Button>
	{/snippet}
	<p class="text-sm text-ink-subtle">What {organisation.name} offers {companyName}, line by line, with every version filed.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	{#if quote === null}
		<DashboardPanel isPadded>
			<p class="text-sm text-ink-muted">No quote has been filed for {companyName} yet. Write the quote to file its first version.</p>
		</DashboardPanel>
	{:else}
		<LeadQuoteVersions {versions} shownVersion={quote.version} pathOf={(version) => `${quotePath}?version=${version}`} />
		<DashboardPanel isPadded class="mx-auto w-full max-w-5xl">
			<div class="flex flex-col gap-8">
				<InvoiceDocumentParty heading="From" party={seller} />
				<LeadQuoteDocument {companyName} {quote} />
			</div>
		</DashboardPanel>
	{/if}
</div>
