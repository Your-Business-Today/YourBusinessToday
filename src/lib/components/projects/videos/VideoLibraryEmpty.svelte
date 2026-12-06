<script lang="ts">
	import { videoLibraryInvitations } from './videoLibraryInvitations';
	import type { VideoLibrary } from '$lib/projectVideos/videoLibraries';

	let { projectName, library }: { projectName: string; library: VideoLibrary } = $props();

	const invitation = $derived(videoLibraryInvitations[library](projectName));
</script>

<section class="flex flex-col gap-6 border border-line bg-surface px-6 py-10 sm:px-10">
	<div class="relative flex h-5 items-center" aria-hidden="true">
		<span class="absolute inset-x-0 top-1/2 h-0 -translate-y-1/2 border-t-4 border-dashed border-line-strong"></span>
		{#each [0, 1, 2] as stop (stop)}
			<span class="relative mr-24 flex h-5 w-5 items-center justify-center rounded-full border-4 border-line-strong bg-surface sm:mr-48"></span>
		{/each}
	</div>
	<div class="flex max-w-2xl flex-col gap-2">
		<h2 class="font-display text-lg font-semibold text-ink">No videos on this line yet</h2>
		<p class="text-sm text-ink-muted">
			{invitation.purpose} Your Claude makes them and puts them up
			through the Your Business Today connector. Ask it, for example:
		</p>
		<p class="border-l-4 border-positive bg-raised px-4 py-3 text-sm text-ink">
			{invitation.exampleAsk}
		</p>
	</div>
</section>
