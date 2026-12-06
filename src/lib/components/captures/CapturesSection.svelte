<script lang="ts">
	import { capturePageKindLabels } from '$lib/data/captureRules';
	import { formatBritishDate } from '$lib/data/britishDate';
	import type { ShownCapture } from '$lib/server/captures/captureRecord';

	let { captures }: { captures: ShownCapture[] } = $props();
</script>

<section class="flex flex-col gap-4">
	<h2 class="font-display text-xl">Screenshots</h2>
	{#if captures.length === 0}
		<p class="text-sm text-ink-subtle">
			No screenshots yet. Hand your Claude a screenshot of their LinkedIn profile, company page or website and it keeps it here.
		</p>
	{/if}
	<ol class="flex flex-col gap-2 text-sm">
		{#each captures as capture (capture.id)}
			<li class="flex flex-wrap gap-x-3 text-ink-subtle">
				<span class="text-ink-faint">{formatBritishDate(capture.suppliedAt)}</span>
				<a href={`/captures/${capture.id}`} target="_blank" rel="noopener" class="text-ink-muted hover:text-negative">
					{capturePageKindLabels[capture.pageKind]}
				</a>
				<span class="text-ink">{capture.whatItShows}</span>
				<span>supplied by {capture.suppliedByName}</span>
			</li>
		{/each}
	</ol>
</section>
