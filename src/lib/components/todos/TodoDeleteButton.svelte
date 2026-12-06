<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { enhance } from '$app/forms';
	import type { Todo } from '$lib/server/todos/todoRecord';

	let { todo }: { todo: Todo } = $props();

	const deleteLabel = $derived(`Delete “${todo.title}”`);
</script>

<form method="POST" action="?/deleteTodo" use:enhance>
	<input type="hidden" name="todoId" value={todo.id} />
	<button type="submit" aria-label={deleteLabel} title={deleteLabel} class="inline-flex items-center gap-1 px-1 text-ink-faint transition hover:text-negative">
		<LineIcon kind="close" class="h-4 w-4 shrink-0" />
	</button>
</form>
