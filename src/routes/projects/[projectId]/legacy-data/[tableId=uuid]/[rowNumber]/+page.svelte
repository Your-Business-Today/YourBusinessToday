<script lang="ts">
	import ArchivedRowFields from '$lib/components/projects/legacyData/ArchivedRowFields.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { archivedTableHref } from '$lib/components/projects/legacyData/legacyDataAddresses';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, table, row } = $derived(data);
</script>

<svelte:head>
	<title>{table.tableName} row {row.rowNumber} — Legacy data — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project} />

<div class={workspaceBodyClasses}>
	<div>
		<a href={archivedTableHref(project.id, table.id)} class={quietButtonClasses}>Back to {table.tableName}</a>
	</div>
	<DashboardPanel title={`${table.tableName}, row ${row.rowNumber}`}>
		<ArchivedRowFields projectId={project.id} {table} {row} filesNamed={data.filesNamed} />
	</DashboardPanel>
</div>
