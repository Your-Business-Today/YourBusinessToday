<script lang="ts">
	import WorkingNote from '$lib/components/site/WorkingNote.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import Modal from '$lib/components/site/Modal.svelte';
	import TaskAutocompleteOption from './TaskAutocompleteOption.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { autocompleteChoices, autocompleteSentence, choiceForSetting } from '$lib/data/autocomplete';
	import { staffOnlyAutocompleteRefusal } from '$lib/data/autocompleteStanding';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let {
		task,
		isGoalAutocomplete,
		canTurnOnAutocomplete,
		isOpen = $bindable()
	}: {
		task: ProjectTask;
		isGoalAutocomplete: boolean | null;
		canTurnOnAutocomplete: boolean;
		isOpen: boolean;
	} = $props();

	const tracker = new FormTracker({ doneNotice: 'Autocomplete changed' });
	const currentChoice = $derived(choiceForSetting(task.autocompleteSetting));

	const offeredChoices = $derived(
		Object.values(autocompleteChoices).filter(
			(choice) => canTurnOnAutocomplete || choice === autocompleteChoices.off
		)
	);

	$effect(() => {
		if (!isOpen) tracker.reset();
	});
</script>

<Modal title="Autocomplete" bind:isOpen>
	<div class="flex flex-col gap-4">
		<p class="text-sm text-ink-subtle">{task.title}</p>
		<p class="text-xs text-ink-subtle">
			When it is on, an AI running on a schedule may take this task through to a merged pull request
			without asking. {autocompleteSentence(task.autocompleteSetting, isGoalAutocomplete)}
		</p>
		{#if !canTurnOnAutocomplete}
			<p class="text-xs text-ink-subtle">{staffOnlyAutocompleteRefusal}</p>
		{/if}
		<FormErrorNote message={tracker.errorMessage} />
		<WorkingNote isWorking={tracker.isSaving} />
		<div class="grid grid-cols-3 gap-2" aria-busy={tracker.isSaving}>
			{#each offeredChoices as choice (choice)}
				<TaskAutocompleteOption
					taskId={task.id}
					{choice}
					isCurrent={choice === currentChoice}
					isSaving={tracker.isSaving}
					submit={tracker.submit(() => (isOpen = false))}
				/>
			{/each}
		</div>
	</div>
</Modal>
