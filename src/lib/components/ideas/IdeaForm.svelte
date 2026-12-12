<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import IdeaCategoryField from './IdeaCategoryField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { ideaLimits } from '$lib/data/ideas/ideaRules';
	import { ideaFields } from '$lib/data/ideas/validateIdea';
	import type { Idea } from '$lib/data/ideas/idea';

	let { idea, onSaved }: { idea: Idea | null; onSaved: () => void } = $props();

	const tracker = new FormTracker();
	const action = $derived(idea === null ? '?/addIdea' : '?/changeIdea');
	const submitLabel = $derived(idea === null ? 'Add the idea' : 'Save the idea');
</script>

<form method="POST" {action} use:enhance={tracker.submit(onSaved)} class="flex flex-col gap-4">
	{#if idea !== null}<input type="hidden" name="ideaId" value={idea.id} />{/if}
	<FormField label="Summary" hint="The idea in a line">
		<input name={ideaFields.summary} required maxlength={ideaLimits.longestSummary} value={idea?.summary ?? ''} />
	</FormField>
	<IdeaCategoryField chosenCategory={idea?.category ?? null} />
	<FormField label="Detailed information" hint="Everything known about it so far">
		<textarea name={ideaFields.details} rows="8" maxlength={ideaLimits.longestDetails} value={idea?.details ?? ''}></textarea>
	</FormField>
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex justify-end">
		<Button look="primary" type="submit" isSaving={tracker.isSaving} isSaved={tracker.isSaved}>{submitLabel}</Button>
	</div>
</form>
