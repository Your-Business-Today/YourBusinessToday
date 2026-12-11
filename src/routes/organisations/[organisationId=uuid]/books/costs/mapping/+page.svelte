<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import CostsToMapTable from '$lib/components/books/CostsToMapTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { costMappingPathOf } from '$lib/data/books/page/costMappingPaths';

	let { data } = $props();

	const title = 'Costs to map';
	const { booksOrganisation, costs, costsHref } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.costs, href: costsHref }]);
	const hrefOf = (expenseId: string) => costMappingPathOf(booksOrganisation.id, expenseId);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">Every cost not yet fully mapped to the invoices it earned, oldest first. Open one to map it to an invoice, or apportion it across several.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel count={costs.length}>
		<CostsToMapTable {costs} {hrefOf} />
	</DashboardPanel>
</div>
