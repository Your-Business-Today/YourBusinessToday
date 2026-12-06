<script lang="ts">
	import FormErrorNote from './FormErrorNote.svelte';
	import SavedTick from './SavedTick.svelte';
	import WorkingSpinner from './WorkingSpinner.svelte';
	import type { FormTracker } from '$lib/client/formTracker.svelte';

	let { tracker }: { tracker: FormTracker } = $props();
</script>

<span role="status" class="inline-flex items-center gap-1 text-xs text-ink-muted">
	{#if tracker.isSaving}
		<WorkingSpinner />
		<span class="sr-only">Saving…</span>
	{:else if tracker.isSaved}
		<SavedTick />
		Saved
	{/if}
</span>
<FormErrorNote message={tracker.errorMessage} />
