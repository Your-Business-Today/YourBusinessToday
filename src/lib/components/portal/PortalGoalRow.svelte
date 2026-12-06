<script lang="ts">
	import ProgressTrack from '$lib/components/workspace/ProgressTrack.svelte';
	import { goalOriginLink } from './portalGoalOrigin';
	import type { PortalGoal } from '$lib/portal/portalProject';

	let { goal, shouldShowMeasure = false }: { goal: PortalGoal; shouldShowMeasure?: boolean } =
		$props();

	const openTaskLabel = $derived(
		goal.openTaskCount === 1 ? '1 task to go' : `${goal.openTaskCount} tasks to go`
	);
	const hasMeasure = $derived(shouldShowMeasure && goal.measure !== '');
	const origin = $derived(goalOriginLink(goal));
</script>

<div class="flex min-w-0 flex-col gap-1">
	<span class="truncate font-display text-sm text-ink">{goal.title}</span>
	{#if hasMeasure}
		<span class="text-xs text-ink-subtle">Measured by: {goal.measure}</span>
	{/if}
	{#if origin !== null}
		<a href={origin.href} class="text-xs text-ink-subtle transition hover:text-action">{origin.label}</a>
	{/if}
	<ProgressTrack completionPercent={goal.completionPercent} />
	<span class="flex flex-wrap gap-x-2 text-xs text-ink-subtle">
		<span>{goal.completionPercent}% done</span>
		<span>{openTaskLabel}</span>
	</span>
</div>
