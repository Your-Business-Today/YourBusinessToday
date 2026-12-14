<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { SitePhotoStandings, type ArchivedSitePhoto } from '$lib/legacyArchives/jbb/progress/archivedSitePhoto';
	import { cardDayOf } from '$lib/legacyArchives/jbb/progress/progressDates';
	import { photoHrefOf } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';
	import { sitePhotoStandingBadges } from '$lib/legacyArchives/jbb/progress/sitePhotoViews';

	let { photo }: { photo: ArchivedSitePhoto } = $props();

	const href = $derived(photoHrefOf(photo.fileId));
	const badge = $derived(sitePhotoStandingBadges[photo.standing]);
	const isWaiting = $derived(photo.standing === SitePhotoStandings.unfiled);
</script>

<li class={['flex flex-col gap-2 rounded border border-line p-2', !isWaiting && 'opacity-70']}>
	{#if href !== null}
		<a {href} target="_blank" rel="noopener"><img src={href} alt={photo.fileName} loading="lazy" class="aspect-square w-full rounded object-cover" /></a>
	{/if}
	{#if href === null}
		<span class="flex aspect-square w-full items-center justify-center rounded bg-raised p-2 text-center text-xs text-ink-subtle">Not kept</span>
	{/if}
	<span class="truncate text-xs" title={photo.fileName}>{photo.fileName}</span>
	<div class="flex flex-wrap items-center gap-1 text-xs text-ink-subtle">
		<Badge label={badge.label} tone={badge.tone} />
		{#if photo.destinationHref !== ''}
			<a href={photo.destinationHref} class="underline">{photo.destinationLabel}</a>
		{/if}
		{#if photo.archiveReason !== ''}
			<span title={photo.archiveReading}>{photo.archiveReason}</span>
		{/if}
		{#if isWaiting}
			<span>Dropped {cardDayOf(photo.uploadedAt)}</span>
		{/if}
	</div>
</li>
