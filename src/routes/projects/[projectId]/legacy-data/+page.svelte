<script lang="ts">
	import ArchivedTablesTable from '$lib/components/projects/legacyData/ArchivedTablesTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { projectHref } from '$lib/components/projects/projectAddresses';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, shelf } = $derived(data);
</script>

<svelte:head>
	<title>Legacy data — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project} />

<div class={workspaceBodyClasses}>
	{#each shelf as { archive, tables } (archive.id)}
		<DashboardPanel title={`${archive.sourceSystem}, exported ${formatBritishDate(archive.exportBuiltAt)}`} count={tables.length}>
			<p class="border-b border-line px-6 py-3 text-sm text-ink-subtle">
				Kept exactly as exported and only read. Open a table to page, sort and search its rows.
			</p>
			<ArchivedTablesTable projectId={project.id} {tables} />
		</DashboardPanel>
	{:else}
		<DashboardPanel>
			<EmptyState
				title="No legacy archive"
				message="This project keeps no archive of a shut-down system. Your Claude takes one in from the system's export."
			>
				{#snippet action()}
					<a href={projectHref(project.id)} class={quietButtonClasses}>Back to the project</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/each}
</div>
