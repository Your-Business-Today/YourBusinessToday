<script lang="ts">
	import AssistantBubble from './AssistantBubble.svelte';
	import {
		assistantMockupConversation,
		assistantMockupPlaceholder,
		assistantMockupTitle
	} from '$lib/data/home/assistantMockup';
</script>

<div class="flex flex-col gap-2 rounded-[1.75rem] border-[5px] border-line bg-page p-3">
	<p class="flex items-center gap-1.5 border-b border-line pb-2 font-display text-xs font-medium">
		<span class="h-1.5 w-1.5 rounded-full bg-action"></span>{assistantMockupTitle}
	</p>
	<div class="flex flex-col gap-1.5">
		{#each assistantMockupConversation as line, index (index)}
			<AssistantBubble {line} />
		{/each}
	</div>
	<p class="mt-1 rounded border border-line px-2.5 py-1 text-[0.45rem] text-ink-faint">
		{assistantMockupPlaceholder}
	</p>
</div>
