<script lang="ts">
	import Badge from '$lib/components/site/Badge.svelte';
	import type { FrameStepMark } from './frameGroups';

	let { step }: { step: FrameStepMark } = $props();

	const startHereLabel = 'Start here';
</script>

<span class="ml-auto flex shrink-0 items-center gap-1.5">
	{#if step.isStartHere}
		<Badge label={startHereLabel} tone="warning" hasDot />
	{/if}
	{#if step.count !== null}
		<span class="font-display text-xs text-chalk-subtle tabular-nums">{step.count}</span>
	{/if}
</span>
