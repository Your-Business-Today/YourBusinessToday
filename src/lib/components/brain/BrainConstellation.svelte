<script lang="ts">
	import ConstellationOverlays from './ConstellationOverlays.svelte';
	import { buildConstellationModel } from './constellation/buildConstellationModel';
	import { ConstellationExploration } from './constellation/constellationExploration.svelte';
	import { restWhilePageHidden } from '$lib/client/pageVisibility.svelte';
	import { untrack } from 'svelte';
	import {
		createConstellationExperience,
		type ConstellationExperience
	} from './constellation/createConstellationExperience';
	import type { BrainContext, BrainPageLink, BrainPageSummary } from '$lib/data/brainTypes';

	let {
		pageHref,
		glanceHref,
		contexts,
		pageIndex,
		pageLinks
	}: {
		pageHref: (slug: string) => string;
		glanceHref: (slug: string) => string;
		contexts: BrainContext[];
		pageIndex: BrainPageSummary[];
		pageLinks: BrainPageLink[];
	} = $props();

	const model = $derived(buildConstellationModel(contexts, pageIndex, pageLinks));
	const hasNeurons = $derived(pageIndex.length > 0 || contexts.length > 0);

	let containerElement = $state<HTMLDivElement>();
	let canvasElement = $state<HTMLCanvasElement>();
	let experience = $state<ConstellationExperience>();
	let hasWatchedEmptyBrain = false;

	const exploration = new ConstellationExploration({
		pageIndex: () => pageIndex,
		experience: () => experience
	});

	$effect(() => {
		if (canvasElement === undefined || containerElement === undefined) return;
		const mounted = createConstellationExperience(
			canvasElement,
			containerElement,
			untrack(() => model),
			exploration.callbacks,
			{ shouldCascadeInitialModel: hasWatchedEmptyBrain }
		);
		experience = mounted;
		return () => mounted.destroy();
	});

	$effect(() => {
		if (!hasNeurons) hasWatchedEmptyBrain = true;
		experience?.updateModel(model);
	});

	restWhilePageHidden(() => experience);
</script>

{#if hasNeurons}
	<div bind:this={containerElement} class="relative h-full min-h-80 overflow-hidden bg-page">
		<canvas bind:this={canvasElement} class="h-full w-full"></canvas>
		<ConstellationOverlays {exploration} {pageHref} {glanceHref} {contexts} {pageIndex} {pageLinks} />
	</div>
{:else}
	<div class="flex h-full min-h-80 items-center justify-center text-sm text-ink-subtle">
		Nothing is filed yet. Ask your Claude to file what the business knows, and watch the brain grow.
	</div>
{/if}
