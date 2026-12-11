<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import NewBillingScheduleForm from '$lib/components/books/NewBillingScheduleForm.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Set up a billing schedule';
	const { choices, invoicesHref, booksOrganisation } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.invoices, href: invoicesHref }]);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">The customer is billed these lines again and again, from the first invoice date on.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel isPadded>
		<NewBillingScheduleForm {choices} />
	</DashboardPanel>
</div>
