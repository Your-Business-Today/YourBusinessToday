<script lang="ts">
	import ArchiveNotArrived from '$lib/components/legacyArchive/jbbStock/ArchiveNotArrived.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import StrategyCard from '$lib/components/legacyArchive/jbbSales/StrategyCard.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, strategies } = $derived(data);
</script>

<svelte:head>
	<title>Sales strategies — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Strategies</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">
			How the next project was found: each way written down with its justification. Every lead a strategy found carried its name, so the
			funnel on each card is the strategy's own scorecard.
		</p>
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
			{#each strategies as { strategy, funnel } (strategy.strategyId)}
				<StrategyCard {strategy} {funnel} />
			{:else}
				<DashboardPanel><EmptyState message="No strategies were written." /></DashboardPanel>
			{/each}
		</div>
	{:else}
		<ArchiveNotArrived message="Once it is taken in, the sales strategies are listed here." />
	{/if}
</div>
