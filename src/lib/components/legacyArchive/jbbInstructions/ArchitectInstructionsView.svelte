<script lang="ts">
	import ArchitectInstructionsTable from './ArchitectInstructionsTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { ArchitectInstructionsPage } from '$lib/server/legacyArchives/jbb/instructions/architectInstructionsPage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { register }: { register: ArchitectInstructionsPage } = $props();

	const { project } = $derived(register);
</script>

<svelte:head>
	<title>Architect's Instructions: {project.name} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: Architect's Instructions</PageTitle>
	<p class="text-sm text-ink-subtle">The formal instructions authorising varied work, and the variations each one covers.</p>
	<DashboardPanel>
		<ArchitectInstructionsTable instructions={register.instructions} />
	</DashboardPanel>
</div>
