<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ProjectPageHeader from '$lib/components/projects/ProjectPageHeader.svelte';
	import ProseText from '$lib/components/site/ProseText.svelte';
	import { legacyDataHref, sqlFileDownloadHref } from '$lib/components/projects/legacyData/legacyDataAddresses';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, archive, sqlFile, text } = $derived(data);
</script>

<svelte:head>
	<title>{sqlFile.fileName} — Legacy data — {project.name} — Your Business Today</title>
</svelte:head>

<ProjectPageHeader {project} />

<div class={workspaceBodyClasses}>
	<div class="flex flex-wrap items-center justify-between gap-3">
		<a href={legacyDataHref(project.id)} class={quietButtonClasses}>Back to the archive</a>
		<a href={sqlFileDownloadHref(project.id, sqlFile.id)} data-sveltekit-reload class={quietButtonClasses}>Download {sqlFile.fileName}</a>
	</div>
	<DashboardPanel title={`${archive.sourceSystem}: ${sqlFile.fileName}`} isPadded>
		<ProseText {text} class="min-w-0 text-sm text-ink-muted" />
	</DashboardPanel>
</div>
