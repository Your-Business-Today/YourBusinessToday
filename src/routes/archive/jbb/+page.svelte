<script lang="ts">
	import ArchiveHoldings from '$lib/components/legacyArchive/ArchiveHoldings.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { jbbRawTablesHref } from '$lib/components/legacyArchive/archiveRawTables';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, tables } = $derived(data);
</script>

<svelte:head>
	<title>The archive — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">The {jbbArchiveSite.portalName}, kept as it was</PageTitle>
	{#if archive !== null}
		<DashboardPanel title="What the archive holds">
			<p class="border-b border-line px-6 py-3 text-sm text-ink-subtle">
				Every record the portal kept, read as its own pages showed it. Nothing here can be changed, sent or deleted.
			</p>
			<ArchiveHoldings {archive} {tables} />
			<div class="flex flex-wrap gap-3 border-t border-line px-6 py-4">
				<a href={archiveHref('/projects')} class={quietButtonClasses}>Open the projects</a>
				<a href={jbbRawTablesHref} class={quietButtonClasses}>Read the raw tables and files</a>
			</div>
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState
				title="The portal's export has not arrived yet"
				message="Once the portal's final export is taken into Your Business Today, every page here shows its records."
			>
				{#snippet action()}
					<a href={jbbRawTablesHref} class={quietButtonClasses}>Open the archive's project</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
