<script lang="ts">
	import ArchivedProjectsTable from '$lib/components/legacyArchive/jbbProjects/ArchivedProjectsTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { completedToggleOf } from '$lib/legacyArchives/jbb/projects/completedProjectsToggle';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, listings, activeCount, isShowingCompleted } = $derived(data);
	const toggle = $derived(completedToggleOf(isShowingCompleted));
</script>

<svelte:head>
	<title>Projects — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Projects</PageTitle>
	{#if archive !== null}
		<DashboardPanel title="{activeCount} active.">
			<div class="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-3">
				<p class="text-sm text-ink-subtle">
					The next valuation is read as it stood when the portal was exported, on {formatBritishDate(archive.exportBuiltAt)}.
				</p>
				<a href={toggle.href} class={quietButtonClasses}>{toggle.label}</a>
			</div>
			<ArchivedProjectsTable {listings} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, every project the portal kept is listed here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
