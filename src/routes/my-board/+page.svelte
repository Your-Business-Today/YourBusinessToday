<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import MyBoardTable from '$lib/components/myBoard/MyBoardTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { headerButtonClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { myBoardLabel } from '$lib/data/boardStanding';
	import { projectsLink } from '$lib/components/site/siteNavigation';

	let { data } = $props();

	const { lines } = $derived(data);
</script>

<svelte:head>
	<title>{myBoardLabel} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader crumbs={[]} title={myBoardLabel}>
	{#snippet actions()}
		<a href={projectsLink.href} class={headerButtonClasses}>{projectsLink.label}</a>
	{/snippet}
	<p class="text-sm text-ink-subtle">
		Every project you own or are on and every idea you had, one line each, what needs a look first. Your Claude reads the same board over the connector.
	</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<DashboardPanel count={lines.length}>
		<MyBoardTable {lines} />
	</DashboardPanel>
</div>
