<script lang="ts">
	import { untrack } from 'svelte';
	import CompanyFilterChips from '$lib/components/projects/CompanyFilterChips.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import NewProjectForm from '$lib/components/projects/NewProjectForm.svelte';
	import PriorityModal from '$lib/components/site/PriorityModal.svelte';
	import ProjectBoard from '$lib/components/projects/ProjectBoard.svelte';
	import ProjectEditModals from '$lib/components/projects/ProjectEditModals.svelte';
	import ProjectsYouAreNotOnPanel from '$lib/components/projects/ProjectsYouAreNotOnPanel.svelte';
	import ProjectsPageHeader from '$lib/components/projects/ProjectsPageHeader.svelte';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';
	import { ProjectListView } from '$lib/client/projectListView.svelte';
	import { boardPriorityChoice, type PriorityChoice } from '$lib/client/projectPriorityChoice';
	import type { ListedProject } from '$lib/server/projects/getProjectsForUser';

	let { data, form } = $props();

	let isNewProjectModalOpen = $state(false);
	let isEditModalOpen = $state(false);
	let isDeleteModalOpen = $state(false);
	let isPriorityModalOpen = $state(false);
	let selectedProject = $state<ListedProject | null>(null);
	let priorityChoice = $state<PriorityChoice | null>(null);

	const tabLastUsed = untrack(() => data.rememberedTab);
	const listView = new ProjectListView(() => data.projects, tabLastUsed);

	function openEditModal(project: ListedProject) {
		selectedProject = project;
		isEditModalOpen = true;
	}

	function openDeleteModal(project: ListedProject) {
		selectedProject = project;
		isDeleteModalOpen = true;
	}

	function openPriorityModal(choice: PriorityChoice) {
		priorityChoice = choice;
		isPriorityModalOpen = true;
	}
</script>

<svelte:head>
	<title>Projects — Your Business Today</title>
</svelte:head>

<ProjectsPageHeader onNewProject={() => (isNewProjectModalOpen = true)} />

<div class={workspaceBodyClasses}>
	<FormOutcomeNote message={form?.message} />
	<CompanyFilterChips filter={data.companyFilter} />
	<ProjectBoard
		{listView}
		waitingTasks={data.waitingTasks}
		latestKitVersion={data.latestKitVersion}
		onEdit={openEditModal}
		onDelete={openDeleteModal}
		onSetPriority={(project) => openPriorityModal(boardPriorityChoice(project, listView.placeOf(project.id)))}
	/>
	{#if data.projectsYouAreNotOn.length > 0}
		<ProjectsYouAreNotOnPanel projects={data.projectsYouAreNotOn} />
	{/if}
</div>

<Modal title="New project" bind:isOpen={isNewProjectModalOpen}>
	<NewProjectForm organisations={data.organisations} onCreated={() => (isNewProjectModalOpen = false)} />
</Modal>

{#if selectedProject !== null}
	<ProjectEditModals
		project={selectedProject}
		organisations={data.organisations}
		boardPlace={listView.placeOf(selectedProject.id)}
		bind:isEditModalOpen
		bind:isDeleteModalOpen
	/>
{/if}

{#if priorityChoice !== null}
	{@const rankedProject = priorityChoice.project}
	<PriorityModal
		itemName={rankedProject.name}
		priority={priorityChoice.priority}
		among={priorityChoice.among}
		action="?/setProjectPriority"
		fields={priorityChoice.fields}
		bind:isOpen={isPriorityModalOpen}
	/>
{/if}
