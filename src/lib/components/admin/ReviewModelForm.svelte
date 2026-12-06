<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import SavedAt from '$lib/components/site/SavedAt.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { BuildModelSettings } from '$lib/data/buildModels';

	let { settings }: { settings: BuildModelSettings } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/setReviewModel" use:enhance={tracker.submit(undefined, { shouldKeepFields: true })}
	class="flex flex-col gap-3">
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex flex-wrap items-end gap-3">
		<FormField label="Reviews local builds">
			<select name="modelId" value={settings.reviewModelId} class="min-w-48">
				{#each settings.models as model (model.modelId)}
					<option value={model.modelId}>{model.label}</option>
				{/each}
			</select>
		</FormField>
		<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved}>Save</SubmitButton>
		<SavedAt savedAt={tracker.savedAt} />
	</div>
</form>
