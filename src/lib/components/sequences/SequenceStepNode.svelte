<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import TaskReferenceLink from '$lib/components/projects/TaskReferenceLink.svelte';
	import { stepLook } from './sequenceStepLook';
	import { boardTabOfReference } from '$lib/data/boardTab';
	import type { SequenceStep } from '$lib/data/taskSequence';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let { step }: { step: SequenceStep<ProjectTask> } = $props();

	const task = $derived(step.task);
	const look = $derived(stepLook({ ...step, status: task.status }));
	const reference = $derived({ projectId: task.projectId, taskId: task.id, tab: boardTabOfReference(task) });
	const titleClasses = $derived(step.isThisTask ? 'text-ink' : 'text-ink-muted hover:text-action');
</script>

<li class="flex w-28 shrink-0 flex-col items-center gap-1 text-center">
	<TaskReferenceLink
		{reference}
		aria-current={step.isThisTask ? 'step' : undefined}
		class={`grid h-9 w-9 place-items-center rounded-full border font-display text-sm transition ${look.nodeClasses}`}
	>
		{#if look.isTicked}<LineIcon kind="tick" class="h-4 w-4 shrink-0" />{:else}{look.mark}{/if}
	</TaskReferenceLink>
	<TaskReferenceLink
		{reference}
		title={task.title}
		class={`line-clamp-2 w-full text-xs transition ${titleClasses}`}
	>
		{task.title}
	</TaskReferenceLink>
	<span class="font-display text-xs text-ink-faint">{look.caption}</span>
</li>
