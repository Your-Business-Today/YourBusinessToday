<script lang="ts">
	import ArchiveNotArrived from '../jbbStock/ArchiveNotArrived.svelte';
	import CompaniesPanel from './CompaniesPanel.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PartiesTable from './PartiesTable.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { architectPageWords, clientPageWords } from '$lib/legacyArchives/jbb/directory/partyPageWords';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import type { DirectoryPage } from '$lib/server/legacyArchives/jbb/directory/directoryPage';

	let { page }: { page: DirectoryPage } = $props();

	const { groups, companies, parties } = $derived(page);
	const words = $derived(page.group === 'clients' ? clientPageWords : architectPageWords);
	const partiesHref = $derived(archiveHref(page.group === 'clients' ? '/clients' : '/architects'));
</script>

<svelte:head>
	<title>Directory — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Directory</PageTitle>
	<TabStrip tabs={groups.tabs} selectedKey={groups.selectedKey} />
	{#if companies !== null}
		<CompaniesPanel {companies} />
	{:else if parties !== null}
		<p class="text-sm text-ink-subtle">{words.summaryOf(parties.length)}</p>
		<DashboardPanel>
			<PartiesTable {parties} nameLabel={words.nameLabel} contactLabel={words.contactLabel} />
		</DashboardPanel>
		<p class="text-xs text-ink-subtle">Their contacts are on the <a href={partiesHref} class="underline">{words.title}</a> page.</p>
	{:else}
		<ArchiveNotArrived message="Once it is taken in, every company, client and architect is listed here." />
	{/if}
</div>
