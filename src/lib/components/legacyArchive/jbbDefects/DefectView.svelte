<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { DefectPage } from '$lib/server/legacyArchives/jbb/defects/defectPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: DefectPage } = $props();

	const { defect, project } = $derived(page);
	const title = $derived(defect.location === '' ? 'Defect' : defect.location);
</script>

<svelte:head>
	<title>{defect.reference}: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={page.defectsHref} class="text-sm text-ink-subtle hover:text-ink">← Defects</a>
	<p class="font-mono text-sm text-ink-subtle">{defect.reference} · {project.name}</p>
	<PageTitle size="compact">{title}</PageTitle>
	<div><Badge label={defect.statusName} tone={defect.statusTone} /></div>
	<DashboardPanel>
		<h2 class="px-6 pt-4 text-base font-semibold text-ink">Description</h2>
		<p class="whitespace-pre-line px-6 pb-4 pt-2 text-sm text-ink">{defect.description}</p>
		<ArchivedLabelledList items={page.facts} />
	</DashboardPanel>
</div>
