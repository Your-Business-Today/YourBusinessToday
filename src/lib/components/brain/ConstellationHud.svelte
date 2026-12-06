<script lang="ts">
	import ConstellationLegend from './ConstellationLegend.svelte';
	import { sceneHintPosition, sceneHudPillClass, sceneHudPosition } from './sceneHud';
	import type { BrainContext, BrainPageSummary } from '$lib/data/brainTypes';

	let {
		contexts,
		pageIndex,
		focusedContextSlug,
		selectedSlug,
		onReturnToModel,
		onReturnToContext
	}: {
		contexts: BrainContext[];
		pageIndex: BrainPageSummary[];
		focusedContextSlug: string | null;
		selectedSlug: string | null;
		onReturnToModel: () => void;
		onReturnToContext: () => void;
	} = $props();

	const focusedContextName = $derived(
		contexts.find((context) => context.slug === focusedContextSlug)?.name ?? null
	);
	const selectedTitle = $derived(
		pageIndex.find((page) => page.slug === selectedSlug)?.title ?? null
	);
</script>

<div class={[sceneHudPosition, 'pointer-events-none flex flex-col items-start gap-2']}>
	<nav class="pointer-events-auto flex flex-wrap items-center gap-2 font-display text-sm">
		<button type="button" onclick={onReturnToModel} class={sceneHudPillClass}>Whole brain</button>
		{#if focusedContextName !== null}
			<span class="text-ink-faint">/</span>
			<button type="button" onclick={onReturnToContext} class={sceneHudPillClass}>
				{focusedContextName}
			</button>
		{/if}
		{#if selectedTitle !== null}
			<span class="text-ink-faint">/</span>
			<span class="max-w-xs truncate rounded border border-negative bg-page px-3 py-1 text-negative">
				{selectedTitle}
			</span>
		{/if}
	</nav>
	<ConstellationLegend />
</div>
<p class={[sceneHintPosition, 'font-display text-xs text-ink-faint']}>
	Drag to orbit · scroll to zoom · click a neuron to drill in
</p>
