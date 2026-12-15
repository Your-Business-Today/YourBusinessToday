<script lang="ts">
	import ArchivedLabelledList from '../jbbProjects/ArchivedLabelledList.svelte';
	import Badge from '$lib/components/site/Badge.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EstimateHouseModel from './EstimateHouseModel.svelte';
	import EstimateSectionTable from './EstimateSectionTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import type { EstimatePage } from '$lib/server/legacyArchives/jbb/sales/estimatePage';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { pencePoundsOf } from '$lib/legacyArchives/jbb/variations/variationReadings';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page }: { page: EstimatePage } = $props();

	const { estimate, lead } = $derived(page);
</script>

<svelte:head>
	<title>{estimate.reference}: {lead.reference} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<p class="text-sm text-ink-subtle"><a href={page.leadsHref} class="hover:text-ink">Leads</a> · <a href={lead.href} class="hover:text-ink">{lead.reference}</a> · Estimate</p>
	<div class="flex flex-wrap items-center gap-2">
		<PageTitle size="compact">{estimate.reference}</PageTitle>
		<Badge label={estimate.statusName} tone={estimate.statusTone} />
	</div>
	<p class="text-sm text-ink-subtle">{estimate.scope}</p>
	<div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
		<div class="flex flex-col gap-6 xl:col-span-2">
			{#each page.sections as section (`${section.name}-${section.isProvisional}`)}
				<DashboardPanel><EstimateSectionTable {section} /></DashboardPanel>
			{:else}
				<DashboardPanel><p class="px-6 py-4 text-sm text-ink-subtle italic">No priced breakdown was kept for this estimate.</p></DashboardPanel>
			{/each}
			{#if page.sections.length > 0}
				<p class="text-right text-sm font-semibold text-ink">Breakdown total {pencePoundsOf(page.breakdownTotal)}</p>
			{/if}
		</div>
		<div class="flex flex-col gap-6">
			<DashboardPanel><ArchivedLabelledList items={page.facts} /></DashboardPanel>
			<DashboardPanel><ArchivedLabelledList items={page.writing} /></DashboardPanel>
			{#if estimate.houseModel !== ''}
				<DashboardPanel><EstimateHouseModel {estimate} /></DashboardPanel>
			{/if}
		</div>
	</div>
</div>
