<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ProgressReportsTable from '$lib/components/legacyArchive/jbbProgress/ProgressReportsTable.svelte';
	import ProgressUpdateCard from '$lib/components/legacyArchive/jbbProgress/ProgressUpdateCard.svelte';
	import { contractorsReportsHrefOf } from '$lib/legacyArchives/jbb/contractorsReports/reportListing';
	import { counted } from '$lib/legacyArchives/jbb/requests/requestRegister';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, reports, updates } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} progress — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: progress</PageTitle>
	<a href={contractorsReportsHrefOf(project.projectId)} class="text-sm text-ink underline-offset-2 hover:underline">Contractor's Reports</a>
	<DashboardPanel title="Progress reports">
		<ProgressReportsTable {reports} />
	</DashboardPanel>
	<DashboardPanel title="Progress of the works">
		<p class="text-sm text-ink-subtle">{counted(updates.length, 'update')}</p>
		{#if updates.length > 0}
			<ul>
				{#each updates as update (update.progressUpdateId)}
					<ProgressUpdateCard {update} />
				{/each}
			</ul>
		{/if}
		{#if updates.length === 0}
			<p class="py-4 text-sm text-ink-subtle">No progress recorded yet.</p>
		{/if}
	</DashboardPanel>
</div>
