<script lang="ts">
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import WorkingSpinner from '$lib/components/site/WorkingSpinner.svelte';
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import { enhance } from '$app/forms';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { ChecklistItem } from '$lib/server/projects/checklistRecord';

	let { item }: { item: ChecklistItem } = $props();

	const tracker = new FormTracker();
</script>

<li class="flex flex-wrap items-center gap-3 px-4 py-2.5" aria-busy={tracker.isSaving}>
	<form method="POST" action="?/setChecklistItemDone" use:enhance={tracker.submit()}>
		<input type="hidden" name="itemId" value={item.id} />
		<input type="hidden" name="isDone" value={item.isDone ? 'false' : 'true'} />
		<button
			type="submit"
			disabled={tracker.isSaving}
			aria-label={item.isDone ? 'Mark as not done' : 'Mark as done'}
			class={`flex h-6 w-6 items-center justify-center rounded-full border text-xs transition
				${item.isDone ? 'border-positive bg-positive-ground text-positive' : 'border-line text-ink-faint hover:border-action'}`}
		>
			{#if tracker.isSaving}<WorkingSpinner />{:else if item.isDone}<LineIcon kind="tick" class="h-3.5 w-3.5 shrink-0" />{/if}
		</button>
	</form>
	<p class={`flex-1 text-sm ${item.isDone ? 'text-ink-subtle line-through' : 'text-ink'}`}>
		{item.description}
	</p>
	<form method="POST" action="?/deleteChecklistItem" use:enhance={tracker.submit()}>
		<input type="hidden" name="itemId" value={item.id} />
		<button
			type="submit"
			disabled={tracker.isSaving}
			aria-label="Delete item"
			class="inline-flex items-center gap-1 px-1 text-ink-faint transition hover:text-negative"
		>
			<LineIcon kind="close" class="h-4 w-4 shrink-0" />
		</button>
	</form>
	{#if tracker.errorMessage !== null}
		<div class="basis-full"><FormErrorNote message={tracker.errorMessage} /></div>
	{/if}
</li>
