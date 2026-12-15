<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import DefectsTable from './DefectsTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { DefectsPage } from '$lib/server/legacyArchives/jbb/defects/defectsPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: DefectsPage } = $props();

	const { project } = $derived(page);
</script>

<svelte:head>
	<title>Defects: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: Defects</PageTitle>
	<DashboardPanel>
		<DefectsTable defects={page.defects} />
	</DashboardPanel>
</div>
