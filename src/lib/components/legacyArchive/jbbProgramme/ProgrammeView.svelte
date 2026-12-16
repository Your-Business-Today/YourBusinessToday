<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ProgrammeBannerNote from './ProgrammeBannerNote.svelte';
	import ProgrammeBaselinesList from './ProgrammeBaselinesList.svelte';
	import ProgrammeGantt from './ProgrammeGantt.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { ArchivedProgramme } from '$lib/legacyArchives/jbb/programme/archivedProgramme';
	import type { ArchivedProject } from '$lib/legacyArchives/jbb/projects/archivedProject';

	let { project, programme }: { project: ArchivedProject; programme: ArchivedProgramme } = $props();

	const { banner, taskRows, baselines } = $derived(programme);

	const legend =
		"Green bars are the live programme (red where slipped past baseline); the thin grey bar underneath is the baselined position; the darker fill is progress. An amber segment on a task's end is a variation's push — dashed until the variation is approved. Planned dates never move because of a variation; the segment is the push it would make.";
</script>

<svelte:head>
	<title>{project.name} programme — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: programme</PageTitle>
	<p class="text-sm text-ink-subtle">The project programme, its formal claims documents and related correspondence.</p>
	{#if banner !== null}
		<ProgrammeBannerNote {banner} />
	{/if}
	<DashboardPanel title="Programme">
		{#if taskRows.length === 0}
			<p class="px-6 py-8 text-center text-sm text-ink">No programme tasks yet.</p>
		{/if}
		{#if taskRows.length > 0}
			<ProgrammeGantt {programme} />
		{/if}
	</DashboardPanel>
	<p class="text-xs text-ink-subtle">{legend}</p>
	<DashboardPanel title="Baselines taken">
		<ProgrammeBaselinesList {baselines} />
	</DashboardPanel>
</div>
