<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { briefEmailChoiceWords } from '$lib/data/morningBrief/briefEmailChoiceWords';

	let { isChosen }: { isChosen: boolean } = $props();

	const tracker = new FormTracker();
	const standing = $derived(isChosen ? briefEmailChoiceWords.chosen : briefEmailChoiceWords.notChosen);
	const press = $derived(isChosen ? briefEmailChoiceWords.stop : briefEmailChoiceWords.choose);
</script>

<form method="POST" action="?/chooseEmail" use:enhance={tracker.submit()} class="mt-3 flex flex-wrap items-center gap-3">
	<p class="text-sm text-ink-subtle">{standing}</p>
	<input type="hidden" name="isChosen" value={String(!isChosen)} />
	<Button type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{press}</Button>
</form>
