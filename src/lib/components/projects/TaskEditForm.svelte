<script lang="ts">
	import { fieldClasses } from '$lib/components/site/formStyles';
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PriorityField from '$lib/components/site/PriorityField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import TaskDepartmentField from './TaskDepartmentField.svelte';
	import TaskGoalAndKindFields from './TaskGoalAndKindFields.svelte';
	import TaskMoveFields from './TaskMoveFields.svelte';
	import TaskPlanningFields from './TaskPlanningFields.svelte';
	import TaskSequenceField from '$lib/components/sequences/TaskSequenceField.svelte';
	import TaskStatusAndDueFields from './TaskStatusAndDueFields.svelte';
	import TeamPickerFieldset from './TeamPickerFieldset.svelte';
	import UserStoryFields from './UserStoryFields.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { Goal } from '$lib/server/goals/goalRecord';
	import { taskPriorityScope } from '$lib/data/taskPriorityScope';
	import type { ProjectChoice } from '$lib/server/projects/getOtherProjects';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';
	import type { ProjectPerson } from '$lib/server/members/projectPersonRecord';
	import SmallCapsField from '$lib/components/site/SmallCapsField.svelte';

	let {
		task,
		parentTask,
		siblingTasks,
		people,
		goals,
		assigneeIds,
		roles,
		otherProjects,
		sequenceChoices,
		onSaved
	}: {
		task: ProjectTask;
		parentTask: ProjectTask | null;
		siblingTasks: ProjectTask[];
		people: ProjectPerson[];
		goals: Goal[];
		assigneeIds: string[];
		roles: string[];
		otherProjects: ProjectChoice[];
		sequenceChoices: ProjectTask[];
		onSaved: () => void;
	} = $props();

	const tracker = new FormTracker({ doneNotice: 'Task saved' });

	const priorityScope = $derived(taskPriorityScope(parentTask?.id ?? null));
</script>

<form
	method="POST"
	action="?/saveTask"
	use:enhance={tracker.submit(onSaved)}
	class="flex flex-col gap-4"
>
	<SmallCapsField label="Title">
		<input name="title" required value={task.title} class={fieldClasses} />
	</SmallCapsField>
	<SmallCapsField label="Details">
		<textarea
			name="details"
			rows="4"
			placeholder="Context, links — anything Claude or the team needs"
			class={fieldClasses}>{task.details}</textarea>
	</SmallCapsField>
	<TaskStatusAndDueFields {task} />
	<TaskPlanningFields {task} />
	<TaskSequenceField waitsForTaskId={task.waitsForTaskId} {sequenceChoices} />
	<PriorityField priority={task.priority} among={priorityScope} />
	<TaskGoalAndKindFields {goals} goalId={task.goalId} kind={task.kind} />
	<TaskDepartmentField department={task.department} />
	<TaskMoveFields {parentTask} {siblingTasks} {otherProjects} />
	<UserStoryFields {task} />
	<TeamPickerFieldset {people} {assigneeIds} {roles} />
	<FormErrorNote message={tracker.errorMessage} />
	<SubmitButton
		isSaving={tracker.isSaving} isSaved={tracker.isSaved}
		class="self-end rounded bg-action px-6 py-2.5 font-display text-sm font-medium text-action-ink
			transition hover:brightness-110"
	>
		Save
	</SubmitButton>
</form>
