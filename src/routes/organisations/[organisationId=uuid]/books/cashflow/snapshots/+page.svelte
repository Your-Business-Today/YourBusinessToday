<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import ForecastAgainstActualTable from '$lib/components/books/ForecastAgainstActualTable.svelte';
	import CashflowSnapshotsTable from '$lib/components/books/CashflowSnapshotsTable.svelte';
	import { framePageLabels } from '$lib/components/frame/moduleFolders';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const title = 'Forecast against actual';
	const { booksOrganisation, finishedWeeks, forecastStanding, snapshots, cashflowHref } = $derived(data);
	const crumbs = $derived([{ label: framePageLabels.cashflow, href: cashflowHref }]);
</script>

<svelte:head>
	<title>{title} — {booksOrganisation.name}</title>
</svelte:head>

<WorkspaceHeader {crumbs} {title}>
	<p class="text-sm text-ink-subtle">
		{forecastStanding} The thirteen weeks are kept as they stood in the first knock of each week. The score is out of 100: how close the week's forecast net came to the bank's, as a share of the money that moved.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel title="Finished weeks" count={finishedWeeks.length}>
		<ForecastAgainstActualTable weeks={finishedWeeks} />
	</DashboardPanel>
	<DashboardPanel title="Snapshots" count={snapshots.length}>
		<CashflowSnapshotsTable {snapshots} />
	</DashboardPanel>
</div>
