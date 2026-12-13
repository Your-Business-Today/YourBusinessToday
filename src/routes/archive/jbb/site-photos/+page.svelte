<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import EmptyState from '$lib/components/site/EmptyState.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SitePhotoGrid from '$lib/components/legacyArchive/jbbProgress/SitePhotoGrid.svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import { archiveHref, jbbArchiveSite } from '$lib/legacyArchives/jbb/jbbArchiveSite';
	import { photosInView, poolSummaryOf, sitePhotoTabsOf } from '$lib/legacyArchives/jbb/progress/sitePhotoViews';
	import { quietButtonClasses } from '$lib/components/site/formStyles';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { archive, photos, view } = $derived(data);
	const shown = $derived(photosInView(photos, view));
</script>

<svelte:head>
	<title>Site Photos — {jbbArchiveSite.portalName}</title>
</svelte:head>

<div class={workspaceBodyClasses}>
	<PageTitle size="compact">Site Photos</PageTitle>
	{#if archive !== null}
		<p class="text-sm text-ink-subtle">{poolSummaryOf(photos)}</p>
		<TabStrip tabs={sitePhotoTabsOf(photos)} selectedKey={view} />
		<DashboardPanel>
			<SitePhotoGrid photos={shown} />
		</DashboardPanel>
	{/if}
	{#if archive === null}
		<DashboardPanel>
			<EmptyState title="The portal's export has not arrived yet" message="Once it is taken in, the site photo pool the portal kept is shown here.">
				{#snippet action()}
					<a href={archiveHref('')} class={quietButtonClasses}>Back to the archive's home</a>
				{/snippet}
			</EmptyState>
		</DashboardPanel>
	{/if}
</div>
