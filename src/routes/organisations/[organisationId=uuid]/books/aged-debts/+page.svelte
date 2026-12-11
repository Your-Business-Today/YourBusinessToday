<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import AgedDebtsTable from '$lib/components/books/AgedDebtsTable.svelte';
	import AgeBandTotals from '$lib/components/books/AgeBandTotals.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { formatBritishDate } from '$lib/data/britishDate';

	let { data } = $props();

	const agedDebtsTitle = framePageLabels.agedDebts;
	const { booksOrganisation, aged } = $derived(data);
</script>

<svelte:head>
	<title>{agedDebtsTitle} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={agedDebtsTitle}>
	<p class="text-sm text-ink-subtle">
		What each customer owes {booksOrganisation.name} as at {formatBritishDate(aged.asAt)}, by how long past due. Each customer's statement
		downloads as a PDF in {booksOrganisation.name}'s name.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title="All customers">
		<AgeBandTotals bands={aged.bands} total={aged.total} />
	</DashboardPanel>
	<DashboardPanel title="By customer">
		<AgedDebtsTable customers={aged.customers} organisationId={booksOrganisation.id} />
	</DashboardPanel>
</div>
