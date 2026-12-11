<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import DraftInvoiceForm from '$lib/components/books/DraftInvoiceForm.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Draft an invoice';
	const { choices, invoicesHref, booksOrganisation } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.invoices, href: invoicesHref }]);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">It takes the next invoice number and posts nothing until it is issued.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel isPadded>
		<DraftInvoiceForm {choices} />
	</DashboardPanel>
</div>
