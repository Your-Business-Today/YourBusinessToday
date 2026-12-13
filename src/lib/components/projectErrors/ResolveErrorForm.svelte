<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { resolveLabel } from './errorLogWords';

	let { errorId }: { errorId: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/resolveError" use:enhance={tracker.submit()} class="flex flex-col items-end gap-1">
	<input type="hidden" name="errorId" value={errorId} />
	<Button type="submit" isSaving={tracker.isSaving}>{resolveLabel}</Button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
