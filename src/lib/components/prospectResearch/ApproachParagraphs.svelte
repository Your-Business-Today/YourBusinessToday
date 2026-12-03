<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import { noFindingUsed, researchTopicLabels } from '$lib/data/prospectResearch/researchTopics';
	import { paragraphsWithFindings } from '$lib/data/approaches/paragraphFindings';
	import type { ParagraphFinding } from '$lib/data/prospectResearch/researchTopics';

	let { body, paragraphFindings }: { body: string; paragraphFindings: ParagraphFinding[] | null } = $props();

	const paragraphs = $derived(paragraphsWithFindings(body, paragraphFindings));
</script>

<div class="flex flex-col gap-3">
	{#each paragraphs as { paragraph, finding }, index (index)}
		<div class="flex flex-col gap-1">
			{#if finding !== noFindingUsed}
				<div><Badge label={`From: ${researchTopicLabels[finding]}`} tone="progress" /></div>
			{/if}
			<p class="text-sm whitespace-pre-line text-chalk/80">{paragraph}</p>
		</div>
	{/each}
</div>
