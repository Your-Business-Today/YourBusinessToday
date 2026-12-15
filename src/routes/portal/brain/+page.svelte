<script lang="ts">
	import BusinessBrainPagesTable from '$lib/components/businessBrain/BusinessBrainPagesTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { portalBrainPagePath, portalExportPath, portalHomePath } from '$lib/portal/portalPaths';
	import { portalBrainWords } from '$lib/components/portal/leadView/portalBrainWords';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { visitor, brain } = $derived(data);
	const crumbs = $derived([{ label: visitor.organisationName, href: portalHomePath }]);
	const words = $derived(portalBrainWords(visitor.organisationName));
	const addresses = { page: portalBrainPagePath };
</script>

<svelte:head>
	<title>{words.title} — {visitor.organisationName} — Client portal</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={words.title}>
	<p class="text-sm text-ink-subtle">{words.introduction}</p>
	<p class="text-sm"><a href={portalExportPath} class="text-ink underline">{words.sendExport}</a></p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	{#if brain === null || brain.pageCount === 0}
		<EmptyState message={words.nothingYet} />
	{:else}
		<DashboardPanel title="Pages" count={brain.pageCount}>
			<BusinessBrainPagesTable pages={brain.entries} {addresses} emptyMessage={words.nothingYet} />
		</DashboardPanel>
	{/if}
</div>
