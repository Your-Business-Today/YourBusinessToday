<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { jbbRawTablesHref } from '$lib/components/legacyArchive/archiveRawTables';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();
</script>

<svelte:head>
	<title>Not in the archive yet — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<DashboardPanel>
		<EmptyState
			title="This page is not in the archive yet"
			message="The portal's {data.portalPath} page is being rebuilt to read the archive. Until it is, its records are in the raw tables."
		>
			{#snippet action()}
				<a href={jbbRawTablesHref} class={quietButtonClasses}>Read the raw tables</a>
				<a href={jbbArchiveSite.homePath} class={quietButtonClasses}>Back to the archive's home</a>
			{/snippet}
		</EmptyState>
	</DashboardPanel>
</div>
