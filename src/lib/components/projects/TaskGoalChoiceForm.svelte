<script lang="ts">
	import { enhance } from '$app/forms';
	import type { FormTracker } from '$lib/client/formTracker.svelte';

	export type GoalChoice = { id: string | null; title: string; isLongTerm: boolean };

	let {
		taskId,
		goalChoice,
		isChosen,
		tracker,
		onSaved
	}: {
		taskId: string;
		goalChoice: GoalChoice;
		isChosen: boolean;
		tracker: FormTracker;
		onSaved: () => void;
	} = $props();

	const optionClasses = $derived(
		isChosen
			? 'border-positive bg-positive-ground text-positive'
			: 'border-line text-ink-muted hover:border-action hover:text-action'
	);
</script>

<form method="POST" action="?/setGoal" use:enhance={tracker.submit(onSaved)}>
	<input type="hidden" name="taskId" value={taskId} />
	<input type="hidden" name="goalId" value={goalChoice.id ?? ''} />
	<button
		type="submit"
		disabled={isChosen || tracker.isSaving}
		class={`w-full rounded-md border px-4 py-3 text-left font-display text-sm transition
			disabled:cursor-default ${optionClasses}`}
	>
		{goalChoice.title}
		{#if goalChoice.isLongTerm}
			<span class="ml-2 text-xs text-ink-subtle">long term</span>
		{/if}
		{#if isChosen}
			<span class="ml-2 text-xs text-ink-subtle">current</span>
		{/if}
	</button>
</form>
