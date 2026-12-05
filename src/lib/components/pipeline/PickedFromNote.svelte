<script lang="ts">
	import { pipelineHref, type PipelineStage } from '$lib/data/pipeline/pipelineStages';
	import type { PipelineNarrowing } from '$lib/data/pipeline/pipelineView';

	let { narrowing, stage }: { narrowing: PipelineNarrowing; stage: PipelineStage } = $props();

	const { districts, pickedCount } = $derived(narrowing);
	const firms = $derived(pickedCount === 1 ? 'firm' : 'firms');
</script>

<p class="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-hairline px-6 py-3 text-sm text-chalk">
	<span>{pickedCount} {firms} picked from {districts.join(', ')}, by the stage each has reached.</span>
	<a href={pipelineHref(stage)} data-sveltekit-noscroll class="text-signal hover:underline">Show every firm</a>
	<a href="/clients/patches" class="text-chalk-subtle hover:text-chalk">Back to Territories</a>
</p>
