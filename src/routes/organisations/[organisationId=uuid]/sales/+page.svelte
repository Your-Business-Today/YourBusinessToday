<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import SalesJourneyTable from '$lib/components/sales/SalesJourneyTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { salesJourneySteps } from '$lib/data/salesJourney';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const prospectingTitle = 'Prospecting';
	const journeyTitle = 'The sales journey';
	const { salesOrganisation: organisation, salesJourneyCounts } = $derived(data);
</script>

<svelte:head>
	<title>{prospectingTitle} — {organisation.name}</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={prospectingTitle}>
	<p class="text-sm text-chalk-subtle">
		The sales journey, step by step: YBT picks firms each morning and a Claude researches each one and writes its email on the Pipeline, and the firms who answer become leads and then clients.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	{#if salesJourneyCounts !== null}
		<DashboardPanel title={journeyTitle} count={salesJourneySteps.length}>
			<SalesJourneyTable steps={salesJourneySteps} counts={salesJourneyCounts} />
		</DashboardPanel>
	{/if}
</div>
