<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ProjectContractPane from '$lib/components/legacyArchive/jbbProjects/ProjectContractPane.svelte';
	import ProjectCorrespondencePane from '$lib/components/legacyArchive/jbbProjects/ProjectCorrespondencePane.svelte';
	import ProjectDetailsPane from '$lib/components/legacyArchive/jbbProjects/ProjectDetailsPane.svelte';
	import ProjectRetentionPane from '$lib/components/legacyArchive/jbbProjects/ProjectRetentionPane.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { ProjectSettingsPanes, settingsTabsOf } from '$lib/legacyArchives/jbb/projects/projectSettingsPanes';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { settings, pane } = $derived(data);
	const { project } = $derived(settings);
</script>

<svelte:head>
	<title>{project.name} settings — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: project settings</PageTitle>
	<TabStrip tabs={settingsTabsOf(project.projectId)} selectedKey={pane} />
	<DashboardPanel>
		{#if pane === ProjectSettingsPanes.details}
			<ProjectDetailsPane {project} />
		{/if}
		{#if pane === ProjectSettingsPanes.retention}
			<ProjectRetentionPane {project} retention={settings.retention} />
		{/if}
		{#if pane === ProjectSettingsPanes.contract}
			<ProjectContractPane contract={settings.contract} amendments={settings.amendments} />
		{/if}
		{#if pane === ProjectSettingsPanes.correspondence}
			<ProjectCorrespondencePane {project} contacts={settings.contacts} />
		{/if}
	</DashboardPanel>
</div>
