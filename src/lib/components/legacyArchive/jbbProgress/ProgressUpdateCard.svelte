<script lang="ts">
	import ProgressPhotoStrip from './ProgressPhotoStrip.svelte';
	import { updateLineOf, type ArchivedProgressUpdate } from '$lib/legacyArchives/jbb/progress/archivedProgressUpdate';

	let { update }: { update: ArchivedProgressUpdate } = $props();
</script>

<li id={`update-${update.progressUpdateId}`} class="flex flex-col gap-2 border-b border-line py-4 last:border-b-0">
	<h3 class="font-display font-semibold">{update.title}</h3>
	<p class="text-xs text-ink-subtle">{updateLineOf(update)}</p>
	{#if update.description !== ''}
		<p class="text-sm whitespace-pre-line">{update.description}</p>
	{/if}
	{#if update.onSiteLine !== ''}
		<p class="text-sm">On site: {update.onSiteLine}</p>
	{/if}
	{#if update.weatherLine !== ''}
		<p class="text-xs text-ink-subtle">{update.weatherLine}</p>
	{/if}
	<ProgressPhotoStrip photos={update.photos} />
</li>
