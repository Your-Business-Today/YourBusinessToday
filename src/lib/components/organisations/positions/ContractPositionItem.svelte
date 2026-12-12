<script lang="ts">
	import { enhance } from '$app/forms';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import PositionWordsFields from './PositionWordsFields.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { dangerButtonClasses } from '$lib/components/site/formStyles';
	import type { ContractPosition } from '$lib/projectDocuments/positions/contractPosition';

	let { position }: { position: ContractPosition } = $props();

	const changeTracker = new FormTracker({ doneNotice: 'Saved' });
	const removeTracker = new FormTracker({ doneNotice: 'Taken off' });
</script>

<li class="flex flex-col gap-2 py-3">
	<details>
		<summary class="cursor-pointer text-sm font-semibold text-ink">{position.position}. {position.topic}</summary>
		<form method="POST" action="?/changePosition" use:enhance={changeTracker.submit(undefined, { shouldKeepFields: true })} class="mt-3 flex flex-col gap-3">
			<input type="hidden" name="positionId" value={position.id} />
			<PositionWordsFields words={position} />
			<FormErrorNote message={changeTracker.errorMessage} />
			<div><SubmitButton isSaving={changeTracker.isSaving} isSaved={changeTracker.isSaved} savingLabel="Saving…">Save</SubmitButton></div>
		</form>
		<form method="POST" action="?/removePosition" use:enhance={removeTracker.submit()} class="mt-2">
			<input type="hidden" name="positionId" value={position.id} />
			<FormErrorNote message={removeTracker.errorMessage} />
			<SubmitButton isSaving={removeTracker.isSaving} isSaved={removeTracker.isSaved} savingLabel="Taking off…" class={dangerButtonClasses}>Take off</SubmitButton>
		</form>
	</details>
	<p class="text-sm text-ink-subtle">{position.stance}</p>
	{#if position.fallback !== null}
		<p class="text-xs text-ink-subtle">At a push: {position.fallback}</p>
	{/if}
</li>
