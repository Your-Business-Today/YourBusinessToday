<script lang="ts">
	import '../app.css';
	import { fly } from 'svelte/transition';
	import { page } from '$app/state';
	import NavigationProgressLine from '$lib/components/site/NavigationProgressLine.svelte';
	import NoticeTray from '$lib/components/site/NoticeTray.svelte';
	import PageSkeleton from '$lib/components/site/PageSkeleton.svelte';
	import PortalFrame from '$lib/components/frame/PortalFrame.svelte';
	import PortalHeader from '$lib/components/portal/PortalHeader.svelte';
	import SiteFooter from '$lib/components/site/SiteFooter.svelte';
	import SiteHeader from '$lib/components/site/SiteHeader.svelte';
	import { viewEntrance } from '$lib/client/motion';
	import { viewKeyOf } from '$lib/client/viewTransition';
	import { isFramedPage } from '$lib/components/frame/framedPaths';
	import { isPortalPage } from '$lib/portal/portalPaths';
	import { isArchivePath } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { SlowNavigation } from '$lib/client/slowNavigation.svelte';

	let { children, data } = $props();

	const isSignedIn = $derived(data.userEmail !== null);
	const isFramed = $derived(isSignedIn && isFramedPage(page.url));
	const isPortal = $derived(isPortalPage(page.url));
	const isArchive = $derived(isArchivePath(page.url.pathname));
	const viewKey = $derived(viewKeyOf(page.route, page.params));
	const slowNavigation = new SlowNavigation();
</script>

{#snippet pageView()}
	{#if slowNavigation.isShowingSkeleton}
		<PageSkeleton />
	{:else}
		{#key viewKey}
			<div in:fly={viewEntrance} class="flex flex-1 flex-col">
				{@render children()}
			</div>
		{/key}
	{/if}
{/snippet}

{#if isFramed}
	<PortalFrame
		access={data}
		signedInAs={data.userEmail ?? data.personName}
		unreadNotificationCount={data.unreadNotificationCount}
		picks={data.framePicks}
		salesJourneyCounts={data.salesJourneyCounts}
	>
		{@render pageView()}
	</PortalFrame>
{/if}

{#if isArchive}
	{@render pageView()}
{/if}

{#if !isFramed && !isArchive}
	<div class="fixed inset-x-0 top-0 z-40">
		<NavigationProgressLine />
	</div>
	<div class="flex min-h-screen flex-col">
		{#if isPortal}
			<PortalHeader {isSignedIn} />
		{/if}
		{#if !isPortal}
			<SiteHeader />
		{/if}
		<main class="flex flex-1 flex-col">{@render pageView()}</main>
		<SiteFooter />
	</div>
{/if}

<NoticeTray />
