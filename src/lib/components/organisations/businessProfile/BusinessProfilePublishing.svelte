<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { businessProfileWords } from './businessProfileWords';

	let { isPublished }: { isPublished: boolean } = $props();

	const tracker = new FormTracker();
	const standing = $derived(isPublished ? businessProfileWords.published : businessProfileWords.notPublished);
	const press = $derived(isPublished ? businessProfileWords.withdraw : businessProfileWords.publish);
</script>

<form method="POST" action="?/setPublished" use:enhance={tracker.submit()} class="mt-3 flex flex-wrap items-center gap-3">
	<p class="text-sm text-ink-subtle">{standing}</p>
	<input type="hidden" name="isPublished" value={String(!isPublished)} />
	<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{press}</Button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
