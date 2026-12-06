<script lang="ts">
	import { partsLeftAfterMerge, workLeftSentence } from '$lib/data/workLeft';
	import { isTaskDone } from '$lib/data/taskStatus';
	import type { LifecycleStep } from '$lib/server/lifecycle/lifecycleStepRecord';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let { task, lifecycleSteps }: { task: ProjectTask; lifecycleSteps: LifecycleStep[] } = $props();

	const workLeft = $derived(isTaskDone(task.status) ? null : partsLeftAfterMerge(lifecycleSteps));
</script>

{#if workLeft !== null}
	<div class="flex flex-col gap-1 rounded-md border border-negative bg-negative-ground px-4 py-3 text-sm text-negative">
		<p class="font-display">Part of this task has merged, and parts are still left</p>
		<p class="text-ink-muted">{workLeftSentence(workLeft)}</p>
	</div>
{/if}
