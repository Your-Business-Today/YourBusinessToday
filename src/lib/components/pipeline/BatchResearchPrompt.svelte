<script lang="ts">
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import { batchResearchPromptOf, firstBatchOf } from '$lib/data/pipeline/batchResearchPrompt';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows }: { rows: PipelineRow[] } = $props();

	const batchCount = $derived(firstBatchOf(rows).length);
	const prompt = $derived(batchResearchPromptOf(rows));
</script>

{#if batchCount > 0}
	<div class="flex flex-wrap items-center gap-3 px-6 py-4">
		<CopyTextButton text={prompt} label={`Copy batch prompt for the first ${batchCount}`} />
		<span class="text-xs text-chalk-subtle">Paste it into Claude for a quick first look at each, and which are worth the full research.</span>
	</div>
{/if}
