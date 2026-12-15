<script lang="ts">
	import RateTable from '$lib/components/legacyArchive/jbbStock/RateTable.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import ArchiveNotArrived from '$lib/components/legacyArchive/jbbStock/ArchiveNotArrived.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, rates, staleCount } = $derived(data);
</script>

<svelte:head>
	<title>Rate library — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Rate library</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">{rates.length} rates · {staleCount} stale on the day the export was taken.</p>
		<DashboardPanel>
			<RateTable {rates} />
		</DashboardPanel>
	{:else}
		<ArchiveNotArrived message="Once it is taken in, the rate library is listed here." />
	{/if}
</div>
