<script lang="ts">
	import { untrack } from 'svelte';
	import { doneWordFor } from './doneWords';
	import { enhance } from '$app/forms';
	import FormErrorNote from './FormErrorNote.svelte';
	import SubmitButton from './SubmitButton.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { Snippet } from 'svelte';

	let {
		action,
		fields,
		submitLabel,
		savingLabel,
		confirmWord,
		onClose,
		children
	}: {
		action: string;
		fields: Record<string, string>;
		submitLabel: string;
		savingLabel: string;
		confirmWord: string | null;
		onClose: () => void;
		children?: Snippet;
	} = $props();

	let typedConfirmation = $state('');

	const isConfirmed = $derived(confirmWord === null || typedConfirmation === confirmWord);

	const tracker = new FormTracker({ doneNotice: untrack(() => doneWordFor(savingLabel)) });
</script>

<form method="POST" {action} use:enhance={tracker.submit(onClose)} class="mt-5 flex flex-col gap-4">
	{#each Object.entries(fields) as [fieldName, fieldValue] (fieldName)}
		<input type="hidden" name={fieldName} value={fieldValue} />
	{/each}
	{@render children?.()}
	{#if confirmWord !== null}
		<label class="flex flex-col gap-1 text-sm text-ink-muted">
			Type <span class="font-display text-ink">{confirmWord}</span> to confirm
			<input
				bind:value={typedConfirmation}
				placeholder={confirmWord}
				class="rounded-md border border-line bg-surface px-4 py-2.5 text-ink
					outline-none focus:border-negative"
			/>
		</label>
	{/if}
	<FormErrorNote message={tracker.errorMessage} />
	<div class="flex justify-end gap-3">
		<button
			type="button"
			onclick={onClose}
			class="rounded border border-line px-5 py-2 font-display text-sm
				text-ink-muted transition hover:border-line-strong hover:text-ink"
		>
			Cancel
		</button>
		<SubmitButton
			isSaving={tracker.isSaving} isSaved={tracker.isSaved}
			disabled={!isConfirmed}
			{savingLabel}
			class="rounded border border-line-strong bg-surface px-5 py-2 font-display text-sm font-medium text-negative
				transition disabled:opacity-40"
		>
			{submitLabel}
		</SubmitButton>
	</div>
</form>
