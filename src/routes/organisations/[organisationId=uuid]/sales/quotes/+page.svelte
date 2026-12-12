<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import RegisterQuotesTable from '$lib/components/quotes/RegisterQuotesTable.svelte';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { quotes, salesOrganisation: organisation } = $derived(data);
</script>

<svelte:head>
	<title>Quotes — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={organisationCrumbsFor(organisation)} title="Quotes">
	<p class="text-sm text-ink-subtle">Every company on {organisation.name}'s register, with the latest quote it has been sent.</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel>
		<RegisterQuotesTable {quotes} organisationId={organisation.id} />
	</DashboardPanel>
</div>
