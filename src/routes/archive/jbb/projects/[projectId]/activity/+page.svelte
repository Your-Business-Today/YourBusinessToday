<script lang="ts">
	import ActivityList from '$lib/components/legacyArchive/jbbActivity/ActivityList.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';

	let { data } = $props();

	const { project, lines } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} activity — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: activity</PageTitle>
	<p class="text-sm text-ink-subtle">Everything the portal recorded on this project, newest first and in full. Hover a day for the time.</p>
	<DashboardPanel><ActivityList {lines} /></DashboardPanel>
</div>
