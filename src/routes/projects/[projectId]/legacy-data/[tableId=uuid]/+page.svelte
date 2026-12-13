<script lang="ts">
	import ArchivedRowsPager from '$lib/components/projects/legacyData/ArchivedRowsPager.svelte';
	import ArchivedRowsSearch from '$lib/components/projects/legacyData/ArchivedRowsSearch.svelte';
	import ArchivedRowsTable from '$lib/components/projects/legacyData/ArchivedRowsTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { archivedTableHref, legacyDataHref } from '$lib/components/projects/legacyData/legacyDataAddresses';
	import { describeRowsLoaded } from '$lib/legacyArchives/archiveRowsLoaded';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, table, query, rows, matchingRowCount, pageCount } = $derived(data);
	const tableHref = $derived(archivedTableHref(project.id, table.id));
	const emptyMessage = $derived(query.search === '' ? 'No rows of this table are loaded yet.' : `No row holds “${query.search}”.`);
</script>

<svelte:head>
	<title>{table.tableName} — Legacy data — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project} />

<div class={workspaceBodyClasses}>
	<div class="flex flex-wrap items-center justify-between gap-3">
		<a href={legacyDataHref(project.id)} class={quietButtonClasses}>Back to the tables</a>
		<p class="text-sm text-ink-subtle">{describeRowsLoaded(table)}.</p>
	</div>
	<DashboardPanel title={table.tableName} count={`${matchingRowCount} rows`}>
		<div class="border-b border-line px-6 py-4">
			<ArchivedRowsSearch {table} {query} {tableHref} />
		</div>
		<ArchivedRowsTable projectId={project.id} {table} {rows} {emptyMessage} />
	</DashboardPanel>
	<ArchivedRowsPager {tableHref} {query} {pageCount} />
</div>
