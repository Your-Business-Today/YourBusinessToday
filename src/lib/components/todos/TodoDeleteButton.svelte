<script lang="ts">
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import WorkingSpinner from '$lib/components/site/WorkingSpinner.svelte';
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { enhance } from '$app/forms';
	import type { Todo } from '$lib/server/todos/todoRecord';

	let { todo }: { todo: Todo } = $props();

	const deleteLabel = $derived(`Delete “${todo.title}”`);

	const tracker = new FormTracker({ doneNotice: 'To-do deleted' });
</script>

<form method="POST" action="?/deleteTodo" use:enhance={tracker.submit()}>
	<input type="hidden" name="todoId" value={todo.id} />
	<button type="submit" disabled={tracker.isSaving} aria-busy={tracker.isSaving} aria-label={deleteLabel} title={deleteLabel} class="inline-flex items-center gap-1 px-1 text-ink-faint transition hover:text-negative">
		{#if tracker.isSaving}<WorkingSpinner />{:else}<LineIcon kind="close" class="h-4 w-4 shrink-0" />{/if}
	</button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
