<script lang="ts">
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import FieldSaveState from '$lib/components/site/FieldSaveState.svelte';
	import { enhance } from '$app/forms';
	import { todoStatusLabels, todoStatusOrder, type TodoStatus } from '$lib/data/todo';

	let { todoId, status }: { todoId: string; status: TodoStatus } = $props();

	function submitOnChange(event: Event) {
		const select = event.currentTarget as HTMLSelectElement;
		select.form?.requestSubmit();
	}

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/updateTodo" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex flex-wrap items-center gap-2">
	<input type="hidden" name="todoId" value={todoId} />
	<select
		name="status"
		value={status}
		onchange={submitOnChange}
		aria-label="Where this to-do stands"
		class="rounded border border-line bg-page px-3 py-1 font-display text-xs text-ink-muted"
	>
		{#each todoStatusOrder as option (option)}
			<option value={option}>{todoStatusLabels[option]}</option>
		{/each}
	</select>
	<FieldSaveState {tracker} />
</form>
