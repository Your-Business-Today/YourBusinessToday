<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import DraftInvoiceForm from '$lib/components/books/DraftInvoiceForm.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Change the draft';
	const { choices, values, invoiceHref, booksOrganisation } = $derived(data);
	const crumbs = $derived([{ label: 'The draft', href: invoiceHref }]);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">Its lines are replaced by the lines below; nothing is posted until it is issued.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel isPadded>
		<DraftInvoiceForm {choices} {values} />
	</DashboardPanel>
</div>
