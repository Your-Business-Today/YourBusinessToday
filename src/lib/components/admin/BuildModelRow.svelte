<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PointsSelect from './PointsSelect.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { buildModelLimits, type BuildModel } from '$lib/data/buildModels';

	let { model, isNew = false }: { model: BuildModel; isNew?: boolean } = $props();

	const tracker = new FormTracker();
	const fieldClass =
		'min-w-0 max-w-full rounded border border-line bg-surface px-4 py-1.5 text-sm text-ink outline-none';
</script>

<li class="flex flex-col gap-2 py-3">
	<form method="POST" action="?/saveBuildModel" use:enhance={tracker.submit()} class="flex flex-wrap items-center gap-3">
		{#if isNew}
			<input name="modelId" required maxlength={buildModelLimits.longestModelId}
				pattern="[a-z0-9][a-z0-9.:_\-]*" placeholder="model id" aria-label="Model id" class={fieldClass} />
		{:else}
			<input type="hidden" name="modelId" value={model.modelId} />
			<code class="min-w-32 text-xs text-ink-subtle">{model.modelId}</code>
		{/if}
		<input name="label" required maxlength={buildModelLimits.longestLabel} value={model.label}
			placeholder="label" aria-label="Label" class={fieldClass} />
		<input name="runsOn" maxlength={buildModelLimits.longestRunsOn} value={model.runsOn}
			placeholder="runs on" aria-label="Runs on, such as Claude Opus 5.5" class={fieldClass} />
		<PointsSelect name="leastPoints" label="from" value={model.leastPoints} />
		<PointsSelect name="mostPoints" label="to" value={model.mostPoints} />
		<SubmitButton isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Saving…"
			class="rounded border border-positive px-4 py-1.5 font-display text-sm text-positive transition
				hover:bg-raised hover:text-ink">
			{isNew ? 'Add' : 'Save'}
		</SubmitButton>
		{#if !isNew}
			<button formaction="?/removeBuildModel" formnovalidate
				class="font-display text-xs text-ink-subtle underline transition hover:text-negative">
				Remove
			</button>
		{/if}
	</form>
	<FormErrorNote message={tracker.errorMessage} />
</li>
