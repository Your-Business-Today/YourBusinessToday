<script lang="ts">
	import ArchiveNotArrived from '../jbbStock/ArchiveNotArrived.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import ManualModulesTable from './ManualModulesTable.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { familiesOf } from '$lib/legacyArchives/jbb/manual/manualFamilies';
	import type { ArchivedManualModule } from '$lib/legacyArchives/jbb/manual/archivedManualModule';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { manualViewTabs } from '$lib/legacyArchives/jbb/manual/manualViews';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { modules, hasArrived }: { modules: ArchivedManualModule[]; hasArrived: boolean } = $props();

	const families = $derived(familiesOf(modules));
</script>

<svelte:head>
	<title>Site manual — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Site manual</PageTitle>
	{#if hasArrived}
		<p class="text-sm text-ink-subtle">
			The office master: every module, its status and its controls. A draft never reached the site; an approval published it to its views
			and superseded the version before.
		</p>
		<TabStrip tabs={manualViewTabs} selectedKey="" />
		{#if families.length === 0}
			<DashboardPanel><EmptyState message="The manual had no modules." /></DashboardPanel>
		{/if}
		{#each families as family (family.family)}
			<DashboardPanel>
				<h2 class="px-6 pt-4 text-xs tracking-wide text-ink-subtle uppercase">{family.name}</h2>
				<ManualModulesTable name={family.name} modules={family.modules} />
			</DashboardPanel>
		{/each}
	{/if}
	{#if !hasArrived}
		<ArchiveNotArrived message="Once it is taken in, every module of the site manual is listed here." />
	{/if}
</div>
