<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import ProfitSummaryTable from '$lib/components/legacyArchive/jbbProfit/ProfitSummaryTable.svelte';
	import ProfitSummaryTiles from '$lib/components/legacyArchive/jbbProfit/ProfitSummaryTiles.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { profitBands, profitScopeTabs } from '$lib/legacyArchives/jbb/finance/profit/profitScope';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, scope, entries } = $derived(data);
	const hasEntries = $derived(entries.length > 0);
</script>

<svelte:head>
	<title>Profit Summary — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Profit Summary</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">Gross profit by project — the deal as signed, where each job stands today, and where it lands.</p>
		<TabStrip tabs={profitScopeTabs} selectedKey={scope} />
		{#if hasEntries}
			<ProfitSummaryTiles {entries} />
		{/if}
		{#each profitBands as band (band.key)}
			<DashboardPanel title={band.title}>
				<p class="text-xs text-ink-subtle">{band.reads}</p>
				<ProfitSummaryTable {entries} band={band.key} label={band.title} />
			</DashboardPanel>
		{/each}
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, each project's profit is summarised here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
