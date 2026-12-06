<script lang="ts">
	import { page } from '$app/state';
	import { districtsAsked, pipelineHref, pipelineStageLabels, shownStages, type PipelineStage } from '$lib/data/pipeline/pipelineStages';

	let { current, byStage }: { current: PipelineStage; byStage: Record<PipelineStage, number> } = $props();

	const districts = $derived(districtsAsked(page.url));
	const chipClasses = 'rounded border px-4 py-1.5 font-display text-sm whitespace-nowrap transition';
	const currentClasses = 'border-ink bg-raised text-ink';
	const otherClasses = 'border-line-strong text-ink-muted hover:text-ink';
</script>

<nav aria-label="Stages" class="flex gap-2 overflow-x-auto border-b border-line px-6 py-2">
	{#each shownStages as stage (stage)}
		<a
			href={pipelineHref(stage, null, districts)}
			aria-current={stage === current ? 'page' : undefined}
			data-sveltekit-noscroll
			class={[chipClasses, stage === current ? currentClasses : otherClasses]}
		>
			{pipelineStageLabels[stage]}<span class="ml-2 text-ink-subtle tabular-nums">{byStage[stage]}</span>
		</a>
	{/each}
</nav>
