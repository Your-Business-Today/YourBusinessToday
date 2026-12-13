<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import RfisAcrossProjectsTable from '$lib/components/legacyArchive/jbbRequests/RfisAcrossProjectsTable.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { rfisSummaryOf } from '$lib/legacyArchives/jbb/requests/rfisAcrossProjects';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, rfis } = $derived(data);
</script>

<svelte:head>
	<title>RFIs — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">RFIs</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">{rfisSummaryOf(rfis)}</p>
		<DashboardPanel>
			<RfisAcrossProjectsTable {rfis} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, every RFI the portal kept is listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
