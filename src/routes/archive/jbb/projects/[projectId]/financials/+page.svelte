<script lang="ts">
	import FinancialsFootnote from '$lib/components/legacyArchive/jbbFinancials/FinancialsFootnote.svelte';
	import FinancialsTables from '$lib/components/legacyArchive/jbbFinancials/FinancialsTables.svelte';
	import PackagesSection from '$lib/components/legacyArchive/jbbFinancials/PackagesSection.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { moneyOf } from '$lib/legacyArchives/jbb/valuations/valuationFigures';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { project, financials, unpackaged } = $derived(data);
</script>

<svelte:head>
	<title>{project.name} financials — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="font-mono text-sm text-ink-subtle">{project.reference}</p>
	<PageTitle size="compact">{project.name}: financials</PageTitle>
	{#if financials.pendingLabour > 0}
		<p class="rounded-md border border-line-strong bg-surface px-4 py-3 text-sm text-ink">
			Pending labour: £{moneyOf(financials.pendingLabour)} submitted on timesheets but not yet approved. It posts to cost of sales
			only once approved on the Labour tab.
		</p>
	{/if}
	<FinancialsTables {financials} />
	<FinancialsFootnote />
	<PackagesSection packages={financials.packages} {unpackaged} />
</div>
