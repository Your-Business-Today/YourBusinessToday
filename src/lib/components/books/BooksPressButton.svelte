<script lang="ts">
	import type { Snippet } from 'svelte';
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import type { ButtonLook } from '$lib/components/site/buttonLooks';

	let {
		action,
		fields = {},
		savingLabel,
		look = 'secondary',
		children
	}: { action: string; fields?: Record<string, string>; savingLabel: string; look?: ButtonLook; children: Snippet } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" {action} use:enhance={tracker.submit()} class="flex flex-col items-start gap-2">
	{#each Object.entries(fields) as [fieldName, fieldValue] (fieldName)}
		<input type="hidden" name={fieldName} value={fieldValue} />
	{/each}
	<Button type="submit" {look} isSaving={tracker.isSaving} isSaved={tracker.isSaved} {savingLabel}>{@render children()}</Button>
	<FormErrorNote message={tracker.errorMessage} />
</form>
