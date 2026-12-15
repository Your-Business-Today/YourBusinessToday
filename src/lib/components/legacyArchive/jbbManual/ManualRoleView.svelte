<script lang="ts">
	import ArchiveNotArrived from '../jbbStock/ArchiveNotArrived.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import ManualModuleReading from './ManualModuleReading.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import type { ManualViewPage } from '$lib/server/legacyArchives/jbb/manual/manualPages';
	import { familiesOf } from '$lib/legacyArchives/jbb/manual/manualFamilies';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { keptDateOf } from '$lib/legacyArchives/jbb/requests/requestReadings';
	import { manualHref, manualViewTabs } from '$lib/legacyArchives/jbb/manual/manualViews';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { page, hasArrived }: { page: ManualViewPage; hasArrived: boolean } = $props();

	const { modules } = $derived(page);
	const families = $derived(familiesOf(modules));
	const issueLine = $derived(`As at the export, ${keptDateOf(page.issuedAt)} · ${modules.length} approved modules`);
</script>

<svelte:head>
	<title>{page.viewLabel} — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<a href={manualHref} class="text-sm text-ink-subtle hover:text-ink">Office master</a>
	<PageTitle size="compact">{page.viewLabel}</PageTitle>
	{#if hasArrived}
		<p class="text-sm text-ink-subtle">{issueLine}</p>
		<TabStrip tabs={manualViewTabs} selectedKey={page.viewKey} />
		{#if families.length === 0}
			<DashboardPanel><EmptyState message="Nothing had been approved for this view." /></DashboardPanel>
		{/if}
		{#each families as family (family.family)}
			<h2 class="mt-2 text-sm font-semibold tracking-wide text-ink-subtle uppercase">{family.name}</h2>
			{#each family.modules as module (module.moduleId)}
				<ManualModuleReading {module} />
			{/each}
		{/each}
	{/if}
	{#if !hasArrived}
		<ArchiveNotArrived message="Once it is taken in, the manual as each role read it is shown here." />
	{/if}
</div>
