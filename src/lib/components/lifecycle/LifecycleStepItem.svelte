<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { branchWebAddress } from '$lib/data/branchName';
	import { formatBritishDateTime } from '$lib/data/britishDate';
	import { lifecycleOutcomeLabels, lifecycleStepLabels } from '$lib/data/lifecycleStep';
	import type { LifecycleStep } from '$lib/server/lifecycle/lifecycleStepRecord';

	let { step, repositoryUrl }: { step: LifecycleStep; repositoryUrl: string } = $props();

	const outcome = $derived(lifecycleOutcomeLabels[step.outcome]);
	const branchAddress = $derived(branchWebAddress(repositoryUrl, step.branchName));
	const linkClasses = 'truncate font-display text-xs text-positive hover:brightness-110';
</script>

<li class="flex flex-col gap-1 border-l border-line pl-3">
	<div class="flex flex-wrap items-baseline gap-x-2">
		<span class="font-display text-sm text-ink">{lifecycleStepLabels[step.step]}</span>
		{#if outcome !== ''}
			<span class="text-xs text-caution">{outcome}</span>
		{/if}
		<time datetime={step.createdAt} class="ml-auto text-xs text-ink-subtle">
			{formatBritishDateTime(step.createdAt)}
		</time>
	</div>
	<p class="text-xs text-ink-subtle">
		{step.agent}{step.model === '' ? '' : ` · ${step.model}`}
	</p>
	{#if step.note !== ''}
		<p class="text-sm text-ink-muted">{step.note}</p>
	{/if}
	<div class="flex flex-wrap gap-x-3">
		{#if branchAddress !== null}
			<a href={branchAddress} target="_blank" rel="noopener" class={linkClasses}><LineIcon kind="branch" class="h-3.5 w-3.5 shrink-0" />{step.branchName}<LineIcon kind="arrowUpRight" class="h-3.5 w-3.5 shrink-0" /></a>
		{/if}
		{#if step.runUrl !== ''}
			<a href={step.runUrl} target="_blank" rel="noopener" class={linkClasses}>Where it ran<LineIcon kind="arrowUpRight" class="h-3.5 w-3.5 shrink-0" /></a>
		{/if}
	</div>
</li>
