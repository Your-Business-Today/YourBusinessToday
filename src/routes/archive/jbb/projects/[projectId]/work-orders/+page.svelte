<script lang="ts">
	import OrderListingsPanel from '$lib/components/legacyArchive/jbbWorkOrders/OrderListingsPanel.svelte';
	import WorkOrderGroupsTable from '$lib/components/legacyArchive/jbbWorkOrders/WorkOrderGroupsTable.svelte';
	import WorkOrdersSummary from '$lib/components/legacyArchive/jbbWorkOrders/WorkOrdersSummary.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { groupingTabs, groupingTitles } from '$lib/legacyArchives/jbb/workOrders/workOrderSummary';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, tab } = $derived(data);
	const { projectId } = $derived(project);
</script>

<svelte:head>
	<title>{project.name} work orders — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: {groupingTitles[tab.grouping].toLowerCase()}</PageTitle>
	<TabStrip tabs={groupingTabs} selectedKey={tab.grouping} />
	<WorkOrdersSummary {tab} />
	<WorkOrderGroupsTable {projectId} {tab} />
	<OrderListingsPanel {projectId} heading="Drafts awaiting approval" listings={tab.drafts} />
	<OrderListingsPanel {projectId} heading="Orders without a cost-centre breakdown" listings={tab.withoutLines} />
	<OrderListingsPanel {projectId} heading="Rejected" listings={tab.rejected} />
	<OrderListingsPanel {projectId} heading="Cancelled" listings={tab.cancelled} />
	<ul class="flex flex-col gap-1 text-xs text-ink-subtle">
		{#each tab.footnotes as footnote (footnote)}<li>{footnote}</li>{/each}
	</ul>
</div>
