<script lang="ts">
	import ArchiveNotArrived from '$lib/components/legacyArchive/jbbStock/ArchiveNotArrived.svelte';
	import MarketingView from '$lib/components/legacyArchive/jbbSales/MarketingView.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { marketing } = $derived(data);
</script>

<svelte:head>
	<title>Marketing — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Marketing</PageTitle>
	{#if marketing !== null}
		<MarketingView page={marketing} />
	{:else}
		<ArchiveNotArrived message="Once it is taken in, the marketing content, mailshots and brochures are listed here." />
	{/if}
</div>
