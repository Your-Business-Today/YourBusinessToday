<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';

	let { subjectKey, label }: { subjectKey: string | null; label: string } = $props();

	const tracker = new FormTracker();
	const action = $derived(subjectKey === null ? '?/seeEverything' : '?/see');
</script>

<form method="POST" {action} use:enhance={tracker.submit()} class="flex flex-col items-end gap-1">
	{#if subjectKey !== null}<input type="hidden" name="subject" value={subjectKey} />{/if}
	<Button type="submit" isSaving={tracker.isSaving}>{label}</Button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
