<script lang="ts">
	import ContractorsReportsTable from '$lib/components/legacyArchive/jbbContractorsReports/ContractorsReportsTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, reports } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} Contractor's Reports — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href="/archive/jbb/projects/{project.projectId}/progress" class="text-sm text-ink-subtle hover:text-ink">← Back to progress</a>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: Contractor's Reports</PageTitle>
	<DashboardPanel title="Contractor's Reports">
		<ContractorsReportsTable {reports} />
	</DashboardPanel>
</div>
