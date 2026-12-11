<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import RecordCostForm from '$lib/components/books/RecordCostForm.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Record a cost';
	const { choices, costsHref, booksOrganisation } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.costs, href: costsHref }]);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">A bill from a supplier, owed or paid, coded to the account it belongs to.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel isPadded>
		<RecordCostForm {choices} />
	</DashboardPanel>
</div>
