<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import ProspectingPipeline from '$lib/components/sales/ProspectingPipeline.svelte';
	import SalesPagesTable from '$lib/components/sales/SalesPagesTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { salesPages } from '$lib/data/salesPages';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const prospectingTitle = 'Prospecting';
	const { salesOrganisation: organisation } = $derived(data);
</script>

<svelte:head>
	<title>{prospectingTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={prospectingTitle}>
	<p class="text-sm text-chalk-subtle">
		YBT picks firms worth approaching each morning, a Claude finds each one's email and drafts an approach, and the batch waits here for review.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FormErrorNote message={form?.message ?? null} />
	{#if data.pipeline !== null}
		<ProspectingPipeline pipeline={data.pipeline} isAdmin={data.isAdmin} />
	{/if}
	<DashboardPanel title="More sales pages" count={salesPages.length}>
		<SalesPagesTable pages={salesPages} />
	</DashboardPanel>
</div>
