<script lang="ts">
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import PriorityMarkToggle from './PriorityMarkToggle.svelte';
	import TaskAutocompleteFact from './TaskAutocompleteFact.svelte';
	import TaskDueDate from './TaskDueDate.svelte';
	import { buildableSentence } from '$lib/data/taskModel';
	import { isTaskDone } from '$lib/data/taskStatus';
	import { taskStatusLabelFor } from '$lib/data/taskKind';
	import type { BuildModel } from '$lib/data/buildModels';
	import type { Goal } from '$lib/server/goals/goalRecord';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let {
		task,
		goal,
		assigneeNames,
		buildModels,
		canSeeAutocomplete
	}: {
		task: ProjectTask;
		goal: Goal | null;
		assigneeNames: string[];
		buildModels: BuildModel[];
		canSeeAutocomplete: boolean;
	} = $props();

	const queueLabel = $derived(task.globalPriority === null ? '' : ` · queue ${task.globalPriority}`);
	const facts = $derived([
		{ label: 'Status', value: taskStatusLabelFor(task.kind, task.status) },
		{ label: 'Goal', value: goal?.title ?? '—' },
		{ label: 'Assignees', value: assigneeNames.length > 0 ? assigneeNames.join(', ') : 'Unassigned' },
		{ label: 'Priority', value: `${task.priority}${queueLabel}` },
		{ label: 'Points', value: `${task.storyPoints}` },
		{ label: 'Complete', value: `${task.completionPercent}%` },
		{ label: 'Build', value: buildableSentence(task.isBuildable, task, buildModels) }
	]);
</script>

<DashboardPanel title="Details">
	<dl class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 px-4 py-3 text-sm">
		{#each facts as fact (fact.label)}
			<dt class="font-display text-xs text-ink-subtle">{fact.label}</dt>
			<dd class="min-w-0 font-display break-words">{fact.value}</dd>
		{/each}
		<dt class="font-display text-xs text-ink-subtle">Marked</dt>
		<dd class="flex font-display"><PriorityMarkToggle taskId={task.id} isPriority={task.isPriority} /></dd>
		<dt class="font-display text-xs text-ink-subtle">Due</dt>
		<dd class="font-display">
			{#if task.dueDate !== null}
				<TaskDueDate dueDate={task.dueDate} isDone={isTaskDone(task.status)} />
			{:else}
				<span class="text-ink-subtle">—</span>
			{/if}
		</dd>
	</dl>
	{#if canSeeAutocomplete}
		<TaskAutocompleteFact {task} isGoalAutocomplete={goal?.isAutocomplete ?? null} />
	{/if}
</DashboardPanel>
