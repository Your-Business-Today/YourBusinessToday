<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import CriticalRfiList from './CriticalRfiList.svelte';
	import ProgrammeClaimsView from './ProgrammeClaimsView.svelte';
	import ProgrammeGanttView from './ProgrammeGanttView.svelte';
	import ProgrammeViewTabs from './ProgrammeViewTabs.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { openCriticalRfiCountOf } from '$lib/legacyArchives/jbb/programme/programmeClaims';
	import { ProgrammeViews, type ProgrammeViewKey } from '$lib/legacyArchives/jbb/programme/programmeViews';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { ArchivedProgramme } from '$lib/legacyArchives/jbb/programme/archivedProgramme';
	import type { ArchivedProject } from '$lib/legacyArchives/jbb/projects/archivedProject';

	let { project, programme, view }: { project: ArchivedProject; programme: ArchivedProgramme; view: ProgrammeViewKey } = $props();

	const { claims, criticalRfis } = $derived(programme);
	const counts = $derived({ claims: claims.count, openCriticalRfis: openCriticalRfiCountOf(criticalRfis) });
</script>

<svelte:head>
	<title>{project.name} programme — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: programme</PageTitle>
	<p class="text-sm text-ink-subtle">The project programme, its formal claims documents and related correspondence.</p>
	<ProgrammeViewTabs projectId={project.projectId} {view} {counts} />
	{#if view === ProgrammeViews.programme}
		<ProgrammeGanttView {programme} />
	{/if}
	{#if view === ProgrammeViews.claims}
		<ProgrammeClaimsView {claims} />
	{/if}
	{#if view === ProgrammeViews.criticalRfis}
		<DashboardPanel title="Critical Path RFIs">
			<CriticalRfiList rfis={criticalRfis} />
		</DashboardPanel>
	{/if}
</div>
