<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FinancialsFootnote from '$lib/components/legacyArchive/jbbFinancials/FinancialsFootnote.svelte';
	import FinancialsTable from '$lib/components/legacyArchive/jbbFinancials/FinancialsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { moneyOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, financials } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} financials — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: financials</PageTitle>
	{#if financials.pendingLabour > 0}
		<p class="rounded-md border border-line-strong bg-surface px-4 py-3 text-sm text-ink">
			Pending labour: £{moneyOf(financials.pendingLabour)} submitted on timesheets but not yet approved. It posts to cost of sales
			only once approved on the Labour tab.
		</p>
	{/if}
	<DashboardPanel>
		<FinancialsTable lines={financials.lines} total={financials.total} />
	</DashboardPanel>
	<FinancialsFootnote />
</div>
