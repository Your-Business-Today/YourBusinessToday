<script lang="ts">
	import CostCodeTable from '$lib/components/legacyArchive/jbbStock/CostCodeTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ArchiveNotArrived from '$lib/components/legacyArchive/jbbStock/ArchiveNotArrived.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, codes, isShowingRetired } = $derived(data);
	const toggleHref = $derived(archiveHref(isShowingRetired ? '/cost-codes' : '/cost-codes?retired=1'));
</script>

<svelte:head>
	<title>Cost codes — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Cost codes</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">Our cost codes, in the order the portal sorted them.</p>
		<div><a href={toggleHref} class={quietButtonClasses}>{isShowingRetired ? 'Hide retired' : 'Show retired'}</a></div>
		<DashboardPanel>
			<CostCodeTable {codes} />
		</DashboardPanel>
	{:else}
		<ArchiveNotArrived message="Once it is taken in, the cost code master is listed here." />
	{/if}
</div>
