<script lang="ts">
	import type { ConstellationHover } from './constellation/constellationTypes';
	import { neuronKindLabel } from './neuronKinds';
	import type { BrainContext, BrainPageSummary } from '$lib/data/brainTypes';

	let {
		hover,
		contexts,
		pageIndex
	}: {
		hover: ConstellationHover;
		contexts: BrainContext[];
		pageIndex: BrainPageSummary[];
	} = $props();

	const hoveredPage = $derived(pageIndex.find((page) => page.slug === hover.neuronSlug));
	const hoveredContext = $derived(contexts.find((context) => context.slug === hover.nucleusSlug));

	const title = $derived(hoveredPage?.title ?? hoveredContext?.name ?? '');
	const caption = $derived(captionFor());

	function captionFor(): string {
		if (hoveredPage !== undefined) return neuronKindLabel(hoveredPage.kind);
		if (hoveredContext?.isCoreDomain) return 'Area · Core domain';
		return 'Area';
	}
</script>

<div
	class="pointer-events-none absolute z-10 max-w-56 -translate-y-full rounded-md border
		border-line bg-surface px-3 py-2"
	style={`left: ${hover.x + 14}px; top: ${hover.y - 10}px`}
>
	<p class="font-display text-sm text-ink">{title}</p>
	<p class="text-xs text-ink-subtle">{caption}</p>
</div>
