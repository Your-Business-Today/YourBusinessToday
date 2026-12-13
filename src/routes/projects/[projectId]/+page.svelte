<script lang="ts">
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import ProjectDashboard from '$lib/components/projects/ProjectDashboard.svelte';
	import DevelopmentTabs from '$lib/components/projects/DevelopmentTabs.svelte';
	import AssignedElsewhereNote from '$lib/components/projects/AssignedElsewhereNote.svelte';
	import ProjectDetailHeader from '$lib/components/projects/ProjectDetailHeader.svelte';
	import ProjectNewTaskModal from '$lib/components/projects/ProjectNewTaskModal.svelte';
	import TaskTreePanel from '$lib/components/projects/TaskTreePanel.svelte';
	import BugCausesPanel from '$lib/components/projects/BugCausesPanel.svelte';
	import TaskRowModals from '$lib/components/projects/TaskRowModals.svelte';
	import TaskSheet from './TaskSheet.svelte';
	import { fade } from 'svelte/transition';
	import { tabSwap } from '$lib/client/motion';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { TaskRowDialogs } from '$lib/client/taskRowDialogs.svelte';
	import { boardSides } from '$lib/data/boardSide';
	import type { Department } from '$lib/data/department';
	import type { TaskTreeNode } from '$lib/server/projects/buildTaskTree';

	let { data, form } = $props();

	const { project } = $derived(data);

	let isTaskModalOpen = $state(false);
	let subtaskParent = $state<TaskTreeNode | null>(null);
	let newItemDepartment = $state<Department | null>(null);
	const dialogs = new TaskRowDialogs();
	const isDevelopmentSide = $derived(data.boardSide === boardSides.development);
	const newTaskSources = $derived({ ...data, department: newItemDepartment ?? data.department });
	const handlers = $derived(dialogs.handlersWith(openSubtaskModal));

	function openNewTaskModal() {
		subtaskParent = null;
		newItemDepartment = null;
		isTaskModalOpen = true;
	}

	function openNewItemModal(department: Department) {
		subtaskParent = null;
		newItemDepartment = department;
		isTaskModalOpen = true;
	}

	function openSubtaskModal(parentTask: TaskTreeNode) {
		subtaskParent = parentTask;
		isTaskModalOpen = true;
	}
</script>

<svelte:head>
	<title>{project.name} — Projects — Your Business Today</title>
</svelte:head>

<ProjectDetailHeader
	{project}
	organisations={data.organisations}
	latestKitVersion={data.latestKitVersion}
	isInternalProject={data.isInternalProject}
	agentSkillFacts={data.agentSkillFacts}
	typeStanding={data}
	onAddTask={openNewTaskModal}
/>

<div class={workspaceBodyClasses}>
	{#if isDevelopmentSide}
		<DevelopmentTabs projectId={project.id} selected={data.boardTab} counts={data.developmentTabCounts} />
	{/if}
	<AssignedElsewhereNote links={data.assignedElsewhere} />
	<FormOutcomeNote message={form?.message} />
	{#key data.boardTab}
		<div in:fade={tabSwap} class="flex flex-col gap-4">
			{#if data.bugCauses !== null}
				<BugCausesPanel projectId={project.id} bugCauses={data.bugCauses} />
			{/if}
			{#if isDevelopmentSide}
				<TaskTreePanel taskTree={data.taskTree} projectId={project.id} sources={data} {handlers} />
			{:else}
				<ProjectDashboard sources={data} {handlers} onAddItem={openNewItemModal} />
			{/if}
		</div>
	{/key}
</div>

<ProjectNewTaskModal bind:isOpen={isTaskModalOpen} parentTask={subtaskParent} sources={newTaskSources} />

<TaskRowModals {dialogs} goals={data.goals} canTurnOnAutocomplete={data.canTurnOnAutocomplete} />
<TaskSheet />
