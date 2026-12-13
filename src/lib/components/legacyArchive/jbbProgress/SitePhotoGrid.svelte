<script lang="ts">
	import SitePhotoCard from './SitePhotoCard.svelte';
	import type { ArchivedSitePhoto } from '$lib/legacyArchives/jbb/progress/archivedSitePhoto';

	let { photos }: { photos: ArchivedSitePhoto[] } = $props();
</script>

{#if photos.length > 0}
	<ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
		{#each photos as photo (photo.sitePhotoId)}
			<SitePhotoCard {photo} />
		{/each}
	</ul>
{/if}
{#if photos.length === 0}
	<p class="py-4 text-sm text-ink-subtle">No photographs here.</p>
{/if}
