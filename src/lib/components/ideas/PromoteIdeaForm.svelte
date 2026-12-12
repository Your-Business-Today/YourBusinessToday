<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { wasProject, type Idea } from '$lib/data/ideas/idea';
	import { promoteLabel, promotingNewIdea, promotingProjectBack } from './ideaWords';

	let { idea, onPromoted }: { idea: Idea; onPromoted: () => void } = $props();

	const tracker = new FormTracker();
	const whatHappens = $derived(wasProject(idea) ? promotingProjectBack : promotingNewIdea);
</script>

<form method="POST" action="?/promoteIdea" use:enhance={tracker.submit(onPromoted)} class="flex flex-col gap-4">
	<input type="hidden" name="ideaId" value={idea.id} />
	<p class="font-medium text-ink">{idea.summary}</p>
	<p class="text-sm text-ink-muted">{whatHappens}</p>
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex justify-end">
		<Button look="primary" type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{promoteLabel}</Button>
	</div>
</form>
