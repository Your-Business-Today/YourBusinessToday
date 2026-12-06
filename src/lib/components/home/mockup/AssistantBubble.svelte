<script lang="ts">
	import AssistantActionChips from './AssistantActionChips.svelte';
	import type { AssistantLine } from '$lib/data/home/assistantMockup';

	let { line }: { line: AssistantLine } = $props();

	const hasFootnote = $derived(line.footnote !== '');
</script>

{#if line.isFromPerson}
	<p class="self-end rounded-md rounded-br-sm border border-line-strong bg-surface px-2 py-1 text-[0.45rem] font-medium text-action">
		{line.text}
	</p>
{/if}
{#if !line.isFromPerson}
	<div
		class="flex flex-col gap-1 self-start rounded-md rounded-bl-sm border border-line bg-surface
			px-2 py-1.5 text-[0.45rem] text-ink"
	>
		<p>{line.text}</p>
		{#each line.items as item (item)}
			<p class="text-ink">• {item}</p>
		{/each}
		{#if hasFootnote}
			<p class="text-ink-subtle">{line.footnote}</p>
		{/if}
		<AssistantActionChips actions={line.actions} />
	</div>
{/if}
