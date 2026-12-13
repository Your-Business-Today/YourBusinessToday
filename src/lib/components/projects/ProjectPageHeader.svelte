<script lang="ts">
	import { page } from '$app/state';
	import ProjectStatusBadge from './ProjectStatusBadge.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { currentProjectPage, projectPageLinks } from './projectPages';
	import { withAgentSkillsPage } from './agentSkillsPage';
	import { withLegacyDataPage } from './legacyDataPage';
	import type { Project } from '$lib/server/projects/projectRecord';
	import type { Snippet } from 'svelte';

	let {
		project,
		isInternalProject = false,
		badges,
		actions,
		children
	}: { project: Project; isInternalProject?: boolean; badges?: Snippet; actions?: Snippet; children?: Snippet } = $props();

	const { url, data: pageData } = $derived(page);
	const viewer = $derived({ isStaff: pageData.isStaff === true, isAdmin: pageData.isAdmin === true });
	const productLinks = $derived(projectPageLinks(project.id, isInternalProject, project.organisationId !== null));
	const archiveLinks = $derived(withLegacyDataPage(productLinks, project.id, pageData.holdsLegacyArchive === true));
	const pageLinks = $derived(withAgentSkillsPage(archiveLinks, project.id, viewer, isInternalProject));
	const hasOtherPages = $derived(pageLinks.length > 1);
	const pageTabs = $derived(pageLinks.map(({ key, label, href }) => ({ key, label, count: null, href })));
	const selectedKey = $derived(currentProjectPage(project.id, url));
</script>

{#snippet pageTabStrip()}
	<TabStrip tabs={pageTabs} {selectedKey} />
{/snippet}

<WorkspaceHeader crumbs={[]} title={project.name} {actions} tabs={hasOtherPages ? pageTabStrip : undefined}>
	{#snippet badge()}
		<ProjectStatusBadge status={project.status} />
		{@render badges?.()}
	{/snippet}
	{@render children?.()}
</WorkspaceHeader>
