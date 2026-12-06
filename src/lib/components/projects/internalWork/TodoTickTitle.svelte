<script lang="ts">
	import FieldSaveState from '$lib/components/site/FieldSaveState.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { enhance } from '$app/forms';
	import { isTodoOpen, todoStatuses } from '$lib/data/todo';
	import type { Todo } from '$lib/server/todos/todoRecord';

	let { todo }: { todo: Todo } = $props();

	const isDone = $derived(!isTodoOpen(todo.status));
	const statusAfterPress = $derived(isDone ? todoStatuses.toDo : todoStatuses.done);
	const tickLabel = $derived(isDone ? `Mark “${todo.title}” not done` : `Tick “${todo.title}” off`);

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/updateTodo" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })} class="flex min-w-60 items-center gap-2 pl-6 md:min-w-72">
	<input type="hidden" name="todoId" value={todo.id} />
	<button
		type="submit"
		name="status"
		value={statusAfterPress}
		aria-label={tickLabel}
		title={tickLabel}
		class={[
			'flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border text-xs',
			isDone ? 'border-positive bg-action text-action-ink' : 'border-line-strong hover:border-action'
		]}
	>
		{#if isDone}<LineIcon kind="tick" class="h-3.5 w-3.5 shrink-0" />{/if}
	</button>
	<span class={['min-w-0 text-sm', isDone ? 'text-ink-subtle line-through' : 'text-ink-muted']}>{todo.title}</span>
	<FieldSaveState {tracker} />
</form>
