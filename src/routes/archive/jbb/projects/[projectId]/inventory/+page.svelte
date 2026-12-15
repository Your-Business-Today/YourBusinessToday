<script lang="ts">
	import InventoryTable from '$lib/components/legacyArchive/jbbStock/InventoryTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, items } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} inventory — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: inventory</PageTitle>
	<p class="text-sm text-ink-subtle">The kit and materials the portal recorded on this job, newest first.</p>
	<InventoryTable {items} />
</div>
