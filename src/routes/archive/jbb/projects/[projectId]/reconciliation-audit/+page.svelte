<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ReconciliationMovesTable from '$lib/components/legacyArchive/jbbFinance/ReconciliationMovesTable.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, moves } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} reconciliation audit — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: reconciliation audit</PageTitle>
	<p class="text-sm text-ink-subtle">
		Cost centre moves on the valuation report: who moved which line, from where to where, and when. {moves.length} recorded.
	</p>
	<DashboardPanel>
		<ReconciliationMovesTable {moves} />
	</DashboardPanel>
</div>
