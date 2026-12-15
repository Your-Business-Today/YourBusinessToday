<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import InspectionPhotoTile from './InspectionPhotoTile.svelte';
	import type { ArchivedBuildingControlFile } from '$lib/legacyArchives/jbb/buildingControl/buildingControlFiles';

	let { photos }: { photos: ArchivedBuildingControlFile[] } = $props();
</script>

<DashboardPanel>
	<h2 class="px-6 pt-4 text-base font-semibold text-ink">Photos</h2>
	{#if photos.length === 0}
		<p class="px-6 py-4 text-sm text-ink-subtle">No photos on this stage yet</p>
	{:else}
		<ul class="grid grid-cols-2 gap-2 px-6 py-4 sm:grid-cols-4">
			{#each photos as photo (photo.fileId)}
				<li class="min-w-0">
					<InspectionPhotoTile {photo} />
				</li>
			{/each}
		</ul>
	{/if}
</DashboardPanel>
