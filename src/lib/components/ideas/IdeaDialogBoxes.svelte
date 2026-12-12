<script lang="ts">
	import DangerConfirmModal from '$lib/components/site/DangerConfirmModal.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import IdeaForm from './IdeaForm.svelte';
	import MoveProjectForm from './MoveProjectForm.svelte';
	import PromoteIdeaForm from './PromoteIdeaForm.svelte';
	import { ideaDialogKinds, type IdeaDialogs } from '$lib/client/ideaDialogs.svelte';
	import { deletionWarningFor, moveProjectLabel, newIdeaLabel, promoteLabel } from './ideaWords';
	import type { ProjectOnHold } from '$lib/server/ideas/findProjectsOnHold';

	let { dialogs, projectsOnHold, projectToMoveId }: { dialogs: IdeaDialogs; projectsOnHold: ProjectOnHold[]; projectToMoveId: string | null } = $props();

	const { add, change, promote, move } = ideaDialogKinds;
	const idea = $derived(dialogs.idea);
</script>

<Modal title={newIdeaLabel} bind:isOpen={() => dialogs.isShowing(add), (isOpen) => dialogs.keepOpen(isOpen)}>
	<IdeaForm idea={null} onSaved={dialogs.close} />
</Modal>
<Modal title={moveProjectLabel} bind:isOpen={() => dialogs.isShowing(move), (isOpen) => dialogs.keepOpen(isOpen)}>
	<MoveProjectForm {projectsOnHold} chosenProjectId={projectToMoveId} onMoved={dialogs.close} />
</Modal>
{#if idea !== null}
	<Modal title="Edit the idea" bind:isOpen={() => dialogs.isShowing(change), (isOpen) => dialogs.keepOpen(isOpen)}>
		<IdeaForm {idea} onSaved={dialogs.close} />
	</Modal>
	<Modal title={promoteLabel} bind:isOpen={() => dialogs.isShowing(promote), (isOpen) => dialogs.keepOpen(isOpen)}>
		<PromoteIdeaForm {idea} onPromoted={dialogs.close} />
	</Modal>
	<DangerConfirmModal
		title="Delete the idea"
		description={deletionWarningFor(idea.summary)}
		action="?/deleteIdea"
		fields={{ ideaId: idea.id }}
		submitLabel="Delete the idea"
		bind:isOpen={() => dialogs.isShowing(ideaDialogKinds.delete), (isOpen) => dialogs.keepOpen(isOpen)}
	/>
{/if}
