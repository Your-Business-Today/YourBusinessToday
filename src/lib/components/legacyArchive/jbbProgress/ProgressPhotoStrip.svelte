<script lang="ts">
	import { photoHrefOf, type ArchivedProgressPhoto } from '$lib/legacyArchives/jbb/progress/archivedProgressPhoto';

	let { photos }: { photos: ArchivedProgressPhoto[] } = $props();
</script>

{#if photos.length > 0}
	<ul class="grid grid-cols-2 gap-2 sm:grid-cols-4">
		{#each photos as photo (photo.progressPhotoId)}
			{@const href = photoHrefOf(photo.fileId)}
			<li class="flex flex-col gap-1">
				{#if href !== null}
					<a {href} target="_blank" rel="noopener"><img src={href} alt={photo.fileName} loading="lazy" class="aspect-square w-full rounded object-cover" /></a>
				{/if}
				{#if href === null}
					<span class="flex aspect-square w-full items-center justify-center rounded bg-raised p-2 text-center text-xs text-ink-subtle">Not kept</span>
				{/if}
				<span class="truncate text-xs text-ink-subtle">{photo.fileName}</span>
			</li>
		{/each}
	</ul>
{/if}
