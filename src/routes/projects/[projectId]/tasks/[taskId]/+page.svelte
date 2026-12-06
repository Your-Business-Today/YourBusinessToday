<script lang="ts">
	import AcceptanceCriteriaSection from '$lib/components/projects/AcceptanceCriteriaSection.svelte';
	import ChecklistSection from '$lib/components/projects/ChecklistSection.svelte';
	import ConversationThread from '$lib/components/conversations/ConversationThread.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import ResolveSupportTaskForm from '$lib/components/support/ResolveSupportTaskForm.svelte';
	import SubtaskList from '$lib/components/projects/SubtaskList.svelte';
	import TaskAttachmentsSection from '$lib/components/projects/TaskAttachmentsSection.svelte';
	import TaskAside from '$lib/components/projects/TaskAside.svelte';
	import TaskDetailHeader from '$lib/components/projects/TaskDetailHeader.svelte';
	import TaskPageModals from '$lib/components/projects/TaskPageModals.svelte';
	import TaskSequencePanel from '$lib/components/sequences/TaskSequencePanel.svelte';
	import TaskStoryPanel from '$lib/components/projects/TaskStoryPanel.svelte';
	import TaskWaitingNote from '$lib/components/sequences/TaskWaitingNote.svelte';
	import TaskWorkLeftNote from '$lib/components/projects/TaskWorkLeftNote.svelte';
	import TaskTodosPanel from '$lib/components/todos/TaskTodosPanel.svelte';
	import { namesOfPeople } from '$lib/components/projects/namesOfPeople';
	import { openSiblingsOf } from '$lib/components/projects/openSiblings';
	import { dashboardGridClasses, workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { isTaskDone } from '$lib/data/taskStatus';
	import { isDevelopment } from '$lib/data/department';
	import { supportTaskKind } from '$lib/data/taskKind';
	import { page } from '$app/state';

	let { data, form } = $props();

	const { searchParams } = page.url;
	let isEditModalOpen = $state(searchParams.has('edit'));
	let isSubtaskModalOpen = $state(false);
	let isDeleteModalOpen = $state(false);

	const { task, project } = $derived(data);
	const goal = $derived(data.goals.find((candidate) => candidate.id === task.goalId) ?? null);
	const isAwaitingResolution = $derived(task.kind === supportTaskKind && !isTaskDone(task.status));
	const assigneeNames = $derived(namesOfPeople(data.people, data.assigneeIds));
	const waitedForAssigneeNames = $derived(namesOfPeople(data.people, data.waitedForAssigneeIds));
</script>

<svelte:head>
	<title>{task.title} — {project.name} — Your Business Today</title>
</svelte:head>

<TaskDetailHeader
	{project}
	parentTask={data.parentTask}
	{task}
	onEdit={() => (isEditModalOpen = true)}
	onAddSubtask={() => (isSubtaskModalOpen = true)}
	onDelete={() => (isDeleteModalOpen = true)}
/>

<div class={workspaceBodyClasses}>
	<FormOutcomeNote message={form?.message} />
	<div class={dashboardGridClasses}>
		<div class="flex min-w-0 flex-col gap-4">
			<TaskWorkLeftNote {task} lifecycleSteps={data.lifecycleSteps} />
			<TaskWaitingNote {task} sequence={data.sequence} {waitedForAssigneeNames} />
			<TaskStoryPanel {task} raisedByName={data.raisedByName} />
			{#if isAwaitingResolution}
				<ResolveSupportTaskForm />
			{/if}
			<AcceptanceCriteriaSection criteria={data.criteria} />
			<SubtaskList subtasks={data.subtasks} onAddSubtask={() => (isSubtaskModalOpen = true)} />
			<TaskSequencePanel sequence={data.sequence} />
			<TaskTodosPanel todos={data.todos} people={data.people} />
			<ChecklistSection checklists={data.checklists} />
			<TaskAttachmentsSection
				attachments={data.attachments}
				projectId={project.id}
				taskId={task.id}
			/>
			<ConversationThread
				messages={data.messages}
				people={data.people}
				viewerId={data.viewerId}
				taskFacts={{ isDevelopment: isDevelopment(task.department), assigneeIds: data.assigneeIds, raisedBy: task.createdBy }}
			/>
		</div>
		<TaskAside {task} {project} {goal} {assigneeNames} people={data.people}
			participantIds={data.participantIds} lifecycleSteps={data.lifecycleSteps}
			buildModels={data.buildModels} canTurnOnAutocomplete={data.canTurnOnAutocomplete} />
	</div>
</div>

<TaskPageModals
	{task}
	parentTask={data.parentTask}
	siblingTasks={data.siblingTasks}
	people={data.people}
	goals={data.goals}
	assigneeIds={data.assigneeIds}
	roles={data.roles}
	otherProjects={data.otherProjects}
	sequenceChoices={data.sequenceChoices}
	subtaskSequenceChoices={openSiblingsOf(data.subtasks)}
	deletionPlan={data.deletionPlan}
	bind:isEditModalOpen
	bind:isSubtaskModalOpen
	bind:isDeleteModalOpen
/>
