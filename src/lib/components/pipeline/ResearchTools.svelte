<script lang="ts">
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import GoogleSearchMenu from './GoogleSearchMenu.svelte';
	import { firmPromptOf } from '$lib/data/pipeline/firmPrompt';
	import { googleSearchesOf } from '$lib/data/pipeline/googleSearches';
	import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
	import { researchPromptOf } from '$lib/data/pipeline/researchPrompt';
	import type { FirmCard } from '$lib/data/pipeline/firmCard';

	let { card }: { card: FirmCard } = $props();

	const isResearching = $derived(card.stage === pipelineStages.researching);
</script>

<div class="flex flex-wrap items-center gap-3 px-6 pt-4">
	<GoogleSearchMenu searches={googleSearchesOf(card)} />
	{#if isResearching}
		<CopyTextButton text={researchPromptOf(card)} label="Copy prompt to research it" />
	{/if}
	<CopyTextButton text={firmPromptOf(card)} label="Copy prompt to refine it" />
</div>
