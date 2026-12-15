<script lang="ts">
	import BuildingControlCasePanel from './BuildingControlCasePanel.svelte';
	import CaseDocuments from './CaseDocuments.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import InspectionsTable from './InspectionsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { BuildingControlPage } from '$lib/server/legacyArchives/jbb/buildingControl/buildingControlPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: BuildingControlPage } = $props();

	const { project, activeCase } = $derived(page);
</script>

<svelte:head>
	<title>Building Control: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: Building Control</PageTitle>
	{#if activeCase === null}
		<DashboardPanel><p class="px-6 py-4 text-sm text-ink-subtle">No building control case yet</p></DashboardPanel>
	{:else}
		<BuildingControlCasePanel buildingControlCase={activeCase} />
		<CaseDocuments files={page.caseFiles} />
		<DashboardPanel>
			<InspectionsTable inspections={page.inspections} />
		</DashboardPanel>
	{/if}
</div>
