<script lang="ts">
	import { page } from '$app/state';
	import { districtsAsked, pipelineHref, pipelineStageLabels, shownStages, type PipelineStage } from '$lib/data/pipeline/pipelineStages';

	let { current, byStage }: { current: PipelineStage; byStage: Record<PipelineStage, number> } = $props();

	const districts = $derived(districtsAsked(page.url));
	const chipClasses = 'rounded-full border px-4 py-1.5 font-display text-sm whitespace-nowrap transition';
	const currentClasses = 'border-chalk bg-carriage-raised text-chalk';
	const otherClasses = 'border-hairline-strong text-chalk/70 hover:text-chalk';
</script>

<nav aria-label="Stages" class="flex gap-2 overflow-x-auto border-b border-hairline px-6 py-2">
	{#each shownStages as stage (stage)}
		<a
			href={pipelineHref(stage, null, districts)}
			aria-current={stage === current ? 'page' : undefined}
			data-sveltekit-noscroll
			class={[chipClasses, stage === current ? currentClasses : otherClasses]}
		>
			{pipelineStageLabels[stage]}<span class="ml-2 text-chalk-subtle tabular-nums">{byStage[stage]}</span>
		</a>
	{/each}
</nav>
