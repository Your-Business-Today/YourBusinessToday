<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FindingModal from './FindingModal.svelte';
	import { researchTopicLabels, type ResearchTopic } from '$lib/data/prospectResearch/researchTopics';
	import type { ProspectFinding } from '$lib/data/prospectResearch/prospectFinding';

	let { companyNumber, topic, kept }: { companyNumber: string; topic: ResearchTopic; kept: ProspectFinding | null } = $props();

	let isEditing = $state(false);
</script>

<li class="flex flex-col gap-2 border-b border-hairline px-6 py-4 last:border-b-0">
	<div class="flex flex-wrap items-center justify-between gap-2">
		<h3 class="font-display text-sm font-semibold text-chalk">{researchTopicLabels[topic]}</h3>
		<Button look="ghost" onclick={() => (isEditing = true)}>{kept === null ? 'Write it' : 'Correct it'}</Button>
	</div>
	{#if kept === null}
		<p class="text-sm text-chalk/50">Not found yet.</p>
	{:else}
		<p class="text-sm whitespace-pre-line text-chalk/80">{kept.finding}</p>
		<a href={kept.sourceUrl} target="_blank" rel="noopener noreferrer" class="text-xs break-all text-go hover:underline">{kept.sourceUrl}</a>
	{/if}
	<FindingModal {companyNumber} {topic} {kept} bind:isOpen={isEditing} />
</li>
