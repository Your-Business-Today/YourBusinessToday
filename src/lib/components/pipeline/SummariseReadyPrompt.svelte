<script lang="ts">
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import { firmsInOneBatch } from '$lib/data/pipeline/batchResearchPrompt';
	import { summaryPromptOf } from '$lib/data/prospectSummary/summaryPrompt';
	import type { PipelineRow } from '$lib/data/pipeline/pipelineView';

	let { rows }: { rows: PipelineRow[] } = $props();

	const notSummedUp = $derived(rows.filter(({ ranking }) => ranking !== null && ranking.fit === null));
	const batch = $derived(notSummedUp.slice(0, firmsInOneBatch));
</script>

{#if batch.length > 0}
	<span title={`${notSummedUp.length} listed here have no summary to rank on yet. Paste the prompt into Claude and it keeps each one.`}>
		<CopyTextButton text={summaryPromptOf(batch)} label={`Copy prompt to summarise ${batch.length}`} />
	</span>
{/if}
