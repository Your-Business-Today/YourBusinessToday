<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import BuildingControlFileRows from './BuildingControlFileRows.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import InspectionPhotos from './InspectionPhotos.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { InspectionPage } from '$lib/server/legacyArchives/jbb/buildingControl/inspectionPage';
	import { inspectionCreatedTextOf, inspectionFactsOf, stageFileDetailOf } from '$lib/legacyArchives/jbb/buildingControl/inspectionFacts';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: InspectionPage } = $props();

	const { inspection, project } = $derived(page);
</script>

<svelte:head>
	<title>{inspection.reference}: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={page.buildingControlHref} class="text-sm text-ink-subtle hover:text-ink">← Building Control</a>
	<PageTitle size="compact">{inspection.stageName}</PageTitle>
	<div class="flex items-center gap-3">
		<span class="font-mono text-sm text-ink-subtle">{inspection.reference} · {project.name}</span>
		<Badge label={inspection.statusName} tone={inspection.statusTone} />
	</div>
	<DashboardPanel>
		<h2 class="px-6 pt-4 text-base font-semibold text-ink">Details</h2>
		<ArchivedLabelledList items={inspectionFactsOf(inspection)} />
		<p class="px-6 pb-4 text-xs text-ink-subtle">{inspectionCreatedTextOf(inspection)}</p>
	</DashboardPanel>
	<InspectionPhotos photos={page.photos} />
	<DashboardPanel>
		<h2 class="px-6 pt-4 text-base font-semibold text-ink">Documents</h2>
		<BuildingControlFileRows files={page.documents} detailOf={stageFileDetailOf} emptyMessage="No documents on this stage yet" />
	</DashboardPanel>
</div>
