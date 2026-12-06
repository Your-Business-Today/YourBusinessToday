<script lang="ts">
	import WorkingNote from '$lib/components/site/WorkingNote.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import TaskStoryPointsOption from './TaskStoryPointsOption.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { fibonacciStoryPoints } from '$lib/data/storyPoints';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let { task, isOpen = $bindable() }: { task: ProjectTask; isOpen: boolean } = $props();

	const tracker = new FormTracker({ doneNotice: 'Story points saved' });

	$effect(() => {
		if (!isOpen) tracker.reset();
	});
</script>

<Modal title="Story points" bind:isOpen>
	<div class="flex flex-col gap-4">
		<p class="text-sm text-ink-subtle">{task.title}</p>
		<p class="text-xs text-ink-subtle">How big the task is, from 1 for a small change to 21 for a large one.</p>
		<FormErrorNote message={tracker.errorMessage} />
		<WorkingNote isWorking={tracker.isSaving} />
		<div class="grid grid-cols-4 gap-2 sm:grid-cols-7" aria-busy={tracker.isSaving}>
			{#each fibonacciStoryPoints as storyPoints (storyPoints)}
				<TaskStoryPointsOption
					taskId={task.id}
					{storyPoints}
					isCurrent={storyPoints === task.storyPoints}
					isSaving={tracker.isSaving}
					submit={tracker.submit(() => (isOpen = false))}
				/>
			{/each}
		</div>
	</div>
</Modal>
