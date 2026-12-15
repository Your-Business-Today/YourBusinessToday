<script lang="ts">
	import type { ArchivedBuildingControlFile } from '$lib/legacyArchives/jbb/buildingControl/buildingControlFiles';

	let { photo }: { photo: ArchivedBuildingControlFile } = $props();
</script>

{#if photo.href === null}
	<span class="flex aspect-square w-full items-center justify-center rounded bg-raised p-2 text-center text-xs text-ink-subtle">Not kept</span>
{:else}
	<a href={photo.href} target="_blank" rel="noopener"><img src={photo.href} alt={photo.displayName} class="aspect-square w-full rounded object-cover" /></a>
{/if}
<p class="truncate text-xs text-ink-subtle">{photo.displayName}</p>
