<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SiteInstructionsTable from './SiteInstructionsTable.svelte';
	import type { SiteInstructionsPage } from '$lib/server/legacyArchives/jbb/instructions/siteInstructionsPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { register }: { register: SiteInstructionsPage } = $props();

	const { project } = $derived(register);
</script>

<svelte:head>
	<title>Site Instructions: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: Site Instructions</PageTitle>
	<DashboardPanel>
		<SiteInstructionsTable instructions={register.instructions} />
	</DashboardPanel>
</div>
