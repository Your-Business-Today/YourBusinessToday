<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FindingModal from '$lib/components/prospectResearch/FindingModal.svelte';
	import { researchTopicLabels, type ResearchTopic } from '$lib/data/prospectResearch/researchTopics';
	import type { ProspectFinding } from '$lib/data/prospectResearch/prospectFinding';

	let { companyNumber, topic, kept, number }: { companyNumber: string; topic: ResearchTopic; kept: ProspectFinding | null; number: number } = $props();

	let isEditing = $state(false);
</script>

<li class="grid grid-cols-[1.5rem_1fr] gap-2 text-sm text-ink-muted">
	<span class="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-action font-display text-xs font-semibold text-action-ink">{number}</span>
	<div class="flex min-w-0 flex-col gap-1">
		<p>
			<strong class="font-semibold text-ink">{researchTopicLabels[topic]}.</strong>
			{kept === null ? 'Not found yet.' : kept.finding}
		</p>
		<div class="flex flex-wrap items-center gap-2">
			{#if kept !== null}
				<a href={kept.sourceUrl} target="_blank" rel="noopener noreferrer" class="text-xs break-all text-ink-subtle hover:text-action hover:underline">{kept.sourceUrl}</a>
			{/if}
			<Button look="ghost" onclick={() => (isEditing = true)}>{kept === null ? 'Write it' : 'Correct'}</Button>
		</div>
	</div>
	<FindingModal {companyNumber} {topic} {kept} bind:isOpen={isEditing} />
</li>
