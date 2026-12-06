<script lang="ts">
	import TaskAutocompleteModal from './TaskAutocompleteModal.svelte';
	import { autocompleteSentence } from '$lib/data/autocomplete';
	import type { ProjectTask } from '$lib/server/projects/taskRecord';

	let {
		task,
		isGoalAutocomplete,
		canTurnOnAutocomplete
	}: { task: ProjectTask; isGoalAutocomplete: boolean | null; canTurnOnAutocomplete: boolean } = $props();

	let isModalOpen = $state(false);
</script>

<div class="flex items-center justify-between gap-3 border-t border-line px-4 py-3 text-sm">
	<p class="font-display text-ink-muted">{autocompleteSentence(task.autocompleteSetting, isGoalAutocomplete)}</p>
	<button
		type="button"
		onclick={() => (isModalOpen = true)}
		class="shrink-0 rounded border border-line px-3 py-1 font-display text-xs text-ink-muted
			transition hover:border-action hover:text-action"
	>
		Change
	</button>
</div>

<TaskAutocompleteModal {task} {isGoalAutocomplete} {canTurnOnAutocomplete} bind:isOpen={isModalOpen} />
