<script lang="ts">
	import ArchivedContainersTable from '$lib/components/projects/legacyData/ArchivedContainersTable.svelte';
	import ArchivedFilesTable from '$lib/components/projects/legacyData/ArchivedFilesTable.svelte';
	import ArchivedFolderTrail from '$lib/components/projects/legacyData/ArchivedFolderTrail.svelte';
	import ArchivedFoldersTable from '$lib/components/projects/legacyData/ArchivedFoldersTable.svelte';
	import ArchivedFilesPager from '$lib/components/projects/legacyData/ArchivedFilesPager.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import { archiveFilesHref, legacyDataHref } from '$lib/components/projects/legacyData/legacyDataAddresses';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, archive, asked, containers, folders, files, fileCount } = $derived(data);
	const filesHref = $derived(archiveFilesHref(project.id, archive.id));
	const folderName = $derived(asked.folderPath === '' ? asked.container : asked.folderPath.split('/').pop());
</script>

<svelte:head>
	<title>Stored files — Legacy data — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project} />

<div class={workspaceBodyClasses}>
	<div class="flex flex-wrap items-center justify-between gap-3">
		<a href={legacyDataHref(project.id)} class={quietButtonClasses}>Back to the archive</a>
		<ArchivedFolderTrail {filesHref} container={asked.container} folderPath={asked.folderPath} />
	</div>
	{#if asked.container === ''}
		<DashboardPanel title={`${archive.sourceSystem}: stored files`} count={containers.length}>
			<ArchivedContainersTable {filesHref} {containers} />
		</DashboardPanel>
	{:else}
		{#if folders.length > 0}
			<DashboardPanel title={`Folders in ${folderName}`} count={folders.length}>
				<ArchivedFoldersTable {filesHref} {folders} />
			</DashboardPanel>
		{/if}
		<DashboardPanel title={`Files in ${folderName}`} count={fileCount}>
			<ArchivedFilesTable projectId={project.id} {files} />
		</DashboardPanel>
		<ArchivedFilesPager {filesHref} {asked} {fileCount} />
	{/if}
</div>
