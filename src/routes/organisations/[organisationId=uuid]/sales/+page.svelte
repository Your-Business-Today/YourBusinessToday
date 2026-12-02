<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import ProspectingPipeline from '$lib/components/sales/ProspectingPipeline.svelte';
	import SalesJourneyTable from '$lib/components/sales/SalesJourneyTable.svelte';
	import SalesToolsTable from '$lib/components/sales/SalesToolsTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { salesJourneySteps } from '$lib/data/salesJourney';
	import { salesTools } from '$lib/data/salesTools';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data, form } = $props();

	const prospectingTitle = 'Prospecting';
	const journeyTitle = 'The sales journey';
	const toolsTitle = 'Tools';
	const { salesOrganisation: organisation, salesJourneyCounts } = $derived(data);
</script>

<svelte:head>
	<title>{prospectingTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={prospectingTitle}>
	<p class="text-sm text-chalk-subtle">
		The sales journey, step by step: YBT picks firms each morning, a Claude finds each one's email and drafts an approach, the batch waits for review, and the firms who answer become leads and then clients.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<FormErrorNote message={form?.message ?? null} />
	{#if salesJourneyCounts !== null}
		<DashboardPanel title={journeyTitle} count={salesJourneySteps.length}>
			<SalesJourneyTable steps={salesJourneySteps} counts={salesJourneyCounts} />
		</DashboardPanel>
	{/if}
	{#if data.pipeline !== null}
		<ProspectingPipeline pipeline={data.pipeline} isAdmin={data.isAdmin} />
	{/if}
	<DashboardPanel title={toolsTitle} count={salesTools.length}>
		<SalesToolsTable tools={salesTools} />
	</DashboardPanel>
</div>
