<script lang="ts">
	import ArchivedContainersTable from '$lib/components/projects/legacyData/ArchivedContainersTable.svelte';
	import ArchivedSqlFilesTable from '$lib/components/projects/legacyData/ArchivedSqlFilesTable.svelte';
	import ArchivedTablesTable from '$lib/components/projects/legacyData/ArchivedTablesTable.svelte';
	import { archiveFilesHref } from '$lib/components/projects/legacyData/legacyDataAddresses';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { projectHref } from '$lib/components/projects/projectAddresses';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, shelf, isAdmin } = $derived(data);
</script>

<svelte:head>
	<title>Legacy data — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project} />

<div class={workspaceBodyClasses}>
	{#each shelf as { archive, tables, containers, sqlFiles } (archive.id)}
		{@const exported = `${archive.sourceSystem}, exported ${formatBritishDate(archive.exportBuiltAt)}`}
		<DashboardPanel title={`${exported}: tables`} count={tables.length}>
			<p class="border-b border-line px-6 py-3 text-sm text-ink-subtle">
				Kept exactly as exported and only read. Open a table to page, sort and search its rows.
			</p>
			<ArchivedTablesTable projectId={project.id} {tables} />
		</DashboardPanel>
		<DashboardPanel title="Stored files" count={containers.length}>
			<ArchivedContainersTable filesHref={archiveFilesHref(project.id, archive.id)} {containers} />
		</DashboardPanel>
		<DashboardPanel title="SQL backup" count={sqlFiles.length}>
			<p class="border-b border-line px-6 py-3 text-sm text-ink-subtle">
				The whole database as the export built it on {formatBritishDate(archive.exportBuiltAt)}, with its schema and README.
			</p>
			<ArchivedSqlFilesTable projectId={project.id} {sqlFiles} {isAdmin} />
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
